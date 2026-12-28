"use client";

import React, { useRef, useState } from "react";
import { observer } from "mobx-react-lite";
import { useTranslations } from "next-intl";
import { Command as CommandPrimitive } from "cmdk";
import { LuSearch, LuSettings2, LuX } from "react-icons/lu";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Command, CommandList } from "@/components/ui/command";
import { Button } from "@/components/ui/button";
import ArabicKeyboard from "@/components/ArabicInput/ArabicKeyboard";
import KeyboardToggle from "@/components/ArabicInput/KeyboardToggle";
import { useArabicTyping } from "@/components/ArabicInput/useArabicTyping";
import { SearchBarState } from "@/components/Navbar/classes/SearchBarState";
import SearchResultsList from "@/components/Navbar/SearchResultsList";
import SearchScopeFilter from "@/components/Navbar/SearchScopeFilter";
import SearchSettings from "@/components/Navbar/SearchSettings";
import QuickNavigationInformation from "@/components/Navbar/QuickNavigationInformation";
import Kbd from "@/components/Navbar/Kbd";
import { keepEnter } from "@/components/Navbar/keepEnter";
import { useSearch } from "@/components/Navbar/useSearch";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const SearchCommandDialog: React.FC<Props> = ({ open, onOpenChange }) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    {open && <SearchDialogContent onClose={() => onOpenChange(false)} />}
  </Dialog>
);

const SearchDialogContent: React.FC<{ onClose: () => void }> = observer(({ onClose }) => {
  const [isInSettings, setIsInSettings] = useState(false);
  const state = SearchBarState.getInstance();
  const t = useTranslations("Navbar");
  const mt = useTranslations("Navbar.QuickNavigation.MobileSearchModal");
  const inputRef = useRef<HTMLInputElement>(null);
  const typing = useArabicTyping(inputRef, state.query, (value) => (state.query = value));

  useSearch(state, true);

  const goBackOnEscape = (event: KeyboardEvent) => {
    if (!typing.isOpen && !isInSettings) return;
    event.preventDefault();
    if (typing.isOpen) typing.close();
    else setIsInSettings(false);
  };

  return (
    <DialogContent
      showCloseButton={false}
      aria-describedby={undefined}
      onEscapeKeyDown={goBackOnEscape}
      className="top-[8%] w-[95vw] translate-y-0 gap-0 overflow-hidden p-0 sm:w-full sm:max-w-3xl"
    >
      <DialogTitle className="sr-only">{t("Placeholder")}</DialogTitle>

      <Command
        shouldFilter={false}
        className="h-auto max-h-[84dvh] rounded-none border-none bg-transparent p-0 shadow-none"
      >
        <div className="flex shrink-0 items-center gap-1 border-b border-border/60 py-1.5 pl-4 pr-2">
          <LuSearch size={18} className="shrink-0 text-muted-foreground" aria-hidden />
          <CommandPrimitive.Input
            ref={inputRef}
            autoFocus
            dir="auto"
            value={state.query}
            onValueChange={(value) => (state.query = value)}
            inputMode={typing.isOpen ? "none" : undefined}
            placeholder={t("Placeholder")}
            aria-label={t("Placeholder")}
            className="h-11 min-w-0 flex-1 bg-transparent px-2 text-base outline-none placeholder:text-muted-foreground"
          />
          <div onKeyDown={keepEnter} className="flex shrink-0 items-center gap-1">
            <KeyboardToggle isOpen={typing.isOpen} keyboardId={typing.keyboardId} onToggle={typing.toggle} />
            <QuickNavigationInformation />
            <Button
              type="button"
              aria-label={t("Configuration.Header")}
              aria-pressed={isInSettings}
              variant={isInSettings ? "secondary" : "ghost"}
              size="icon"
              className="h-8 w-8 rounded-full"
              onClick={() => setIsInSettings((isOpen) => !isOpen)}
            >
              <LuSettings2 size={16} />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-full"
              aria-label={mt("Close")}
              onClick={onClose}
            >
              <LuX size={16} />
            </Button>
          </div>
        </div>

        {typing.isOpen && (
          <div onKeyDown={keepEnter} className="shrink-0 border-b border-border/60 p-3">
            <ArabicKeyboard {...typing.keyboardProps} />
          </div>
        )}

        <SearchScopeFilter />

        {isInSettings ? (
          <div className="h-[55dvh] min-h-0 overflow-y-auto p-5">
            <SearchSettings />
          </div>
        ) : (
          <CommandList className="h-[55dvh] max-h-none min-h-0 p-2">
            {state.query.trim() && (
              <SearchResultsList state={state} onNavigate={onClose} onOpenKeyboard={typing.open} />
            )}
          </CommandList>
        )}

        <div className="hidden shrink-0 items-center justify-between border-t border-border px-3 py-2 text-[11px] text-muted-foreground sm:flex">
          <div className="flex items-center gap-2">
            <Kbd>↑</Kbd>
            <Kbd>↓</Kbd>
            <span>{mt("Navigate")}</span>
            <Kbd>↵</Kbd>
            <span>{mt("Select")}</span>
          </div>
          <div className="flex items-center gap-1">
            <Kbd>Esc</Kbd>
            <span>{isInSettings || typing.isOpen ? mt("Back") : mt("Close")}</span>
          </div>
        </div>
      </Command>
    </DialogContent>
  );
});

export default SearchCommandDialog;
