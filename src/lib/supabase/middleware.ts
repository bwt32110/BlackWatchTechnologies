import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

type CookieItem = { name: string; value: string; options?: CookieOptions };

// Refreshes the auth session on every request and guards private routes.
export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet: CookieItem[]) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const path = request.nextUrl.pathname;
  const isStudent = path.startsWith("/student/dashboard");
  const isPrivate = path.startsWith("/dashboard") || path.startsWith("/admin") || path === "/agree" || isStudent;
  const isAuthPage = ["/login", "/signup", "/student/login", "/student/signup"].includes(path);

  // Not signed in and trying to reach a private area → send to login.
  if (!user && isPrivate) {
    const url = request.nextUrl.clone();
    url.pathname = isStudent ? "/student/login" : "/login";
    url.search = "";
    url.searchParams.set("next", path + request.nextUrl.search);
    return NextResponse.redirect(url);
  }

  // Already signed in and visiting login/signup → send to dashboard.
  if (user && isAuthPage) {
    const url = request.nextUrl.clone();
    url.pathname = path.startsWith("/student") ? "/student/dashboard" : "/dashboard";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return response;
}
