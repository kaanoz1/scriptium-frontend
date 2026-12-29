import "../globals.css";
import type { Metadata } from "next";
import React from "react";
import Providers from "./providers";
import { EnvGuard } from "@/util/EnvGuard";
import { geist } from "@/fonts";
import { cn } from "@/lib/utils";
import Navbar from "@/components/Navbar/Navbar";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { cookies, headers } from "next/headers";
import { notFound } from "next/navigation";
import { getTranslationsOrEmpty } from "@/tool/Fetchers/quranRequests";
import {
  parsePreferencesSnapshot,
  PREFERENCES_COOKIE,
} from "@/configuration/UserPreferences/PreferencesSnapshot";
import Footer from "@/components/Footer/Footer";
import { metadataMessages } from "@/lib/seo";
import { browserLocale, languageMenuOrder } from "@/locale/browserLocale";
import {
  DEFAULT_LOCALE,
  HREFLANGS,
  isLocale,
  OPEN_GRAPH_LOCALES,
} from "@/locale/config";

const SITE_URL = "https://scriptium.net";
const SITE_NAME = "Scriptium";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const site = metadataMessages(locale).Site;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: SITE_NAME,
      template: `%s | ${SITE_NAME}`,
    },
    description: site.Description,
    keywords: site.Keywords.split(",").map((keyword) => keyword.trim()),
    applicationName: SITE_NAME,
    authors: [{ name: SITE_NAME }],
    creator: SITE_NAME,
    publisher: SITE_NAME,

    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: SITE_NAME,
      description: site.Description,
      url: `${SITE_URL}/${locale}`,
      locale: OPEN_GRAPH_LOCALES[isLocale(locale) ? locale : DEFAULT_LOCALE],
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: SITE_NAME,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: SITE_NAME,
      description: site.Description,
      images: ["/og-image.png"],
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },

    icons: {
      icon: [
        {
          url: "/icon/scriptium-light-theme-icon-192x192.png",
          sizes: "192x192",
          type: "image/png",
          media: "(prefers-color-scheme: light)",
        },
        {
          url: "/icon/scriptium-dark-theme-icon-192x192.png",
          sizes: "192x192",
          type: "image/png",
          media: "(prefers-color-scheme: dark)",
        },
        {
          url: "/icon/scriptium-light-theme-icon-192x192.png",
          sizes: "192x192",
          type: "image/png",
        },
      ],
      apple: [
        {
          url: "/icon/scriptium-dark-theme-icon-512x512.png",
          sizes: "512x512",
          type: "image/png",
          media: "(prefers-color-scheme: dark)",
        },
        {
          url: "/icon/scriptium-light-theme-icon-512x512.png",
          sizes: "512x512",
          type: "image/png",
          media: "(prefers-color-scheme: light)",
        },
      ],
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  const [messages, cookieStore, requestHeaders, translations] = await Promise.all([
    getMessages({ locale }),
    cookies(),
    headers(),
    getTranslationsOrEmpty(),
  ]);
  const clientMessages = { ...messages, Metadata: undefined };
  const preferences = parsePreferencesSnapshot(
    cookieStore.get(PREFERENCES_COOKIE)?.value,
  );

  const languages = languageMenuOrder(
    browserLocale(requestHeaders.get("accept-language")),
  );

  return (
    <html
      lang={HREFLANGS[locale]}
      className={cn(
        "h-full antialiased",
        "font-sans",
        geist.variable,
        "m-0 p-0",
      )}
      suppressHydrationWarning={EnvGuard.isDevelopment}
    >
      <body
        className="h-full m-0 p-0"
        suppressHydrationWarning={EnvGuard.isDevelopment}
      >
        <NextIntlClientProvider locale={locale} messages={clientMessages}>
          <Providers preferences={preferences} translations={translations}>
            <Navbar languages={languages} />
            {children}
            <Footer />
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
