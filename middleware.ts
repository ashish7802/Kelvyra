import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const pathname = request.nextUrl.pathname;
  const hostname = request.nextUrl.hostname.toLowerCase();

  // Send the admin subdomain's root URL to the protected admin dashboard.
  // The redirect makes the existing /admin auth middleware run normally.
  if (hostname === 'admin.kelvyra.in' && pathname === '/') {
    const url = request.nextUrl.clone();
    url.pathname = '/admin';
    return NextResponse.redirect(url);
  }

  const isAdminRoute = pathname.startsWith('/admin') && !pathname.startsWith('/admin/login');

  // Skip Supabase auth network round-trip on public & login routes
  if (!isAdminRoute) {
    return response;
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const isConfigured = Boolean(
    supabaseUrl &&
      supabaseKey &&
      supabaseUrl.trim() !== '' &&
      supabaseKey.trim() !== '' &&
      !supabaseUrl.includes('placeholder')
  );

  // Fail closed in production when Supabase is not configured.
  // Demo admin access is only permitted in local development when explicitly opted in.
  if (!isConfigured) {
    if (process.env.NODE_ENV === 'development' && process.env.ALLOW_DEMO_ADMIN === 'true') {
      return response;
    }
    const url = request.nextUrl.clone();
    url.pathname = '/admin/login';
    url.searchParams.set('error', 'auth_unconfigured');
    return NextResponse.redirect(url);
  }

  const supabase = createServerClient(supabaseUrl!, supabaseKey!, {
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
  });

  let user = null;
  try {
    const { data } = await supabase.auth.getUser();
    user = data?.user || null;
  } catch {
    // Supabase unreachable or invalid credentials
  }

  const adminEmail = (process.env.ADMIN_EMAIL || 'ashish@kelvyra.in').toLowerCase();
  const isOwnerEmail = Boolean(user?.email && user.email.toLowerCase() === adminEmail);

  let isAuthorized = isOwnerEmail;
  if (!isAuthorized && user) {
    const { data: profile } = await supabase
      .from('admin_profiles')
      .select('role, is_active')
      .eq('id', user.id)
      .maybeSingle();
    if (profile && profile.is_active && ['owner', 'admin', 'manager'].includes(profile.role)) {
      isAuthorized = true;
    }
  }

  if (!user || !isAuthorized) {
    const url = request.nextUrl.clone();
    url.pathname = '/admin/login';
    url.searchParams.set('redirectedFrom', pathname);
    if (user && !isAuthorized) {
      url.searchParams.set('error', 'unauthorized_email');
    }
    return NextResponse.redirect(url);
  }

  return response;
}

// Only run auth middleware on protected admin routes — keeps all public pages instant
export const config = {
  matcher: ['/', '/admin/:path*'],
};
