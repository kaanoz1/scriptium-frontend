import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { DEFAULT_LOCALE, LOCALES } from "@/locale/config";

const intlMiddleware = createMiddleware({
  locales: LOCALES,
  defaultLocale: DEFAULT_LOCALE,
  alternateLinks: false,
});

const isTestRoute = (pathname: string) =>
  new RegExp(`^/((${LOCALES.join("|")})/)?test(/|$)`).test(pathname);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // TODO: Fix. This routes should return notfound().
  if (isTestRoute(pathname)) {
    if (process.env.NODE_ENV === "production")
      return NextResponse.redirect(new URL("/", request.url));

    return NextResponse.next();
  }

  return intlMiddleware(request);
}

// noinspection JSUnusedGlobalSymbols
export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
