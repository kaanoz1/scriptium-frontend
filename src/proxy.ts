import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { DEFAULT_LOCALE, LOCALES } from "@/locale/config";

const intlMiddleware = createMiddleware({
  locales: LOCALES,
  defaultLocale: DEFAULT_LOCALE,
  alternateLinks: false,
});

const isTestRoute = (pathname: string) =>
  new RegExp(`^/((${LOCALES.join("|")})/)?test(/|$)`).test(pathname);

const withPlainChinese = (request: NextRequest) => {
  const accepted = request.headers.get("accept-language");
  if (!accepted) return request;

  const headers = new Headers(request.headers);
  headers.set("accept-language", accepted.replace(/\bzh-[\w-]+/gi, "zh"));
  return new NextRequest(request, { headers });
};

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // TODO: Fix. This routes should return notfound().
  if (isTestRoute(pathname)) {
    if (process.env.NODE_ENV === "production")
      return NextResponse.redirect(new URL("/", request.url));

    return NextResponse.next();
  }

  return intlMiddleware(withPlainChinese(request));
}

// noinspection JSUnusedGlobalSymbols
export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
