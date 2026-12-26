import React from "react";
import ErrorScreen from "@/util/components/Error/ErrorScreen";
import SectionError from "@/util/components/Error/SectionError";
import ContentNotice from "@/util/components/Error/ContentNotice";
import UnverifiedNotice, {
  UnverifiedBadge,
} from "@/util/components/Error/UnverifiedNotice";
import ThisPageIsUnderConstruction from "@/util/components/ThisPageIsUnderConstruction";
import { ERROR_KINDS, ErrorKind } from "@/util/components/Error/errorScreens";
import { CONTENT_NOTICE_KINDS } from "@/util/components/Error/contentNotices";

export type Group = "screen" | "content" | "inline" | "toast" | "other";

export type Entry = {
  id: string;
  group: Group;
  label: string;
  code: string;
  file: string;
  usage: string;
  url: string;
  embeddable?: boolean;
  render?: (fullPage: boolean) => React.ReactNode;
};

export const GROUP_LABELS: Record<Group, string> = {
  screen: "Error screens",
  content: "Content availability",
  inline: "Inside a page",
  toast: "Toasts",
  other: "Other",
};

const PAGES = "every page that loads data on the server";
const NO_SIGNAL =
  "Not triggered yet: the backend has no signal for this state.";

const SCREEN_INFO: Partial<
  Record<ErrorKind, Pick<Entry, "code" | "usage" | "url">>
> = {
  notFound: {
    code: "404",
    usage: `NOT_FOUND on ${PAGES}, and unknown routes`,
    url: "/en/i/q/115",
  },
  rateLimit: {
    code: "429",
    usage: `TOO_MANY_REQUESTS on ${PAGES}`,
    url: "/en/i/q/2",
  },
  serverError: {
    code: "5xx",
    usage: `Other 5xx responses, or the backend is unreachable, on ${PAGES}`,
    url: "/en/i/q/2/255",
  },
  unknown: {
    code: "???",
    usage: `Any other response on ${PAGES}`,
    url: "/en/i/q/root/ktb",
  },
  badRequest: {
    code: "400",
    usage: `BAD_REQUEST or UNPROCESSABLE_ENTITY on ${PAGES}`,
    url: "/en/i/h/ao/search",
  },
  forbidden: {
    code: "403",
    usage: `UNAUTHORIZED or FORBIDDEN on ${PAGES}`,
    url: "/en/i/q/admin",
  },
  maintenance: {
    code: "503",
    usage: `SERVICE_UNAVAILABLE on ${PAGES}`,
    url: "/en/i/q",
  },
  timeout: {
    code: "504",
    usage: `GATEWAY_TIMEOUT, or no answer within 30 seconds, on ${PAGES}`,
    url: "/en/i/q/root/qwl",
  },
  offline: {
    code: "NET",
    usage: "src/app/[locale]/error.tsx when the browser is offline",
    url: "/en/i/q/18",
  },
  crash: {
    code: "JS",
    usage: "src/app/[locale]/error.tsx and src/app/global-error.tsx",
    url: "/en/i/q/1/1",
  },
  contentDisabled: {
    code: "410",
    usage: `GONE on ${PAGES}`,
    url: "/en/i/q/2/255",
  },
  contentTemporarilyDisabled: {
    code: "PAUSE",
    usage: NO_SIGNAL,
    url: "/en/i/q/24",
  },
  contentUnderReview: { code: "REVIEW", usage: NO_SIGNAL, url: "/en/i/q/4/34" },
  contentLicensing: {
    code: "451",
    usage: `UNAVAILABLE_FOR_LEGAL_REASONS on ${PAGES}`,
    url: "/en/i/q/1/1",
  },
};

const humanize = (id: string) => {
  const words = id
    .replace(/([A-Z])/g, " $1")
    .trim()
    .toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
};

const screenEntries: Entry[] = ERROR_KINDS.map((kind) => ({
  id: kind,
  group: kind.startsWith("content") ? "content" : "screen",
  label: humanize(kind.replace(/^content(?=[A-Z])/, "")),
  code: SCREEN_INFO[kind]?.code ?? "—",
  file: "src/util/components/Error/errorScreens.ts",
  usage: SCREEN_INFO[kind]?.usage ?? NO_SIGNAL,
  url: SCREEN_INFO[kind]?.url ?? "/en",
  embeddable: true,
  render: (fullPage) => <ErrorScreen kind={kind} fullPage={fullPage} />,
}));

const Placeholder: React.FC<{ className: string }> = ({ className }) => (
  <div
    className={`rounded-2xl border border-border/60 bg-card/60 ${className}`}
  />
);

const SampleTranslation: React.FC<{
  name: string;
  children: React.ReactNode;
}> = ({ name, children }) => (
  <div className="flex flex-col gap-2">
    <span className="w-fit rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-300">
      {name}
    </span>
    {children}
  </div>
);

const NoticesPreview: React.FC = () => (
  <div className="p-6 md:p-10">
    <article className="rounded-2xl border border-border/60 bg-card/60 p-5 md:p-7">
      <p dir="rtl" className="font-arabic text-right text-3xl leading-[2.1]">
        إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ
      </p>
      <div className="mt-6 flex flex-col gap-5 border-t border-dashed border-border/60 pt-5">
        <SampleTranslation name="Sample translation">
          <p className="text-[15px] leading-7 text-foreground/90">
            It is You we worship and You we ask for help.
          </p>
        </SampleTranslation>
        {CONTENT_NOTICE_KINDS.map((kind, i) => (
          <SampleTranslation
            key={kind}
            name={`Translation ${String.fromCharCode(65 + i)}`}
          >
            <ContentNotice kind={kind} />
          </SampleTranslation>
        ))}
      </div>
    </article>
  </div>
);

const UnverifiedPreview: React.FC = () => (
  <div className="flex flex-col gap-4 p-6 md:p-10">
    <UnverifiedNotice reportSubject="Unverified translation" />
    <article className="rounded-2xl border border-dashed border-orange-500/30 bg-card/60 p-5 md:p-7">
      <p dir="rtl" className="font-arabic text-right text-3xl leading-[2.1]">
        ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ
      </p>
      <div className="mt-6 flex flex-col gap-2 border-t border-dashed border-border/60 pt-5">
        <UnverifiedBadge />
        <p className="text-[15px] leading-7 text-foreground/90">
          All praise is due to God, Lord of all the worlds.
        </p>
      </div>
    </article>
  </div>
);

export const ENTRIES: Entry[] = [
  ...screenEntries,
  {
    id: "section",
    group: "inline",
    label: "Section failed",
    code: "PART",
    file: "src/util/components/Error/SectionError.tsx",
    usage:
      "The verse page's Hadith tab and the isnad tree, when their request fails",
    url: "/en/i/q/2/255",
    render: () => (
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <Placeholder className="h-28" />
        <SectionError onRetry={() => undefined} />
        <Placeholder className="h-40" />
      </div>
    ),
  },
  {
    id: "notices",
    group: "inline",
    label: "Content notices",
    code: "PART",
    file: "src/util/components/Error/ContentNotice.tsx",
    usage: NO_SIGNAL,
    url: "/en/i/q/1/5",
    render: () => <NoticesPreview />,
  },
  {
    id: "unverified",
    group: "inline",
    label: "Unverified",
    code: "WARN",
    file: "src/util/components/Error/UnverifiedNotice.tsx",
    usage: NO_SIGNAL,
    url: "/en/i/q/1/2",
    render: () => <UnverifiedPreview />,
  },
  {
    id: "toasts",
    group: "toast",
    label: "Toast messages",
    code: "UI",
    file: "sonner: useRequestFailureToast.ts, ShareButton.tsx, root/[latin]/main.tsx",
    usage:
      "Load-more failures, copy-to-clipboard results and the high-occurrence warning on root pages",
    url: "/en/i/q/root/ktb",
  },
  {
    id: "under-construction",
    group: "other",
    label: "Under construction",
    code: "WIP",
    file: "src/util/components/ThisPageIsUnderConstruction.tsx",
    usage: "/statistics, /developers",
    url: "/en/statistics",
    render: () => <ThisPageIsUnderConstruction />,
  },
];
