"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import {
  LuMonitor,
  LuSmartphone,
  LuMaximize,
  LuPanelTop,
  LuBell,
  LuFileCode,
  LuMapPin,
  LuChevronUp,
  LuChevronDown,
} from "react-icons/lu";
import { useRequestFailureToast } from "@/util/components/Error/useRequestFailureToast";
import { ResponseCodes } from "@/util/types/ResponseCodes";
import { instrumentSerif } from "@/fonts";
import { cn } from "@/lib/utils";
import { ENTRIES, Group, GROUP_LABELS } from "./entries";

const ToastPanel: React.FC = () => {
  const st = useTranslations(
    "Pages.Islam.Quran.Chapter.Components.VerseContainer.VerseContainerHeader.UtilToolButtons.ShareButton",
  );
  const rt = useTranslations("Pages.Islam.Quran.Root.Messages");

  const notifyFailure = useRequestFailureToast();
  const retry = () => toast.dismiss();

  const items: {
    label: string;
    tag: string;
    fire: () => void;
  }[] = [
    {
      label: "Copy succeeded",
      tag: "success",
      fire: () => toast.success(st("CopySuccessful")),
    },
    {
      label: "Copy failed",
      tag: "error",
      fire: () => toast.error(st("CopyFailed")),
    },
    {
      label: "High occurrences",
      tag: "warning",
      fire: () =>
        toast.warning(rt("HighOccurrencesWarningTitle"), {
          description: rt("HighOccurrencesWarningDesc"),
          duration: 8000,
        }),
    },
    {
      label: "Network error",
      tag: "error",
      fire: () => notifyFailure(ResponseCodes.NETWORK_ERROR, retry),
    },
    {
      label: "Rate limited",
      tag: "warning",
      fire: () => notifyFailure(ResponseCodes.TOO_MANY_REQUESTS),
    },
    {
      label: "Request failed",
      tag: "error",
      fire: () => notifyFailure(ResponseCodes.INTERNAL_SERVER_ERROR, retry),
    },
  ];

  return (
    <div className="flex min-h-[28rem] flex-col items-center justify-center gap-6 p-8 text-center">
      <p className="max-w-sm text-sm text-muted-foreground">
        Toasts appear in the app’s global toaster, outside this frame.
      </p>
      <div className="grid w-full max-w-lg grid-cols-1 gap-2 sm:grid-cols-2">
        {items.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={item.fire}
            className="flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-background/70 px-4 py-3 text-left text-sm transition-colors hover:border-foreground/30"
          >
            <span className="font-medium">{item.label}</span>
            <span className="rounded-full bg-muted px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
              {item.tag}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

const Segmented = <T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (v: T) => void;
  options: {
    value: T;
    label: string;
    icon: React.ReactNode;
    disabled?: boolean;
  }[];
}) => (
  <div className="inline-flex rounded-xl border border-border/60 bg-muted/40 p-0.5">
    {options.map((o) => (
      <button
        key={o.value}
        type="button"
        disabled={o.disabled}
        onClick={() => onChange(o.value)}
        aria-pressed={value === o.value}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-[10px] px-2.5 py-1.5 text-xs font-medium transition-all disabled:cursor-not-allowed disabled:opacity-40",
          value === o.value
            ? "bg-background text-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        {o.icon}
        {o.label}
      </button>
    ))}
  </div>
);

const Client: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(() => {
    const fromHash =
      typeof window === "undefined" ? "" : window.location.hash.slice(1);
    return ENTRIES.some((e) => e.id === fromHash) ? fromHash : ENTRIES[0].id;
  });
  const [layout, setLayout] = useState<"full" | "embedded">("full");
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");

  const select = useCallback((id: string) => {
    setSelectedId(id);
    window.history.replaceState(null, "", `#${id}`);
  }, []);

  const index = ENTRIES.findIndex((e) => e.id === selectedId);
  const entry = ENTRIES[index];

  const move = useCallback(
    (delta: number) =>
      select(ENTRIES[(index + delta + ENTRIES.length) % ENTRIES.length].id),
    [index, select],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest("input, textarea, [contenteditable]") ||
        e.metaKey ||
        e.ctrlKey
      )
        return;
      if (e.key === "ArrowDown" || e.key === "j") {
        e.preventDefault();
        move(1);
      } else if (e.key === "ArrowUp" || e.key === "k") {
        e.preventDefault();
        move(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [move]);

  const grouped = useMemo(
    () =>
      (Object.keys(GROUP_LABELS) as Group[]).map((g) => ({
        group: g,
        items: ENTRIES.filter((e) => e.group === g),
      })),
    [],
  );

  const embeddable = !!entry.embeddable;
  const fullPage = layout === "full" || !embeddable;

  return (
    <main className="min-h-[calc(100vh-150px)] px-4 pb-16 pt-8 sm:px-6 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-300">
              Development only
            </span>
            <h1
              className={cn(
                instrumentSerif.className,
                "mt-2 text-5xl tracking-tight",
              )}
            >
              Error gallery
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Every error state is rendered directly, so nothing has to go wrong
              to see it. Use ↑/↓ to move between them.
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[17rem_1fr]">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <nav className="flex flex-col gap-5 rounded-2xl border border-border/60 bg-card/60 p-3 backdrop-blur-sm">
              {grouped.map(({ group, items }) => (
                <div key={group}>
                  <h2 className="px-2 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground/70">
                    {GROUP_LABELS[group]}
                  </h2>
                  <ul className="flex flex-col gap-0.5">
                    {items.map((e) => {
                      const active = e.id === selectedId;
                      return (
                        <li key={e.id}>
                          <button
                            type="button"
                            onClick={() => select(e.id)}
                            aria-current={active ? "true" : undefined}
                            className={cn(
                              "flex w-full items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left text-sm transition-colors",
                              active
                                ? "bg-foreground text-background"
                                : "hover:bg-muted",
                            )}
                          >
                            <span className="truncate">{e.label}</span>
                            <span
                              className={cn(
                                "shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[10px] tabular-nums",
                                active
                                  ? "bg-background/20"
                                  : "bg-muted text-muted-foreground",
                              )}
                            >
                              {e.code}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </nav>
          </aside>

          <section className="flex min-w-0 flex-col gap-3">
            <div className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-border/60 bg-card/60 p-4 backdrop-blur-sm">
              <div className="min-w-0 space-y-1.5">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-semibold">{entry.label}</h2>
                  <span className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-xs">
                    {entry.code}
                  </span>
                </div>
                <p className="flex items-start gap-1.5 text-xs text-muted-foreground">
                  <LuFileCode size={13} className="mt-px shrink-0" />
                  <code className="break-all font-mono">{entry.file}</code>
                </p>
                <p className="flex items-start gap-1.5 text-xs text-muted-foreground">
                  <LuMapPin size={13} className="mt-px shrink-0" />
                  <span>{entry.usage}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Segmented
                  value={fullPage ? "full" : "embedded"}
                  onChange={setLayout}
                  options={[
                    {
                      value: "full",
                      label: "Full page",
                      icon: <LuMaximize size={13} />,
                    },
                    {
                      value: "embedded",
                      label: "Embedded",
                      icon: <LuPanelTop size={13} />,
                      disabled: !embeddable,
                    },
                  ]}
                />
                <Segmented
                  value={viewport}
                  onChange={setViewport}
                  options={[
                    {
                      value: "desktop",
                      label: "Desktop",
                      icon: <LuMonitor size={13} />,
                    },
                    {
                      value: "mobile",
                      label: "Mobile",
                      icon: <LuSmartphone size={13} />,
                    },
                  ]}
                />
                <div className="inline-flex rounded-xl border border-border/60 bg-muted/40 p-0.5">
                  <button
                    type="button"
                    onClick={() => move(-1)}
                    aria-label="Previous"
                    className="rounded-[10px] p-1.5 text-muted-foreground hover:bg-background hover:text-foreground"
                  >
                    <LuChevronUp size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => move(1)}
                    aria-label="Next"
                    className="rounded-[10px] p-1.5 text-muted-foreground hover:bg-background hover:text-foreground"
                  >
                    <LuChevronDown size={14} />
                  </button>
                </div>
              </div>
            </div>

            <div
              className={cn(
                "mx-auto w-full overflow-hidden rounded-2xl border border-border/70 bg-background shadow-xl shadow-black/[0.04] transition-[max-width] duration-300",
                viewport === "mobile" ? "max-w-[390px]" : "max-w-full",
              )}
            >
              <div className="flex items-center gap-3 border-b border-border/60 bg-muted/40 px-3 py-2">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                </div>
                <div className="min-w-0 flex-1 truncate rounded-md bg-background/80 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                  scriptium.net{entry.url}
                </div>
                {entry.group === "toast" && (
                  <LuBell size={14} className="text-muted-foreground" />
                )}
              </div>

              <div
                key={`${entry.id}-${fullPage}-${viewport}`}
                className="relative"
              >
                {entry.group === "toast" ? (
                  <ToastPanel />
                ) : fullPage ? (
                  entry.render?.(true)
                ) : (
                  <div className="p-6 md:p-10">
                    <div className="mb-4 h-10 w-2/3 rounded-xl bg-muted/60" />
                    <div className="rounded-2xl border border-border/60 bg-card/40">
                      {entry.render?.(false)}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default Client;
