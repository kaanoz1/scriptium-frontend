"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { LuSearch } from "react-icons/lu";
import { useTranslations } from "next-intl";
import { observer } from "mobx-react-lite";
import { SearchBarState } from "@/components/Navbar/classes/SearchBarState";
import { useSearchWindow, windowForScreen } from "@/components/Navbar/useSearchWindow";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Kbd from "@/components/Navbar/Kbd";

const loadDialog = () => import("@/components/Navbar/SearchCommandDialog");
const loadMobileModal = () => import("@/components/Navbar/MobileSearchModal");

const SearchCommandDialog = dynamic(loadDialog, { ssr: false });
const MobileSearchModal = dynamic(loadMobileModal, { ssr: false });

const PRELOAD_DELAY_MS = 2000;

const preloadWindow = () =>
  void (windowForScreen() === "dialog" ? loadDialog() : loadMobileModal());

type Props = {
  isCentered?: boolean;
};

const SearchBar: React.FC<Props> = observer(({ isCentered = true }) => {
  const t = useTranslations("Navbar");
  const { query } = SearchBarState.getInstance();
  const { openWindow, open, close } = useSearchWindow();
  const isDialogOpen = openWindow === "dialog";
  const [isDialogMounted, setIsDialogMounted] = useState(false);

  if (isDialogOpen && !isDialogMounted) setIsDialogMounted(true);

  useEffect(() => {
    const timeoutId = setTimeout(preloadWindow, PRELOAD_DELAY_MS);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <>
      {isCentered && (
        <div className="flex lg:hidden items-center justify-end w-full">
          <Button
            variant="ghost"
            size="icon"
            onClick={open}
            aria-label={t("Placeholder")}
            className="rounded-full h-10 w-10 text-muted-foreground"
          >
            <LuSearch size={22} />
          </Button>
        </div>
      )}

      <button
        type="button"
        onClick={open}
        className={cn(
          "items-center w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-muted-foreground transition-all",
          "hover:border-ring/50 hover:bg-accent/30",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/20",
          isCentered ? "hidden max-w-2xl lg:flex" : "flex",
        )}
      >
        <LuSearch size={18} className="shrink-0" />
        <span className="flex-1 truncate px-3 text-left">
          {query.trim() ? query : t("Placeholder")}
        </span>
        <span className="hidden lg:block">
          <Kbd>
            <span>↵</span>Enter
          </Kbd>
        </span>
      </button>

      {isDialogMounted && (
        <SearchCommandDialog
          open={isDialogOpen}
          onOpenChange={(isOpen) => (isOpen ? open() : close())}
        />
      )}

      {openWindow === "mobile" && <MobileSearchModal onClose={close} />}
    </>
  );
});

export default SearchBar;
