import { createBrowserClient } from "@supabase/ssr";
import {
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  isSupabaseConfigured,
} from "./config";

// Browser-side Supabase client, used by the admin panel for sign-in and
// for creating / editing / deleting posts. Returns null when Supabase is
// not configured, so callers can show a "not set up yet" notice instead
// of crashing.
let browserClient = null;

export function getSupabaseBrowserClient() {
  if (!isSupabaseConfigured()) return null;
  if (!browserClient) {
    browserClient = createBrowserClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }
  return browserClient;
}
