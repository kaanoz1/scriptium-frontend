import React from "react";
import { LuChevronDown } from "react-icons/lu";
import { cn } from "@/lib/utils";

type Props = {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  meta?: React.ReactNode;
  defaultOpen?: boolean;
  arabic?: boolean;
  onOpen?: () => void;
  children: React.ReactNode;
};

const Disclosure: React.FC<Props> = ({ title, subtitle, meta, defaultOpen = false, arabic, onOpen, children }) => (
  <details
    open={defaultOpen}
    onToggle={(e) => e.currentTarget.open && onOpen?.()}
    className="group/disclosure border-b border-border/60"
  >
    <summary
      dir={arabic ? "rtl" : undefined}
      className="flex cursor-pointer list-none items-center gap-3 rounded-sm py-4 outline-none transition-colors hover:text-foreground/70 focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden"
    >
      {arabic && <span aria-hidden className="w-1 shrink-0 self-stretch rounded-full bg-amber-500" />}
      <span className={cn("min-w-0 flex-1", arabic ? "font-arabic text-2xl font-bold" : "font-medium")}>
        {title}
        {subtitle && (
          <span className="mt-0.5 block font-sans text-sm font-normal text-muted-foreground">
            <bdi>{subtitle}</bdi>
          </span>
        )}
      </span>
      {meta !== undefined && (
        <span className="shrink-0 text-sm tabular-nums text-muted-foreground">{meta}</span>
      )}
      <LuChevronDown
        aria-hidden
        size={16}
        className="shrink-0 text-muted-foreground transition-transform group-open/disclosure:rotate-180"
      />
    </summary>
    <div className="pb-6 pt-1">{children}</div>
  </details>
);

export default Disclosure;

export const DisclosureGroup: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex flex-col border-t border-border/60">{children}</div>
);
