-- Non-destructive migration manifest. Contains only original file metadata and optional copy results.
-- No original media bytes, auth users, posts or public URLs are modified by this migration.
BEGIN;
CREATE TABLE IF NOT EXISTS public.hw_imagekit_media_copy (
 bucket_id text NOT NULL CHECK (bucket_id IN ('hw-public','hw-audio')),
 object_name text NOT NULL,
 source_size_bytes bigint NOT NULL DEFAULT 0 CHECK (source_size_bytes >= 0),
 source_mime text NOT NULL DEFAULT 'application/octet-stream',
 state text NOT NULL DEFAULT 'pending' CHECK (state IN ('pending','copied','error')),
 imagekit_file_id text,
 imagekit_url text,
 imagekit_size_bytes bigint,
 attempted_at timestamptz,
 copied_at timestamptz,
 last_error text,
 PRIMARY KEY (bucket_id,object_name),
 CHECK (state <> 'copied' OR (imagekit_file_id IS NOT NULL AND imagekit_url IS NOT NULL AND imagekit_size_bytes = source_size_bytes))
);
CREATE INDEX IF NOT EXISTS hw_imagekit_media_copy_state_idx
 ON public.hw_imagekit_media_copy (state,bucket_id,object_name);
ALTER TABLE public.hw_imagekit_media_copy ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.hw_imagekit_media_copy FROM PUBLIC, anon, authenticated;
GRANT SELECT,INSERT,UPDATE ON public.hw_imagekit_media_copy TO service_role;

-- Snapshot all media, including files no longer referenced from visible posts.
INSERT INTO public.hw_imagekit_media_copy (bucket_id,object_name,source_size_bytes,source_mime)
SELECT bucket_id,name,COALESCE(NULLIF(metadata->>'size','')::bigint,0),
       COALESCE(NULLIF(metadata->>'mimetype',''),'application/octet-stream')
FROM storage.objects
WHERE bucket_id IN ('hw-public','hw-audio')
ON CONFLICT (bucket_id,object_name) DO NOTHING;
COMMIT;
