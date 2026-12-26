"use client";

import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { enableStaticRendering } from "mobx-react-lite";
import { useLocale } from "next-intl";
import { UserPreferences } from "@/configuration/UserPreferences/UserPreferences";
import { PreferencesSnapshot } from "@/configuration/UserPreferences/PreferencesSnapshot";
import { TTranslationComplete } from "@/dto/Islam/Quran/Translation/Complete";

enableStaticRendering(typeof window === "undefined");

const PreferencesContext = createContext<UserPreferences | null>(null);

type Props = {
  snapshot: PreferencesSnapshot;
  translations: Array<TTranslationComplete>;
  children: ReactNode;
};

export function PreferencesProvider({ snapshot, translations, children }: Props) {
  const locale = useLocale();
  const [preferences] = useState(
    () => new UserPreferences(snapshot, translations, locale),
  );

  useEffect(() => {
    if (!preferences.quranTranslations.isLoaded)
      void preferences.quranTranslations.loadFromApi();
    return preferences.connectToBrowser();
  }, [preferences]);

  return (
    <PreferencesContext.Provider value={preferences}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): UserPreferences {
  const preferences = useContext(PreferencesContext);
  if (!preferences)
    throw new Error("usePreferences must be used within PreferencesProvider");
  return preferences;
}
