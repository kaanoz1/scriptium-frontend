"use client";

import React from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import SearchSettings from "@/components/Navbar/SearchSettings";

type Props = {
  onClose: () => void;
};

const MobileSearchBarSettingsModal: React.FC<Props> = ({ onClose }) => {
  const t = useTranslations("Navbar.Configuration");

  return createPortal(
    <main className="fixed inset-0 z-10000 flex flex-col bg-background font-sans text-foreground animate-in slide-in-from-bottom duration-300">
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
        <h2 className="truncate text-base font-semibold">{t("Header")}</h2>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-5">
        <SearchSettings />
      </div>

      <footer className="shrink-0 border-t border-border/60 bg-background px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <Button className="h-11 w-full rounded-xl text-sm font-semibold" onClick={onClose}>
          {t("Apply")}
        </Button>
      </footer>
    </main>,
    document.body,
  );
};

export default MobileSearchBarSettingsModal;
