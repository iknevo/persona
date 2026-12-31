import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, LOCALE_COOKIE, localePath, splitLocale } from "@/i18n/config";

/** Pages live under /[lang], but English addresses have no prefix. */
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const { locale, path } = splitLocale(url.pathname);

  if (locale && locale !== defaultLocale) return NextResponse.next();

  // "/en/test" is the same page as "/test", so keep one address for it.
  if (locale === defaultLocale) {
    url.pathname = path;
    return NextResponse.redirect(url);
  }

  const chosen = request.cookies.get(LOCALE_COOKIE)?.value;
  if (isLocale(chosen) && chosen !== defaultLocale) {
    url.pathname = localePath(chosen, path);
    return NextResponse.redirect(url);
  }

  url.pathname = `/${defaultLocale}${path}`;
  return NextResponse.rewrite(url);
}

// Skips static files, even missing ones: /favicon.ico would otherwise render the "not found" page,
// whose header reads the session.
export const config = {
  matcher:
    "/((?!api/|_next/|_vercel/|.*\\.(?:ico|svg|png|jpg|jpeg|gif|webp|avif|txt|xml|json|webmanifest|css|js|map|woff|woff2)$).*)",
};
