import { makeAutoObservable } from "mobx";
import { ARABIC_FONT_INSTANCES } from "@/fonts/Arabic/_index";
import { ArabicFont } from "@/fonts/Arabic/ArabicFont";

const STORAGE_KEY = "arabic_font_pref";
// Before the font was shared, the Qur'an and hadith pages each stored their own.
const LEGACY_QURAN_KEY = "quran_view_prefs";
const LEGACY_HADITH_KEY = "hadith_view_prefs";

const findFont = (name: unknown): ArabicFont | undefined =>
  Object.values(ARABIC_FONT_INSTANCES).find((f) => f.name === name);

const readJson = (key: string): Record<string, unknown> | null => {
  const raw = localStorage.getItem(key);
  return raw ? JSON.parse(raw) : null;
};

/** The Arabic font used for every Arabic text: Qur'an verses and hadiths alike (persisted in localStorage). */
export class ArabicFontPreferences {
  private static _instance: ArabicFontPreferences | null = null;

  private _font: ArabicFont = ARABIC_FONT_INSTANCES.Amiri;
  private _hydrated = false;

  public static getInstance(): ArabicFontPreferences {
    if (this._instance === null) this._instance = new ArabicFontPreferences();
    return this._instance;
  }

  private constructor() {
    makeAutoObservable(this);
  }

  public hydrate() {
    if (this._hydrated || typeof window === "undefined") return;
    this._hydrated = true;
    try {
      const saved = readJson(STORAGE_KEY);
      if (saved) {
        this._font = findFont(saved.font) ?? this._font;
        return;
      }

      // First visit since the font was shared: keep what the user picked, preferring the Qur'an's.
      const legacyQuran = readJson(LEGACY_QURAN_KEY)?._selectedArabicFont as { name?: unknown } | undefined;
      const legacyHadith = readJson(LEGACY_HADITH_KEY)?.font;
      const legacy = findFont(legacyQuran?.name) ?? findFont(legacyHadith);
      if (legacy) {
        this._font = legacy;
        this.persist();
      }
    } catch {
      // Corrupt or blocked storage: keep the default.
    }
  }

  private persist() {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ font: this._font.name }));
    } catch {
      // Storage unavailable (private mode): the font lasts for this visit.
    }
  }

  get font(): ArabicFont {
    return this._font;
  }

  set font(value: ArabicFont) {
    this._font = value;
    this.persist();
  }
}
