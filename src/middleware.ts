import { auth } from "@/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const isOnLoginPage = req.nextUrl.pathname === "/login";
  const isOnHomePage = req.nextUrl.pathname === "/";

  // Redirect to inbox if logged in and on login or home page
  if (isLoggedIn && (isOnLoginPage || isOnHomePage)) {
    return NextResponse.redirect(new URL("/inbox", req.url));
  }

  // Redirect to login if not logged in and trying to access protected routes
  if (!isLoggedIn && !isOnLoginPage && !isOnHomePage) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|.*\\.(?:ico|png|jpg|jpeg|svg|gif|webp)).*)"],
};
