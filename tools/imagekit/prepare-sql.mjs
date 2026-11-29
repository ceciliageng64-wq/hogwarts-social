// Generate a reviewable, reversible media-URL SQL plan. It NEVER runs SQL.
// Run only after "node tools/imagekit/import.mjs verify" succeeds.
import { readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const ROOT=resolve(process.env.HW_MEDIA_BACKUP_DIR||'.imagekit-backup');
async function json(name){return JSON.parse(await readFile(join(ROOT,name),'utf8'))}
function q(value){return "'"+String(value).replace(/'/g,"''")+"'";}
function oldUrl(base,bucket,path){
 return base.replace(/\/+$/,'')+'/storage/v1/object/public/'+encodeURIComponent(bucket)+'/'+path.split('/').map(encodeURIComponent).join('/');
}
function changesSql(pairs,reverse=false){
 const name='hw_media_url_map';
 const old=reverse?'new_url':'old_url',next=reverse?'old_url':'new_url';
 const block=[];
 block.push('-- Generated migration; inspect counts and a sample of mappings before executing.');
 block.push('-- One transaction, no Storage deletes, no auth tables, no post/comment removals.');
 block.push('BEGIN;');
 block.push('CREATE TEMP TABLE '+name+' (old_url text PRIMARY KEY, new_url text NOT NULL) ON COMMIT DROP;');
 // Keep statements small enough for PostgreSQL clients and dashboard editors.
 for(let i=0;i<pairs.length;i+=100){
  const chunk=pairs.slice(i,i+100);
  block.push('INSERT INTO '+name+' (old_url,new_url) VALUES\n'+chunk.map(x=>'('+q(x.old)+','+q(x.next)+')').join(',\n')+';');
 }
 // Exact-matching text columns. Do not change post IDs, user IDs, bodies or creation dates.
 for(const [table,column] of [
  ['hw_posts','image_url'],['hw_posts','audio_url'],
  ['hw_profiles','avatar_url'],['hw_profiles','cover_url'],
  ['hw_characters','avatar_url'],['hw_characters','cover_url'],
  ['hw_music_library','audio_url'],['hw_music_library','cover_url']
 ]){
  block.push('UPDATE public.'+table+' AS t SET '+column+' = m.'+next+
   ' FROM '+name+' AS m WHERE t.'+column+' = m.'+old+';');
 }
 // Nested snapshot images and public_character_profile_likes are JSONB.
 // A session-local recursive function replaces only COMPLETE URL string values.
 block.push('CREATE FUNCTION pg_temp.hw_map_media_json(payload jsonb) RETURNS jsonb AS $func$');
 block.push('BEGIN');
 block.push(" IF payload IS NULL THEN RETURN NULL; END IF;");
 block.push(" IF jsonb_typeof(payload)='string' THEN");
 block.push('  RETURN COALESCE((SELECT to_jsonb(m.'+next+') FROM '+name+' m WHERE m.'+old+" = payload #>> '{}'),payload);");
 block.push(" ELSIF jsonb_typeof(payload)='array' THEN");
 block.push("  RETURN (SELECT COALESCE(jsonb_agg(pg_temp.hw_map_media_json(item) ORDER BY ord),'[]'::jsonb) FROM jsonb_array_elements(payload) WITH ORDINALITY AS a(item,ord));");
 block.push(" ELSIF jsonb_typeof(payload)='object' THEN");
 block.push("  RETURN (SELECT COALESCE(jsonb_object_agg(k,pg_temp.hw_map_media_json(v)),'{}'::jsonb) FROM jsonb_each(payload) AS a(k,v));");
 block.push(' ELSE RETURN payload; END IF;');
 block.push('END $func$ LANGUAGE plpgsql;');
 for(const [table,col] of [['hw_posts','metrics'],['hw_characters','meta'],['hw_site_settings','value']]){
  block.push('UPDATE public.'+table+' SET '+col+'=pg_temp.hw_map_media_json('+col+') WHERE '+col+"::text LIKE '%/storage/v1/object/public/%'"+(reverse?' OR '+col+"::text LIKE '%ik.imagekit.io/%'":'')+';');
 }
 block.push('-- Confirm row counts before running COMMIT in a manual SQL review.');
 block.push('COMMIT;');
 return block.join('\n\n')+'\n';
}
async function main(){
 const manifest=await json('inventory.json'),map=await json('imagekit-map.json'),checksums=await json('backup-checksums.json');
 const pairs=[],seen=new Set();
 for(const file of manifest.files){
  const id=file.bucket+':'+file.path,entry=map.items[id],checksum=checksums.items[id];
  if(!entry||!entry.verifiedSize||entry.sha256!==checksum?.sha256||entry.sourceSize!==checksum.size)throw Error('STOP: missing verified copy for '+id);
  const old=oldUrl(manifest.supabaseUrl,file.bucket,file.path);
  if(seen.has(old))throw Error('Duplicate old URL '+old);
  seen.add(old);
  pairs.push({old,next:entry.url});
 }
 if(pairs.length!==manifest.files.length)throw Error('Count mismatch');
 await writeFile(join(ROOT,'apply-urls.sql'),changesSql(pairs,false),{mode:0o600});
 await writeFile(join(ROOT,'rollback-urls.sql'),changesSql(pairs,true),{mode:0o600});
 console.log('Prepared SQL for '+pairs.length+' URLs in '+ROOT);
 console.log('apply-urls.sql and rollback-urls.sql are PREVIEWS ONLY; nothing has been executed.');
 console.log('Human review, media checks and a fresh database backup are required before application.');
}
try{await main()}catch(error){console.error('STOP: '+error.message);process.exitCode=1}
