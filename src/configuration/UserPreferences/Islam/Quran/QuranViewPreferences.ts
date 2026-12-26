import { makeAutoObservable } from "mobx";
import { PreferenceStore } from "@/configuration/UserPreferences/PreferenceStore";

export class QuranViewPreferences implements PreferenceStore {
  public static readonly MAX_FONT_SIZE = 108;
  public static readonly MIN_FONT_SIZE = 8;

  public readonly storageKey = "quran_view_prefs";

  private _fontSize = 32;
  private _shouldTranslationShown = true;
  private _shouldTransliterationShown = true;
  private _shouldEnglishTransliterationFallback = false;
  private _shouldVerseTextShown = true;

  public constructor() {
    makeAutoObservable(this, { storageKey: false });
  }

  public restore(saved: unknown) {
    if (typeof saved !== "object" || saved === null) return;
    const values = saved as Record<string, unknown>;
    if (typeof values._fontSize === "number") this.fontSize = values._fontSize;
    if (typeof values._shouldTranslationShown === "boolean")
      this._shouldTranslationShown = values._shouldTranslationShown;
    if (typeof values._shouldTransliterationShown === "boolean")
      this._shouldTransliterationShown = values._shouldTransliterationShown;
    if (typeof values._shouldEnglishTransliterationFallback === "boolean")
      this._shouldEnglishTransliterationFallback =
        values._shouldEnglishTransliterationFallback;
    if (typeof values._shouldVerseTextShown === "boolean")
      this._shouldVerseTextShown = values._shouldVerseTextShown;
  }

  public snapshot() {
    return {
      _fontSize: this._fontSize,
      _shouldTranslationShown: this._shouldTranslationShown,
      _shouldTransliterationShown: this._shouldTransliterationShown,
      _shouldEnglishTransliterationFallback:
        this._shouldEnglishTransliterationFallback,
      _shouldVerseTextShown: this._shouldVerseTextShown,
    };
  }

  public get shouldTranslationShown(): boolean {
    return this._shouldTranslationShown;
  }

  public toggleTranslationShown(): void {
    this._shouldTranslationShown = !this._shouldTranslationShown;
  }

  public get shouldTransliterationShown(): boolean {
    return this._shouldTransliterationShown;
  }

  public toggleTransliterationShown(): void {
    this._shouldTransliterationShown = !this._shouldTransliterationShown;
  }

  public get shouldEnglishTransliterationFallback(): boolean {
    return this._shouldEnglishTransliterationFallback;
  }

  public toggleEnglishTransliterationFallback(): void {
    this._shouldEnglishTransliterationFallback =
      !this._shouldEnglishTransliterationFallback;
  }

  public get shouldVerseTextShown(): boolean {
    return this._shouldVerseTextShown;
  }

  public toggleVerseTextShown(): void {
    this._shouldVerseTextShown = !this._shouldVerseTextShown;
  }

  public get fontSize(): number {
    return this._fontSize;
  }

  public set fontSize(value: number) {
    this._fontSize = Math.min(
      QuranViewPreferences.MAX_FONT_SIZE,
      Math.max(QuranViewPreferences.MIN_FONT_SIZE, value),
    );
  }
}
