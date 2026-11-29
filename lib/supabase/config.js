// Supabase connection settings.
//
// These come from environment variables (see ADMIN-SETUP.md). When they are
// not set, the site runs entirely on the local markdown files in
// content/posts/ — nothing breaks, the admin panel simply stays switched off.

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
export const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

// Server-side only. The service-role key bypasses row level security, so
// it must NEVER be exposed to the browser — no NEXT_PUBLIC_ prefix, and
// it is only read by code that runs on the server (API routes and
// server components). The admin store uses it to persist settings and
// posts when Supabase is connected.
export const SUPABASE_SERVICE_ROLE_KEY =
  process.env.SUPABASE_SERVICE_ROLE_KEY || "";

export function isSupabaseConfigured() {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

export function hasServiceRole() {
  return Boolean(SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY);
}
