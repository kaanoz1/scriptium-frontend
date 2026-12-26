import { makeAutoObservable } from "mobx";
import { TranslationPlain } from "@/classes/Islam/Quran/Translation/Plain";
import { VerseTranslationComplete } from "@/classes/Islam/Quran/VerseTranslation/Complete";
import { TranslationComplete } from "@/classes/Islam/Quran/Translation/Complete";
import { PreferenceStore } from "@/configuration/UserPreferences/PreferenceStore";
import { TTranslationComplete } from "@/dto/Islam/Quran/Translation/Complete";
import { BackendApi } from "@/tool/Fetchers/BackendApi";

type HasTranslationId = TranslationPlain | VerseTranslationComplete;

const DEFAULT_TRANSLATION_ID = 1;

export class QuranTranslationPreferences implements PreferenceStore {
  public readonly storageKey = "quran_translation_prefs";

  private _allTranslations: Array<TranslationComplete> = [];
  private _preferredTranslations: Array<TranslationComplete> = [];
  private _savedIds: number[] | null = null;
  private _isDefault = true;

  public constructor(private readonly locale: string) {
    makeAutoObservable(this, { storageKey: false });
  }

  public get isLoaded(): boolean {
    return this._allTranslations.length > 0;
  }

  public load(translations: Array<TTranslationComplete>) {
    if (translations.length === 0) return;
    this._allTranslations = translations.map(TranslationComplete.fromJson);
    this.applySavedIds();
  }

  public async loadFromApi() {
    const response = await BackendApi.TranslationController.list();
    if (!response.ok || !Array.isArray(response.data)) {
      console.error(
        `Could not load the translation list (status ${response.status}).`,
      );
      return;
    }
    this.load(response.data);
  }

  public restore(saved: unknown) {
    if (!Array.isArray(saved)) return;
    this._savedIds = [
      ...new Set(saved.filter((id): id is number => typeof id === "number")),
    ];
    if (this.isLoaded) this.applySavedIds();
  }

  public snapshot(): number[] | null {
    if (!this.isLoaded) return this._savedIds?.slice() ?? null;
    return this._isDefault ? null : this._preferredTranslations.map((t) => t.id);
  }

  private applySavedIds() {
    const byId = new Map(this._allTranslations.map((t) => [t.id, t]));
    const restored = (this._savedIds ?? [])
      .map((id) => byId.get(id))
      .filter((t): t is TranslationComplete => t !== undefined);

    const fallback =
      this._allTranslations.find((t) => t.language.code === this.locale) ??
      this._allTranslations.find((t) => t.id === DEFAULT_TRANSLATION_ID);

    this._isDefault = restored.length === 0;
    this._preferredTranslations =
      restored.length > 0 ? restored : fallback ? [fallback] : [];
  }

  public get preferredTranslations(): Array<TranslationComplete> {
    return this._preferredTranslations;
  }

  public set preferredTranslations(value: Array<TranslationComplete>) {
    this._preferredTranslations = value;
    this._isDefault = false;
  }

  public addPreferredTranslation(translation: TranslationComplete): void {
    if (!this.isPreferred(translation))
      this.preferredTranslations = [...this._preferredTranslations, translation];
  }

  public get allTranslations(): Array<TranslationComplete> {
    return this._allTranslations;
  }

  public isPreferred(translation: TranslationComplete): boolean {
    return this.preferredTranslations.some((t) => t.id === translation.id);
  }

  private getTranslationId(item: HasTranslationId): number {
    return item instanceof TranslationPlain ? item.id : item.translation.id;
  }

  public filter<T extends HasTranslationId>(data: T[]): T[] {
    const preferredIds = new Set(this._preferredTranslations.map((t) => t.id));
    return data.filter((item) => preferredIds.has(this.getTranslationId(item)));
  }

  public get canRemove(): boolean {
    return this._preferredTranslations.length > 1;
  }

  public removePreferred(translation: TranslationComplete): void {
    if (!this.canRemove) return;
    this.preferredTranslations = this._preferredTranslations.filter(
      (t) => t.id !== translation.id,
    );
  }

  public reorder(ids: number[]): void {
    const byId = new Map(this._preferredTranslations.map((t) => [t.id, t]));
    const reordered = ids
      .map((id) => byId.get(id))
      .filter((t): t is TranslationComplete => t !== undefined);
    const rest = this._preferredTranslations.filter((t) => !ids.includes(t.id));
    this.preferredTranslations = [...reordered, ...rest];
  }

  public move(translation: TranslationComplete, offset: number): void {
    const from = this._preferredTranslations.findIndex((t) => t.id === translation.id);
    if (from === -1) return;
    const to = Math.min(Math.max(from + offset, 0), this._preferredTranslations.length - 1);
    if (to === from) return;
    const next = [...this._preferredTranslations];
    next.splice(to, 0, ...next.splice(from, 1));
    this.preferredTranslations = next;
  }

  public order<T extends HasTranslationId>(data: T[]): T[] {
    let items = data;
    if (data.length !== this._preferredTranslations.length) {
      items = this.filter(data);
    }

    const orderMap = new Map(
      this._preferredTranslations.map((t, i) => [t.id, i]),
    );

    return [...items].sort((a, b) => {
      const rankA = orderMap.get(this.getTranslationId(a)) ?? 0;
      const rankB = orderMap.get(this.getTranslationId(b)) ?? 0;
      return rankA - rankB;
    });
  }
}
