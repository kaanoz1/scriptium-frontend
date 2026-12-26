"use client";

import { createContext, ReactNode, useCallback, useContext, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const IsLoadingContext = createContext(false);
const StartLoadingContext = createContext<((href: string) => void) | null>(null);

const leavesPage = (href: string) => {
  const target = new URL(href, window.location.href);
  return (
    target.origin === window.location.origin &&
    target.pathname + target.search !==
      window.location.pathname + window.location.search
  );
};

export function LoadingProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPage = `${pathname}?${searchParams.toString()}`;
  const [leavingPage, setLeavingPage] = useState<string | null>(null);

  if (leavingPage !== null && leavingPage !== currentPage) setLeavingPage(null);

  const startLoading = useCallback(
    (href: string) => setLeavingPage(leavesPage(href) ? currentPage : null),
    [currentPage],
  );

  return (
    <StartLoadingContext.Provider value={startLoading}>
      <IsLoadingContext.Provider value={leavingPage === currentPage}>
        {children}
      </IsLoadingContext.Provider>
    </StartLoadingContext.Provider>
  );
}

export const useIsLoading = () => useContext(IsLoadingContext);

export function useStartLoading() {
  const startLoading = useContext(StartLoadingContext);
  if (!startLoading)
    throw new Error("useStartLoading must be used within LoadingProvider");
  return startLoading;
}

export function useLoadingRouter() {
  const router = useRouter();
  const startLoading = useStartLoading();
  return useMemo(
    () => ({
      push: (href: string) => {
        startLoading(href);
        router.push(href);
      },
    }),
    [router, startLoading],
  );
}
