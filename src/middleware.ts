import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  // Protect admin routes - check for session cookie
  if (request.nextUrl.pathname.startsWith("/admin")) {
    const sessionCookie = request.cookies.get("sb-access-token") || request.cookies.get("sb-refresh-token");

    if (!sessionCookie) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }

    // Allow the request to proceed - auth will be verified on the page
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};