import type { Metadata } from "next";
import { Geist, Geist_Mono, Handjet, IBM_Plex_Sans_Arabic, Jersey_10 } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import { env } from "@/env";
import { I18nProvider } from "@/i18n/client";
import { locales } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { site } from "@/lib/site";
import "../globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const jersey = Jersey_10({ variable: "--font-jersey", weight: "400", subsets: ["latin"] });
// Not preloaded, so English pages do not download them.
const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-arabic",
  weight: ["400", "500", "600"],
  subsets: ["arabic"],
  preload: false,
});
const handjet = Handjet({ variable: "--font-handjet", subsets: ["arabic"], preload: false });

const fonts = [geistSans, geistMono, jersey, plexArabic, handjet].map((font) => font.variable);

export function generateStaticParams() {
  return Object.keys(locales).map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return {
    metadataBase: new URL(env.BETTER_AUTH_URL),
    title: { default: site.name, template: `%s | ${site.name}` },
    description: t.ui.home.tagline,
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { locale, t } = await getI18n();
  const { tag, dir } = locales[locale];

  return (
    <html
      lang={tag}
      dir={dir}
      suppressHydrationWarning
      className={`${fonts.join(" ")} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider>
          <I18nProvider locale={locale} t={{ ui: t.ui, traits: t.traits }}>
            <a
              href="#main"
              className="pixel-label sr-only z-50 bg-primary px-3 py-2 text-primary-foreground focus:not-sr-only focus:absolute focus:start-3 focus:top-3"
            >
              {t.ui.common.skip}
            </a>
            <SiteHeader />
            <main
              id="main"
              className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-4 py-8 sm:py-12"
            >
              {children}
            </main>
            <SiteFooter />
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
