export type ErrorTone =
  | "blue"
  | "amber"
  | "destructive"
  | "purple"
  | "orange"
  | "rose"
  | "sky"
  | "yellow"
  | "slate"
  | "red"
  | "zinc"
  | "violet";

export type ErrorToneClasses = {
  text: string;
  glow: string;
  pill: string;
  dot: string;
  surface: string;
  icon: string;
};

export const ERROR_TONES: Record<ErrorTone, ErrorToneClasses> = {
  blue: {
    text: "text-blue-600 dark:text-blue-400",
    glow: "bg-blue-500",
    pill: "border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-300",
    dot: "bg-blue-500",
    surface: "border-blue-500/25 bg-blue-500/[0.05]",
    icon: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  amber: {
    text: "text-amber-600 dark:text-amber-500",
    glow: "bg-amber-500",
    pill: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
    dot: "bg-amber-500",
    surface: "border-amber-500/25 bg-amber-500/[0.05]",
    icon: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  destructive: {
    text: "text-destructive",
    glow: "bg-destructive",
    pill: "border-destructive/30 bg-destructive/10 text-destructive",
    dot: "bg-destructive",
    surface: "border-destructive/25 bg-destructive/[0.05]",
    icon: "bg-destructive/10 text-destructive",
  },
  purple: {
    text: "text-purple-600 dark:text-purple-400",
    glow: "bg-purple-500",
    pill: "border-purple-500/30 bg-purple-500/10 text-purple-700 dark:text-purple-300",
    dot: "bg-purple-500",
    surface: "border-purple-500/25 bg-purple-500/[0.05]",
    icon: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
  },
  orange: {
    text: "text-orange-600 dark:text-orange-400",
    glow: "bg-orange-500",
    pill: "border-orange-500/30 bg-orange-500/10 text-orange-700 dark:text-orange-300",
    dot: "bg-orange-500",
    surface: "border-orange-500/25 bg-orange-500/[0.05]",
    icon: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
  },
  rose: {
    text: "text-rose-600 dark:text-rose-400",
    glow: "bg-rose-500",
    pill: "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300",
    dot: "bg-rose-500",
    surface: "border-rose-500/25 bg-rose-500/[0.05]",
    icon: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  },
  sky: {
    text: "text-sky-600 dark:text-sky-400",
    glow: "bg-sky-500",
    pill: "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
    dot: "bg-sky-500",
    surface: "border-sky-500/25 bg-sky-500/[0.05]",
    icon: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
  },
  yellow: {
    text: "text-yellow-600 dark:text-yellow-400",
    glow: "bg-yellow-500",
    pill: "border-yellow-500/30 bg-yellow-500/10 text-yellow-700 dark:text-yellow-300",
    dot: "bg-yellow-500",
    surface: "border-yellow-500/25 bg-yellow-500/[0.05]",
    icon: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400",
  },
  slate: {
    text: "text-slate-600 dark:text-slate-300",
    glow: "bg-slate-500",
    pill: "border-slate-500/30 bg-slate-500/10 text-slate-700 dark:text-slate-300",
    dot: "bg-slate-500",
    surface: "border-slate-500/25 bg-slate-500/[0.05]",
    icon: "bg-slate-500/10 text-slate-600 dark:text-slate-300",
  },
  red: {
    text: "text-red-600 dark:text-red-400",
    glow: "bg-red-500",
    pill: "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300",
    dot: "bg-red-500",
    surface: "border-red-500/25 bg-red-500/[0.05]",
    icon: "bg-red-500/10 text-red-600 dark:text-red-400",
  },
  zinc: {
    text: "text-zinc-600 dark:text-zinc-300",
    glow: "bg-zinc-500",
    pill: "border-zinc-500/30 bg-zinc-500/10 text-zinc-700 dark:text-zinc-300",
    dot: "bg-zinc-500",
    surface: "border-zinc-500/25 bg-zinc-500/[0.05]",
    icon: "bg-zinc-500/10 text-zinc-600 dark:text-zinc-300",
  },
  violet: {
    text: "text-violet-600 dark:text-violet-400",
    glow: "bg-violet-500",
    pill: "border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300",
    dot: "bg-violet-500",
    surface: "border-violet-500/25 bg-violet-500/[0.05]",
    icon: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
};
