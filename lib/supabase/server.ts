// lib/supabase/server.ts

import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export const createServerSupabaseClient = async () => {
  const cookieStore = await cookies();

  return createServerClient(
    'https://pinazvlafscaoecvhgyw.supabase.co',
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBpbmF6dmxhZnNjYW9lY3ZoZ3l3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM4NzY3MTUsImV4cCI6MjA5OTQ1MjcxNX0.HFxY8vlYaLfZB0LUMkmFJlR8hMnn3H0ISTIdnx4RPsge',
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options);
            });
          } catch {
            // Ignored
          }
        },
      },
    }
  );
};