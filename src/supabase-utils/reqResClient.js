import { createServerClient } from '@supabase/ssr'
import { NextResponse } from 'next/server'

export async const getSupabaseReqResClient = ({ request }) => {
  let response = {
    value: NextResponse.next({ request: request })
  };
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          const allCookies = await request.cookies.getAll();
          return allCookies;
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value)
          })
          response.value = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) => {
            response.value.cookies.set(name, value, options);
          });
        }
      }
    }
  );
  return { supabase, response }
}
