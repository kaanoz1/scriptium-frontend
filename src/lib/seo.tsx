import type { Metadata } from "next";
import { SITE_URL } from "@/configuration";
import {
  DEFAULT_LOCALE,
  HREFLANGS,
  isLocale,
  Locale,
  LOCALES,
  OPEN_GRAPH_LOCALES,
} from "@/locale/config";
import { MetadataMessages } from "@/locale/SupportedLocales/Metadata/types";
import { enMetadata } from "@/locale/SupportedLocales/Metadata/en";
import { trMetadata } from "@/locale/SupportedLocales/Metadata/tr";
import { deMetadata } from "@/locale/SupportedLocales/Metadata/de";
import { zhMetadata } from "@/locale/SupportedLocales/Metadata/zh";

/**
 * Central SEO helpers. Every page should build its metadata through
 * `buildMetadata` so canonical URLs, Open Graph and Twitter cards stay
 * consistent (Next.js replaces `openGraph` wholesale when a page sets it, so
 * without this the default image, site name and locale were being dropped).
 */

export const SITE_NAME = "Scriptium";
export const DEFAULT_OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: SITE_NAME,
};
export const TWITTER_HANDLE = "@scriptium_en";
export const SOCIAL_PROFILES = [
  "https://x.com/scriptium_en",
  "https://instagram.com/scriptium_en",
  "https://github.com/scriptium",
];

const METADATA_MESSAGES: Record<Locale, MetadataMessages> = {
  en: enMetadata,
  tr: trMetadata,
  de: deMetadata,
  zh: zhMetadata,
};

const asLocale = (locale: string): Locale => (isLocale(locale) ? locale : DEFAULT_LOCALE);

export const metadataMessages = (locale: string): MetadataMessages => METADATA_MESSAGES[asLocale(locale)];

const withoutLocale = (path: string, locale: string): string =>
  path === `/${locale}` ? "" : path.startsWith(`/${locale}/`) ? path.slice(locale.length + 1) : path;

export const localeAlternates = (path: string, locale: string): Record<string, string> => {
  const rest = withoutLocale(path, locale);
  return {
    ...Object.fromEntries(LOCALES.map((l) => [HREFLANGS[l], `/${l}${rest}`])),
    "x-default": `/${DEFAULT_LOCALE}${rest}`,
  };
};

type BuildMetadataOptions = {
  /** Page title without the site name; the layout's template appends " | Scriptium". */
  title: string;
  description: string;
  /** Path including the locale, e.g. "/en/i/q/2". */
  path: string;
  locale: string;
  /** Use the title as-is (no " | Scriptium" suffix), e.g. for the home page. */
  absoluteTitle?: boolean;
  /** Keep the page out of search results but let crawlers follow its links. */
  noindex?: boolean;
  type?: "website" | "article";
};

export const absoluteUrl = (path: string) =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

export const buildMetadata = ({
  title,
  description,
  path,
  locale,
  absoluteTitle = false,
  noindex = false,
  type = "website",
}: BuildMetadataOptions): Metadata => {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path,
      languages: localeAlternates(path, locale),
    },
    openGraph: {
      type,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      url: path,
      locale: OPEN_GRAPH_LOCALES[asLocale(locale)],
      alternateLocale: LOCALES.filter((l) => l !== asLocale(locale)).map((l) => OPEN_GRAPH_LOCALES[l]),
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      site: TWITTER_HANDLE,
      title: fullTitle,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
};

/** Metadata for error/empty states: never index them. */
export const errorMetadata = (title: string): Metadata => ({
  title,
  robots: { index: false, follow: false },
});

/** Shorten text for meta descriptions (~155 chars), cutting at a word boundary. */
export const truncate = (text: string, max = 155): string => {
  const clean = text
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[,.;:\s]+$/, "")}…`;
};

/* ---------- JSON-LD structured data ---------- */

export const JsonLd: React.FC<{
  data: Record<string, unknown> | Record<string, unknown>[];
}> = ({ data }) => (
  <script
    type="application/ld+json"
    // Escape "<" so content can never close the script tag.
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(data).replace(/</g, "\\u003c"),
    }}
  />
);

export const breadcrumbJsonLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

export const websiteJsonLd = (locale: string) => [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: absoluteUrl(`/${locale}`),
    inLanguage: HREFLANGS[asLocale(locale)],
    description: metadataMessages(locale).Site.ShortDescription,
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: absoluteUrl("/icon/scriptium-light-theme-icon-512x512.png"),
    email: "info@scriptium.net",
    sameAs: SOCIAL_PROFILES,
  },
];

type CrumbKey = Exclude<keyof MetadataMessages["Crumbs"], "Verse">;

const CRUMB_PATHS: Record<CrumbKey, string> = {
  Home: "",
  Islam: "/i",
  Quran: "/i/q",
  Roots: "/i/q/root",
  Hadith: "/i/h",
  HadithCorpus: "/i/h/ao",
  HadithTopics: "/i/h/ao/topic",
  JarhTadil: "/i/jt",
  JarhTadilCorpus: "/i/jt/ao",
  Narrators: "/i/jt/ao/narrator",
  Scholars: "/i/jt/ao/scholar",
  About: "/about",
  Christianity: "/c",
  Judaism: "/j",
};

const crumb = (key: CrumbKey) => (locale: string) => ({
  name: metadataMessages(locale).Crumbs[key],
  path: `/${locale}${CRUMB_PATHS[key]}`,
});

/** Common breadcrumb prefixes. */
export const crumbs = {
  home: crumb("Home"),
  islam: crumb("Islam"),
  quran: crumb("Quran"),
  roots: crumb("Roots"),
  hadith: crumb("Hadith"),
  hadithAo: crumb("HadithCorpus"),
  hadithTopics: crumb("HadithTopics"),
  jarhTadil: crumb("JarhTadil"),
  jarhTadilAo: crumb("JarhTadilCorpus"),
  narrators: crumb("Narrators"),
  scholars: crumb("Scholars"),
  about: crumb("About"),
  christianity: crumb("Christianity"),
  judaism: crumb("Judaism"),
};

/** Breadcrumb prefix Home › Islam › Hadith › Arabic corpus. */
export const hadithCrumbs = (locale: string) => [
  crumbs.home(locale),
  crumbs.islam(locale),
  crumbs.hadith(locale),
  crumbs.hadithAo(locale),
];

/** Breadcrumb prefix Home › Islam › Jarh wa Ta'dil › Arabic corpus. */
export const jarhTadilCrumbs = (locale: string) => [
  crumbs.home(locale),
  crumbs.islam(locale),
  crumbs.jarhTadil(locale),
  crumbs.jarhTadilAo(locale),
];
