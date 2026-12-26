import { makeAutoObservable } from "mobx";
import { PreferenceStore } from "@/configuration/UserPreferences/PreferenceStore";

export class HadithViewPreferences implements PreferenceStore {
  public static readonly MIN_FONT_SIZE = 16;
  public static readonly MAX_FONT_SIZE = 56;

  public readonly storageKey = "hadith_view_prefs";
  public readonly savesDefaults = false;

  private _fontSize = 26;
  private _showIsnad = true;
  private _showIsnadTree = true;
  private _highlightNarrators = true;
  private _highlightQuran = true;

  public constructor() {
    makeAutoObservable(this, { storageKey: false, savesDefaults: false });
  }

  public restore(saved: unknown) {
    if (typeof saved !== "object" || saved === null) return;
    const values = saved as Record<string, unknown>;
    if (typeof values.fontSize === "number") this.fontSize = values.fontSize;
    if (typeof values.showIsnad === "boolean") this._showIsnad = values.showIsnad;
    if (typeof values.showIsnadTree === "boolean")
      this._showIsnadTree = values.showIsnadTree;
    if (typeof values.highlightNarrators === "boolean")
      this._highlightNarrators = values.highlightNarrators;
    if (typeof values.highlightQuran === "boolean")
      this._highlightQuran = values.highlightQuran;
  }

  public snapshot() {
    return {
      fontSize: this._fontSize,
      showIsnad: this._showIsnad,
      showIsnadTree: this._showIsnadTree,
      highlightNarrators: this._highlightNarrators,
      highlightQuran: this._highlightQuran,
    };
  }

  get fontSize() {
    return this._fontSize;
  }
  set fontSize(value: number) {
    this._fontSize = Math.min(
      HadithViewPreferences.MAX_FONT_SIZE,
      Math.max(HadithViewPreferences.MIN_FONT_SIZE, Math.round(value)),
    );
  }

  get showIsnad() {
    return this._showIsnad;
  }
  set showIsnad(value: boolean) {
    this._showIsnad = value;
  }

  get showIsnadTree() {
    return this._showIsnadTree;
  }
  set showIsnadTree(value: boolean) {
    this._showIsnadTree = value;
  }

  get highlightNarrators() {
    return this._highlightNarrators;
  }
  set highlightNarrators(value: boolean) {
    this._highlightNarrators = value;
  }

  get highlightQuran() {
    return this._highlightQuran;
  }
  set highlightQuran(value: boolean) {
    this._highlightQuran = value;
  }
}
