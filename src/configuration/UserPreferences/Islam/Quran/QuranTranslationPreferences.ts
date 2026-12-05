"use client";

import { TranslationPlain } from "@/classes/Islam/Quran/Translation/Plain";
import { VerseTranslationComplete } from "@/classes/Islam/Quran/VerseTranslation/Complete";
import { TranslationComplete } from "@/classes/Islam/Quran/Translation/Complete";
import { autorun, makeAutoObservable } from "mobx";
import { BackendApi } from "@/tool/Fetchers/BackendApi";

type HasTranslationId = TranslationPlain | VerseTranslationComplete;

const STORAGE_KEY = "quran_translation_prefs";

/**
 * The translations shown with Qur'an verses, in the user's order (persisted in localStorage as ids).
 * The saved ids can only be resolved once the translation list has loaded, so they wait until then.
 */
export class QuranTranslationPreferences {
  private static _instance: QuranTranslationPreferences | null = null;
  private readonly defaultTranslationId = 1;

  private _allTranslations: Array<TranslationComplete> = [];
  private _preferredTranslations: Array<TranslationComplete> = [];
  /** Ids read from storage, applied when the translation list arrives. */
  private _savedIds: number[] | null = null;
  private _hydrated = false;
  private _locale: string | null = null;
  private _isPersisting = false;

  private constructor() {
    makeAutoObservable(this);
  }

  public async initializeAsync() {
    const response = await BackendApi.TranslationController.list();
    // On failure keep what was saved: storing an empty choice now would erase it.
    if (!response.ok || !Array.isArray(response.data)) {
      console.error(`Could not load the translation list (status ${response.status}).`);
      return;
    }
    this.setTranslations(response.data.map(TranslationComplete.fromJson));
  }

  public length() {
    return this._preferredTranslations.length;
  }

  public hydrate(locale?: string) {
    if (this._hydrated || typeof window === "undefined") return;
    this._hydrated = true;
    this._locale = locale ?? null;
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
      if (Array.isArray(saved))
        this._savedIds = saved.filter((id): id is number => typeof id === "number");
    } catch (e) {
      console.error("Failed to hydrate QuranTranslationPreferences:", e);
    }
    // The list may have loaded first.
    if (this._allTranslations.length > 0) this.applyPreferences();
  }

  private setTranslations(translations: Array<TranslationComplete>) {
    this._allTranslations = translations;
    this.applyPreferences();
  }

  /** The saved translations in their saved order, or the default when none of them exists any more. */
  private applyPreferences() {
    const byId = new Map(this._allTranslations.map((t) => [t.id, t]));
    const restored = (this._savedIds ?? [])
      .map((id) => byId.get(id))
      .filter((t): t is TranslationComplete => t !== undefined);

    const fallback =
      this._allTranslations.find((t) => t.language.code === this._locale) ??
      this._allTranslations.find((t) => t.id === this.defaultTranslationId);

    this._preferredTranslations =
      restored.length > 0 ? restored : fallback ? [fallback] : [];

    this.startPersisting();
  }

  /** Saves every later change. Started only after the saved choice is applied, so it never overwrites it. */
  private startPersisting() {
    if (this._isPersisting || !this._hydrated) return;
    this._isPersisting = true;
    autorun(() => {
      const ids = this._preferredTranslations.map((t) => t.id);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
      } catch {
        // Storage unavailable (private mode): the choice lasts for this visit.
      }
    });
  }

  public static getInstance(): QuranTranslationPreferences {
    if (this._instance === null)
      this._instance = new QuranTranslationPreferences();

    return this._instance;
  }

  public get preferredTranslations(): Array<TranslationComplete> {
    return this._preferredTranslations;
  }

  public set preferredTranslations(value: Array<TranslationComplete>) {
    this._preferredTranslations = value;
  }

  public addPreferredTranslation(translation: TranslationComplete): void {
    if (!this.preferredTranslations.some((t) => t.id === translation.id))
      this.preferredTranslations.push(translation);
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
    this._preferredTranslations = this._preferredTranslations.filter(
      (t) => t.id !== translation.id,
    );
  }

  public reorder(ids: number[]): void {
    const byId = new Map(this._preferredTranslations.map((t) => [t.id, t]));
    const reordered = ids
      .map((id) => byId.get(id))
      .filter((t): t is TranslationComplete => t !== undefined);
    const rest = this._preferredTranslations.filter((t) => !ids.includes(t.id));
    this._preferredTranslations = [...reordered, ...rest];
  }

  public move(translation: TranslationComplete, offset: number): void {
    const from = this._preferredTranslations.findIndex((t) => t.id === translation.id);
    if (from === -1) return;
    const to = Math.min(Math.max(from + offset, 0), this._preferredTranslations.length - 1);
    if (to === from) return;
    const next = [...this._preferredTranslations];
    next.splice(to, 0, ...next.splice(from, 1));
    this._preferredTranslations = next;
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

  public initializeTranslations(
    translations: Array<TranslationComplete>,
  ): void {
    this.setTranslations(translations);
  }
}
