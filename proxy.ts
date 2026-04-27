import { NextRequest, NextResponse } from "next/server";
// import { decodeJwt } from "jose";

export function proxy(req: NextRequest) {
  const accessToken = req.cookies.get("accessToken");
  const { pathname } = req.nextUrl;

  const isAuthPage =
    pathname.startsWith("/login") || pathname.startsWith("/register");

  // const isAdminPage = pathname.startsWith("/admin");

  if (!accessToken) {
    if (!isAuthPage) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
    return NextResponse.next();
  }

  try {
    // const payload = decodeJwt(accessToken?.value);
    // const userRole = payload.role;

    if (isAuthPage) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    // RBAC: If trying to access admin pages but not an admin
    // if (isAdminPage && userRole !== "admin") {
    //   return NextResponse.redirect(new URL("/dashboard", req.url));
    // }
  } catch {
    const response = NextResponse.redirect(new URL("/login", req.url));
    response.cookies.delete("accessToken");
    return response;
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    // "/profile/:path*",
    "/admin/:path*",
    "/login",
    "/register",
  ],
};
