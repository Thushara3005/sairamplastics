import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const { pathname } = req.nextUrl;
    const role = req.nextauth.token?.role;

    // Public auth routes
    if (pathname.startsWith("/api/auth") || pathname === "/login") {
      return NextResponse.next();
    }

    // If role is pending, redirect them to a waiting page (unless they are already there)
    if (role === "pending" && pathname !== "/pending") {
      return NextResponse.redirect(new URL("/pending", req.url));
    }

    // If role is approved but they try to visit pending, send to dashboard
    if ((role === "admin" || role === "superadmin") && pathname === "/pending") {
      return NextResponse.redirect(new URL("/", req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
    pages: {
      signIn: "/login",
    }
  }
);

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|logo.png).*)"],
};
