/**
 * Supabase settings come from web/.env.local (see .env.example).
 * Without them the app runs on the local demo data in src/data.
 */
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';

/** The project's publishable key (older projects call it the "anon" key). Safe to expose in the browser. */
export const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);
