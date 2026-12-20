import { NextResponse } from "next/server";
import { verifySessionToken } from "@/lib/session";

const AUTH_ROUTES = ["/login", "/register"];

export default async function proxy(request) {
  const pathname =
    request.nextUrl.pathname.length > 1
      ? request.nextUrl.pathname.replace(/\/+$/, "")
      : request.nextUrl.pathname;

  const token = request.cookies.get("session")?.value;
  const session = await verifySessionToken(token);

  if (AUTH_ROUTES.includes(pathname) && session) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  if (pathname.startsWith("/dashboard") && !session) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|.*\\..*).*)"],
};
