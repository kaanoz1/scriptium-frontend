"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, ReactNode, useEffect } from "react";
import { EnvGuard } from "@/util/EnvGuard";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { ThemeProvider } from "@/util/components/ThemeProvider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "sonner";
import { PreferencesProvider } from "@/context/PreferencesContext";
import { PreferencesSnapshot } from "@/configuration/UserPreferences/PreferencesSnapshot";
import { TTranslationComplete } from "@/dto/Islam/Quran/Translation/Complete";
import { LoadingProvider } from "@/context/LoadingContext";
import GlobalLoadingOverlay from "@/components/GlobalLoadingOverlay";

type Props = {
  preferences: PreferencesSnapshot;
  translations: Array<TTranslationComplete>;
  children: ReactNode;
};

export default function Providers({ preferences, translations, children }: Props) {
  const [mounted, setMounted] = useState(false);
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  useEffect(() => setMounted(true), []);

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      enableColorScheme={false}
    >
      <TooltipProvider>
        <QueryClientProvider client={queryClient}>
          <LoadingProvider>
            <PreferencesProvider snapshot={preferences} translations={translations}>
              {children}
            </PreferencesProvider>
            {mounted ? (
              <>
                {EnvGuard.isDevelopment && (
                  <ReactQueryDevtools initialIsOpen={false} />
                )}
                <Toaster style={{ fontFamily: "var(--font-sans)" }} />
              </>
            ) : (
              <>
                <div
                  id="boot-cover"
                  className="fixed inset-0 z-100 bg-background"
                  aria-hidden="true"
                />
                <noscript>
                  <style>{"#boot-cover{display:none}"}</style>
                </noscript>
              </>
            )}
            <GlobalLoadingOverlay />
          </LoadingProvider>
        </QueryClientProvider>
      </TooltipProvider>
    </ThemeProvider>
  );
}
