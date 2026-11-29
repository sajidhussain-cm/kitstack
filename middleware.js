import { NextResponse } from "next/server";
import { ADMIN_COOKIE, isValidSessionToken } from "./lib/admin-auth";

// Keeps the admin panel private: anyone without a valid admin session
// cookie gets sent to /admin/login. The session is the password-gate
// cookie issued by /api/admin/login (see lib/admin-auth.js). The API
// routes check the same cookie themselves and answer 401 instead of
// redirecting, so this middleware only guards the panel pages.
export async function middleware(request) {
  const path = request.nextUrl.pathname;
  const isAdminPage =
    (path === "/admin" || path.startsWith("/admin/")) &&
    path !== "/admin/login";

  if (!isAdminPage) return NextResponse.next();

  const token = request.cookies.get(ADMIN_COOKIE)?.value;
  if (await isValidSessionToken(token)) return NextResponse.next();

  const loginUrl = request.nextUrl.clone();
  loginUrl.pathname = "/admin/login";
  loginUrl.search = "";
  loginUrl.searchParams.set("next", path);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
