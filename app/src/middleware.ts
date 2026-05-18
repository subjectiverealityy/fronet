import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// !! may switch to another provider

// PROTECTED ROUTES
const protectedRoutes = ["/dashboard"];

// PUBLIC ROUTES
const authRoutes = ["/login", "/signup"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // CHECK FOR SESSION TOKEN (REPLACE "TOKEN" WITH ACTUAL COOKIE NAME LATER)
  const isAuthenticated = request.cookies.has("token");

  // REDIRECT TO LOGIN IF TRYING TO ACCESS PROTECTED ROUTE WITHOUT AUTH
  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );
  if (isProtectedRoute && !isAuthenticated) {
    const loginUrl = new URL("/login", request.url);

    // SAVES THE PAGE THE USER TRIED TO VISIT SO THEY CAN BE REDIRECTED THERE AFTER LOGIN
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // REDIRECT TO DASHBOARD IF LOGGED IN AND TRYING TO ROUTE TO LOGIN/SIGNUP PAGE
  const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route));
  if (isAuthRoute && isAuthenticated) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  // MIDDLEWARE SKIPS STATIC FILES, API ROUTES, FILES STARTING WITH _NEXT/STATIC, _NEXT/IMAGE AND ENDING IN FAVICON.ICO OR .SVG INSTEAD OF RUNNING ON EVERY ROUTE
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.svg$).*)"],
};