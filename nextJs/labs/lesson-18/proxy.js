import { NextResponse } from "next/server";
export function proxy(request) {
  if (request.nextUrl.pathname === "/old-lessons") {
    return NextResponse.redirect(new URL("/lessons", request.url));
  }
  const response = NextResponse.next();
  response.headers.set("X-Study-Route", "library");
  return response;
}
export const config = { matcher: ["/lessons/:path*", "/old-lessons"] };
