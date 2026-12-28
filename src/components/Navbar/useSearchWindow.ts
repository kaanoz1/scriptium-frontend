import { useEffect, useState } from "react";

export type SearchWindow = "dialog" | "mobile";

const DESKTOP_MIN_WIDTH = 1024;

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, summary, [contenteditable="true"], [role="button"], [tabindex]';

export const windowForScreen = (): SearchWindow =>
  window.innerWidth > DESKTOP_MIN_WIDTH ? "dialog" : "mobile";

const isToggleShortcut = (event: KeyboardEvent): boolean =>
  (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";

const isPlainEnter = (event: KeyboardEvent): boolean =>
  event.key === "Enter" &&
  !(event.repeat || event.isComposing || event.defaultPrevented) &&
  !(event.metaKey || event.ctrlKey || event.altKey || event.shiftKey);

const isUsedByFocusedElement = ({ target }: KeyboardEvent): boolean => {
  const focused = target instanceof Element ? target.closest(INTERACTIVE_SELECTOR) : null;
  const isLinkToThisPage =
    focused instanceof HTMLAnchorElement && focused.pathname === window.location.pathname;
  return focused !== null && !isLinkToThisPage;
};

const isAnotherWindowOpen = (): boolean =>
  document.querySelector('[role="dialog"], [role="menu"]') !== null;

export const useSearchWindow = () => {
  const [openWindow, setOpenWindow] = useState<SearchWindow | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (isToggleShortcut(event)) {
        event.preventDefault();
        setOpenWindow((current) => (current ? null : windowForScreen()));
      } else if (isPlainEnter(event) && !isAnotherWindowOpen() && !isUsedByFocusedElement(event)) {
        event.preventDefault();
        setOpenWindow(windowForScreen());
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return {
    openWindow,
    open: () => setOpenWindow(windowForScreen()),
    close: () => setOpenWindow(null),
  };
};
