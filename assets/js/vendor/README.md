# Vendored Supabase JavaScript SDK

- Local primary: `supabase.2.119.0.js` — `@supabase/supabase-js` 2.119.0 browser bundle.
- CDN recovery: pinned 2.119.2 from jsDelivr, then unpkg, both protected by the same SHA-384 Subresource Integrity hash.
- The local bundle supports the `sb_publishable_` key format used by this project. Do not replace it with an older SDK that sends publishable keys as `Authorization: Bearer`.
- The SDK is MIT-licensed; see `LICENSE-supabase-js.txt`.

To upgrade, use the official `@supabase/supabase-js` package UMD build, verify that publishable keys are sent only in the `apikey` header, update the pinned fallback version and SRI hash, and smoke-test `createClient`.
