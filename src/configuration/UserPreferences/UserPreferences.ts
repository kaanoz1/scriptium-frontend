import { autorun, reaction } from "mobx";
import { TTranslationComplete } from "@/dto/Islam/Quran/Translation/Complete";
import { ArabicFontPreferences } from "@/configuration/UserPreferences/Islam/ArabicFontPreferences";
import { HadithViewPreferences } from "@/configuration/UserPreferences/Islam/Hadith/HadithViewPreferences";
import { QuranTextVariationPreferences } from "@/configuration/UserPreferences/Islam/Quran/QuranTextVariationPreferences";
import { QuranTranslationPreferences } from "@/configuration/UserPreferences/Islam/Quran/QuranTranslationPreferences";
import { QuranViewPreferences } from "@/configuration/UserPreferences/Islam/Quran/QuranViewPreferences";
import { SearchPreferences } from "@/configuration/UserPreferences/Search/SearchPreferences";
import { PreferenceStore } from "@/configuration/UserPreferences/PreferenceStore";
import {
  PREFERENCES_COOKIE,
  PreferencesSnapshot,
} from "@/configuration/UserPreferences/PreferencesSnapshot";

const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365;

const readStorage = (key: string): unknown => {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null");
  } catch {
    return null;
  }
};

const writeStorage = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    return;
  }
};

const writeCookie = (snapshot: PreferencesSnapshot) => {
  const secure = window.location.protocol === "https:" ? "; secure" : "";
  document.cookie = `${PREFERENCES_COOKIE}=${encodeURIComponent(JSON.stringify(snapshot))}; path=/; max-age=${COOKIE_MAX_AGE_SECONDS}; samesite=lax${secure}`;
};

export class UserPreferences {
  public readonly arabicFont = new ArabicFontPreferences();
  public readonly hadithView = new HadithViewPreferences();
  public readonly quranView = new QuranViewPreferences();
  public readonly quranTextVariations = new QuranTextVariationPreferences();
  public readonly search = new SearchPreferences();
  public readonly quranTranslations: QuranTranslationPreferences;

  private readonly stores: ReadonlyArray<PreferenceStore>;

  public constructor(
    snapshot: PreferencesSnapshot,
    translations: Array<TTranslationComplete>,
    locale: string,
  ) {
    this.quranTranslations = new QuranTranslationPreferences(locale);
    this.stores = [
      this.arabicFont,
      this.hadithView,
      this.quranView,
      this.quranTextVariations,
      this.search,
      this.quranTranslations,
    ];

    for (const store of this.stores) store.restore(snapshot[store.storageKey]);
    this.quranTranslations.load(translations);
  }

  public connectToBrowser(): () => void {
    this.restoreFromStorage();

    const disposers: Array<() => void> = this.stores.map((store) =>
      reaction(
        () => store.snapshot(),
        (value) => {
          if (value !== null) writeStorage(store.storageKey, value);
        },
        {
          equals: (a, b) => JSON.stringify(a) === JSON.stringify(b),
        },
      ),
    );
    disposers.push(
      autorun(() =>
        writeCookie(
          Object.fromEntries(
            this.stores.map((store) => [store.storageKey, store.snapshot()]),
          ),
        ),
      ),
    );

    const onStorage = (event: StorageEvent) => {
      const store = this.stores.find((s) => s.storageKey === event.key);
      if (store) store.restore(readStorage(store.storageKey));
    };
    window.addEventListener("storage", onStorage);
    disposers.push(() => window.removeEventListener("storage", onStorage));

    return () => disposers.forEach((dispose) => dispose());
  }

  private restoreFromStorage() {
    for (const store of this.stores) {
      const saved = readStorage(store.storageKey);
      if (saved === null) continue;
      if (JSON.stringify(saved) !== JSON.stringify(store.snapshot()))
        store.restore(saved);
    }

    if (readStorage(this.arabicFont.storageKey) === null)
      this.restoreLegacyFont();
  }

  private restoreLegacyFont() {
    const quran = readStorage(this.quranView.storageKey) as {
      _selectedArabicFont?: { name?: unknown };
    } | null;
    const hadith = readStorage(this.hadithView.storageKey) as {
      font?: unknown;
    } | null;

    const restored = [quran?._selectedArabicFont?.name, hadith?.font].some(
      (name) => this.arabicFont.restore({ font: name }),
    );
    if (restored)
      writeStorage(this.arabicFont.storageKey, this.arabicFont.snapshot());
  }
}
