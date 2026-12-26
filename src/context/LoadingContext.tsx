"use client";

import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

const IsLoadingContext = createContext(false);
const StartLoadingContext = createContext<(() => void) | null>(null);

export function LoadingProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const startLoading = useCallback(() => setIsLoading(true), []);

  useEffect(() => {
    setIsLoading(false);
  }, [pathname, searchParams]);

  return (
    <StartLoadingContext.Provider value={startLoading}>
      <IsLoadingContext.Provider value={isLoading}>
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
