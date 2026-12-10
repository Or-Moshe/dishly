import { cookies } from 'next/headers';
import { createServerClient } from '@supabase/ssr';
import { supabaseKey, supabaseUrl } from './env';

/** Supabase client for Server Components, Route Handlers and Server Actions (acts as the signed-in user). */
export async function createSupabaseServerClient() {
  const cookieStore = await cookies();
  return createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Server Components can't set cookies; src/proxy.ts refreshes the session instead.
        }
      },
    },
  });
}
