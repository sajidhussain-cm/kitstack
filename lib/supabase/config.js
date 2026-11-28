// Supabase connection settings.
//
// These come from environment variables (see ADMIN-SETUP.md). When they are
// not set, the site runs entirely on the local markdown files in
// content/posts/ — nothing breaks, the admin panel simply stays switched off.

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
export const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export function isSupabaseConfigured() {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}
