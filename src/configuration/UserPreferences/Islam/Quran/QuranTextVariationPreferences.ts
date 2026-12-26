import { makeAutoObservable } from "mobx";
import { PreferenceStore } from "@/configuration/UserPreferences/PreferenceStore";

export enum QuranTextVariations {
  Simple = "simple",
  SimpleMinimal = "simpleMinimal",
  simplePlain = "simplePlain",
  simpleClean = "simpleClean",
  uthmani = "uthmani",
  uthmaniMinimal = "uthmaniMinimal",
}

const KNOWN_VARIATIONS: ReadonlySet<unknown> = new Set(
  Object.values(QuranTextVariations),
);

export class QuranTextVariationPreferences implements PreferenceStore {
  public readonly storageKey = "quran_variation_prefs";
  public readonly savesDefaults = false;

  private _preferredVariations: Array<QuranTextVariations> = [
    QuranTextVariations.Simple,
  ];

  public constructor() {
    makeAutoObservable(this, { storageKey: false, savesDefaults: false });
  }

  public restore(saved: unknown) {
    if (!Array.isArray(saved)) return;
    const known = saved.filter((v): v is QuranTextVariations =>
      KNOWN_VARIATIONS.has(v),
    );
    if (known.length > 0) this._preferredVariations = known;
  }

  public snapshot() {
    return this._preferredVariations.slice();
  }

  public addPreference(variation: QuranTextVariations) {
    if (this._preferredVariations.includes(variation)) return;
    this._preferredVariations.push(variation);
  }

  public isSelected(variation: QuranTextVariations): boolean {
    return this._preferredVariations.includes(variation);
  }

  public removePreference(variation: QuranTextVariations) {
    if (this._preferredVariations.length === 1) return;

    this._preferredVariations.splice(
      this._preferredVariations.indexOf(variation),
      1,
    );
  }

  public get preferredVariations(): ReadonlyArray<QuranTextVariations> {
    return Object.freeze([...this._preferredVariations]);
  }
}
