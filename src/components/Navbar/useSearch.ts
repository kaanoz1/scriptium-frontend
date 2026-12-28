import { useEffect } from "react";
import { useLocale } from "next-intl";
import { SearchBarState } from "@/components/Navbar/classes/SearchBarState";
import { usePreferences } from "@/context/PreferencesContext";

const DEBOUNCE_MS = 250;

export const useSearch = (state: SearchBarState, isActive: boolean) => {
  const locale = useLocale();
  const { search } = usePreferences();
  const { query } = state;
  const { scopes, methodology } = search;

  useEffect(() => {
    if (!isActive || !query.trim()) return;

    const timeoutId = setTimeout(
      () => state.search({ locale, methodology }, scopes),
      DEBOUNCE_MS,
    );

    return () => clearTimeout(timeoutId);
  }, [state, isActive, query, scopes, methodology, locale]);
};
