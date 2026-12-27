import { NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

// Next.js 16 uses proxy.js instead of middleware.js
export function proxy(request) {
  const sessionCookie = getSessionCookie(request);

  if (!sessionCookie) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/courses/:id+", "/my-profile/:path*"],
};
