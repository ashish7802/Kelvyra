import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const isConfigured = Boolean(
    supabaseUrl &&
    supabaseKey &&
    supabaseUrl.trim() !== '' &&
    supabaseKey.trim() !== '' &&
    !supabaseUrl.includes('placeholder')
  );

  const pathname = request.nextUrl.pathname;
  const isAdminRoute = pathname.startsWith('/admin') && !pathname.startsWith('/admin/login');

  // If Supabase is not configured, permit preview access with demo indicator in admin
  if (!isConfigured) {
    return response;
  }

  const supabase = createServerClient(
    supabaseUrl!,
    supabaseKey!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // Refresh session if expired
  let user = null;
  try {
    const { data } = await supabase.auth.getUser();
    user = data?.user || null;
  } catch {
    // Supabase unreachable or invalid credentials
  }

  // Route protection for Admin Panel
  if (isAdminRoute) {
    const adminEmail = (process.env.ADMIN_EMAIL || 'kelvyra@outlook.com').toLowerCase();
    const isAuthorized = user && user.email && user.email.toLowerCase() === adminEmail;

    if (!user || !isAuthorized) {
      const url = request.nextUrl.clone();
      url.pathname = '/admin/login';
      url.searchParams.set('redirectedFrom', pathname);
      if (user && !isAuthorized) {
        url.searchParams.set('error', 'unauthorized_email');
      }
      return NextResponse.redirect(url);
    }
  }

  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
};
