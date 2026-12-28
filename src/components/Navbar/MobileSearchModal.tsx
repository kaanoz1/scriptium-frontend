"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft } from "lucide-react";
import { LuSearch, LuSettings2, LuX } from "react-icons/lu";
import { observer } from "mobx-react-lite";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Command, CommandList } from "@/components/ui/command";
import { SearchBarState } from "@/components/Navbar/classes/SearchBarState";
import MobileSearchBarSettingsModal from "@/components/Navbar/MobileSearchBarSettingsModal";
import SearchResultsList from "@/components/Navbar/SearchResultsList";
import SearchScopeFilter from "@/components/Navbar/SearchScopeFilter";
import ArabicKeyboard from "@/components/ArabicInput/ArabicKeyboard";
import KeyboardToggle from "@/components/ArabicInput/KeyboardToggle";
import { useArabicTyping } from "@/components/ArabicInput/useArabicTyping";
import { useSearch } from "@/components/Navbar/useSearch";

type Props = {
  onClose: () => void;
};

const MobileSearchModal: React.FC<Props> = observer(({ onClose }) => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const state = useMemo(() => SearchBarState.getInstance(), []);

  const t = useTranslations("Navbar.QuickNavigation.MobileSearchModal");
  const ct = useTranslations("Navbar.Configuration");
  const inputRef = useRef<HTMLInputElement>(null);
  const typing = useArabicTyping(inputRef, state.query, (value) => (state.query = value));

  useEffect(() => {
    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, []);

  useSearch(state, true);

  const hasQuery = !!state.query.trim();

  const modalContent = (
    <main className="fixed inset-0 z-9999 flex flex-col bg-background font-sans text-foreground animate-in fade-in duration-200">
      <Command
        shouldFilter={false}
        className="flex h-full w-full flex-col rounded-none border-none bg-transparent"
      >
        <header className="flex h-14 shrink-0 items-center gap-1.5 border-b border-border/60 bg-background/95 px-2 backdrop-blur">
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label={t("Back")}
            className="h-10 w-10 shrink-0 rounded-full"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>

          <label className="relative flex min-w-0 flex-1 items-center">
            <LuSearch
              size={16}
              className="pointer-events-none absolute left-3.5 text-muted-foreground"
            />
            <input
              ref={inputRef}
              autoFocus
              dir="auto"
              inputMode={typing.isOpen ? "none" : undefined}
              value={state.query}
              onChange={(e) => (state.query = e.target.value)}
              type="search"
              enterKeyHint="search"
              placeholder={t("SearchInputPlaceholder")}
              aria-label={t("SearchInputPlaceholder")}
              className="h-10 w-full rounded-full border border-border/60 bg-muted/40 pl-10 pr-9 text-base outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground/25 focus:bg-background [&::-webkit-search-cancel-button]:hidden"
            />
            {state.query && (
              <button
                type="button"
                onClick={() => (state.query = "")}
                aria-label={t("Clear")}
                className="absolute right-2 flex h-6 w-6 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <LuX size={14} />
              </button>
            )}
          </label>

          <KeyboardToggle
            isOpen={typing.isOpen}
            keyboardId={typing.keyboardId}
            onToggle={typing.toggle}
            className="px-1.5"
          />

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsSettingsOpen(true)}
            aria-label={ct("Header")}
            className="h-10 w-10 shrink-0 rounded-full"
          >
            <LuSettings2 size={18} />
          </Button>
        </header>

        {typing.isOpen && (
          <div className="shrink-0 border-b border-border/60 p-2">
            <ArabicKeyboard {...typing.keyboardProps} />
          </div>
        )}

        <SearchScopeFilter />

        <section className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden">
          <CommandList className="h-full max-h-full px-2 py-3">
            {hasQuery ? (
              <SearchResultsList state={state} onNavigate={onClose} onOpenKeyboard={typing.open} />
            ) : (
              <div className="flex flex-col items-center justify-center gap-3 px-6 py-20 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border/60 bg-muted/40 text-muted-foreground">
                  <LuSearch size={20} />
                </span>
                <p className="text-sm text-muted-foreground">
                  {t("SearchInputPlaceholder")}
                </p>
              </div>
            )}
          </CommandList>
        </section>
      </Command>

      {isSettingsOpen && (
        <MobileSearchBarSettingsModal
          onClose={() => setIsSettingsOpen(false)}
        />
      )}
    </main>
  );

  return typeof window !== "undefined"
    ? createPortal(modalContent, document.body)
    : null;
});

export default MobileSearchModal;
