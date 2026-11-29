-- PREVIEW ONLY: create this table only after ImageKit account/secrets are verified.
-- Stores upload attempts so a stolen player JWT cannot immediately drain free media limits.
-- Do not insert user data into public reports or permit direct client reads.
BEGIN;

CREATE TABLE IF NOT EXISTS public.hw_imagekit_upload_audit (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
 purpose text NOT NULL CHECK (purpose IN ('avatar','cover','post','music','music-cover')),
 role text NOT NULL CHECK (role IN ('user','admin')),
 size_bytes bigint NOT NULL CHECK (size_bytes > 0 AND size_bytes <= 20971520),
 created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS hw_imagekit_upload_audit_user_time
 ON public.hw_imagekit_upload_audit (user_id,created_at DESC);

ALTER TABLE public.hw_imagekit_upload_audit ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.hw_imagekit_upload_audit FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT ON TABLE public.hw_imagekit_upload_audit TO service_role;

-- Intentionally NO SELECT/INSERT/UPDATE/DELETE policies for untrusted client roles.
-- The Edge Function uses its server-side key to check the last hour and append attempts.
COMMIT;
