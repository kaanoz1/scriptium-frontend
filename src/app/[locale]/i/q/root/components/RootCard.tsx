import React, { memo } from "react";
import { BarChart2 } from "lucide-react";
import { RootWithWordCount } from "@/classes/Islam/Quran/Root/WithWordCount";
import LoadingLink from "@/components/LoadingLink";

type Props = {
  root: RootWithWordCount;
  href: string;
  arabicFontClassName: string;
};

const RootCard: React.FC<Props> = ({ root, href, arabicFontClassName }) => (
  <LoadingLink
    href={href}
    className="group relative flex h-full flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border border-border/60 bg-card/70 px-4 pb-5 pt-8 backdrop-blur-sm transition-all duration-300 [contain-intrinsic-size:auto_8.5rem] [content-visibility:auto] hover:-translate-y-0.5 hover:border-emerald-500/40 hover:shadow-lg hover:shadow-emerald-500/5"
  >
    <span className="absolute right-3 top-3 inline-flex items-center gap-1 text-[10px] font-medium tabular-nums text-muted-foreground">
      <BarChart2 size={11} />
      {root.occurrences}
    </span>
    <span
      className={`text-4xl text-foreground transition-colors group-hover:text-emerald-700 dark:group-hover:text-emerald-300 ${arabicFontClassName}`}
      dir="rtl"
    >
      {root.text}
    </span>
    <span className="font-mono text-xs tracking-wider text-muted-foreground transition-colors group-hover:text-foreground">
      {root.latin}
    </span>
  </LoadingLink>
);

export default memo(RootCard);
