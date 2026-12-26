import { makeAutoObservable } from "mobx";
import { PreferenceStore } from "@/configuration/UserPreferences/PreferenceStore";
import { ARABIC_FONT_INSTANCES } from "@/fonts/Arabic/_index";
import { ArabicFont } from "@/fonts/Arabic/ArabicFont";

const findFont = (name: unknown): ArabicFont | undefined =>
  Object.values(ARABIC_FONT_INSTANCES).find((f) => f.name === name);

export class ArabicFontPreferences implements PreferenceStore {
  public readonly storageKey = "arabic_font_pref";
  public readonly savesDefaults = false;

  private _font: ArabicFont = ARABIC_FONT_INSTANCES.Amiri;

  public constructor() {
    makeAutoObservable(this, { storageKey: false, savesDefaults: false });
  }

  public restore(saved: unknown): boolean {
    const font = findFont((saved as { font?: unknown } | null | undefined)?.font);
    if (!font) return false;
    this._font = font;
    return true;
  }

  public snapshot() {
    return { font: this._font.name };
  }

  get font(): ArabicFont {
    return this._font;
  }

  set font(value: ArabicFont) {
    this._font = value;
  }
}
