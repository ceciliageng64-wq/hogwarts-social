-- Lightweight public-content revisions for browser snapshot caching.
-- No player records, posts or media are modified by this migration.
BEGIN;
CREATE TABLE IF NOT EXISTS public.hw_public_cache_versions (
  group_name text PRIMARY KEY CHECK (group_name IN ('posts','characters','profiles','social','settings','music')),
  version bigint NOT NULL DEFAULT 1 CHECK (version > 0)
);
INSERT INTO public.hw_public_cache_versions(group_name,version)
VALUES ('posts',1),
       ('characters',1),
       ('profiles',1),
       ('social',1),
       ('settings',1),
       ('music',1)
ON CONFLICT (group_name) DO NOTHING;
ALTER TABLE public.hw_public_cache_versions ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.hw_public_cache_versions FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.hw_public_cache_versions TO anon, authenticated, service_role;
DROP POLICY IF EXISTS hw_public_cache_versions_read ON public.hw_public_cache_versions;
CREATE POLICY hw_public_cache_versions_read ON public.hw_public_cache_versions
FOR SELECT TO anon,authenticated USING (true);

-- One increment per SQL statement, even if it changes many rows.
-- The trigger function accepts no user-controlled table, group or SQL identifier.
CREATE OR REPLACE FUNCTION public.hw_bump_public_cache_revision()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $func$
DECLARE g text;
BEGIN
 g := CASE TG_TABLE_NAME
  WHEN 'hw_posts' THEN 'posts'
  WHEN 'hw_characters' THEN 'characters'
  WHEN 'hw_profiles' THEN 'profiles'
  WHEN 'hw_likes' THEN 'social'
  WHEN 'hw_follows' THEN 'social'
  WHEN 'hw_user_follows' THEN 'social'
  WHEN 'hw_site_settings' THEN 'settings'
  WHEN 'hw_music_library' THEN 'music'
  ELSE NULL END;
 IF g IS NOT NULL THEN
   INSERT INTO public.hw_public_cache_versions(group_name,version)
   VALUES (g,2)
   ON CONFLICT (group_name) DO UPDATE
   SET version = public.hw_public_cache_versions.version + 1;
 END IF;
 RETURN NULL;
END
$func$;
REVOKE ALL ON FUNCTION public.hw_bump_public_cache_revision() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS hw_public_revision_stamp ON public.hw_posts;
CREATE TRIGGER hw_public_revision_stamp
AFTER INSERT OR UPDATE OR DELETE ON public.hw_posts
FOR EACH STATEMENT EXECUTE FUNCTION public.hw_bump_public_cache_revision();
DROP TRIGGER IF EXISTS hw_public_revision_stamp ON public.hw_characters;
CREATE TRIGGER hw_public_revision_stamp
AFTER INSERT OR UPDATE OR DELETE ON public.hw_characters
FOR EACH STATEMENT EXECUTE FUNCTION public.hw_bump_public_cache_revision();
DROP TRIGGER IF EXISTS hw_public_revision_stamp ON public.hw_profiles;
CREATE TRIGGER hw_public_revision_stamp
AFTER INSERT OR UPDATE OR DELETE ON public.hw_profiles
FOR EACH STATEMENT EXECUTE FUNCTION public.hw_bump_public_cache_revision();
DROP TRIGGER IF EXISTS hw_public_revision_stamp ON public.hw_likes;
CREATE TRIGGER hw_public_revision_stamp
AFTER INSERT OR UPDATE OR DELETE ON public.hw_likes
FOR EACH STATEMENT EXECUTE FUNCTION public.hw_bump_public_cache_revision();
DROP TRIGGER IF EXISTS hw_public_revision_stamp ON public.hw_follows;
CREATE TRIGGER hw_public_revision_stamp
AFTER INSERT OR UPDATE OR DELETE ON public.hw_follows
FOR EACH STATEMENT EXECUTE FUNCTION public.hw_bump_public_cache_revision();
DROP TRIGGER IF EXISTS hw_public_revision_stamp ON public.hw_user_follows;
CREATE TRIGGER hw_public_revision_stamp
AFTER INSERT OR UPDATE OR DELETE ON public.hw_user_follows
FOR EACH STATEMENT EXECUTE FUNCTION public.hw_bump_public_cache_revision();
DROP TRIGGER IF EXISTS hw_public_revision_stamp ON public.hw_site_settings;
CREATE TRIGGER hw_public_revision_stamp
AFTER INSERT OR UPDATE OR DELETE ON public.hw_site_settings
FOR EACH STATEMENT EXECUTE FUNCTION public.hw_bump_public_cache_revision();
DROP TRIGGER IF EXISTS hw_public_revision_stamp ON public.hw_music_library;
CREATE TRIGGER hw_public_revision_stamp
AFTER INSERT OR UPDATE OR DELETE ON public.hw_music_library
FOR EACH STATEMENT EXECUTE FUNCTION public.hw_bump_public_cache_revision();
COMMIT;
