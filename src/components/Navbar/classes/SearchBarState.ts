import { makeAutoObservable, runInAction } from "mobx";
import { QuickNavigationResult } from "@/components/Navbar/classes/QuickNavigationResult";
import { ErrorResult } from "@/components/Navbar/classes/ErrorResult";
import { VerseTranslationWithVerse } from "@/classes/Islam/Quran/VerseTranslation/WithVerse";
import { RootPlain } from "@/classes/Islam/Quran/Root/Plain";
import { SearchAlgorithm } from "@/components/Navbar/classes/SearchAlgorithm";
import {
  TranslationSearchAlgorithm,
  TranslationSearchMethodology,
} from "@/components/Navbar/classes/TranslationSearchAlgorithm";
import { BackendApi } from "@/tool/Fetchers/BackendApi";
import { ResponseCodes } from "@/util/types/ResponseCodes";

export class SearchBarState {
  private _query: string = "";
  private _result: Result | null = null;
  private _chapters: QuickNavigationResult[] = [];
  private _latestSearch: number = 0;
  private _isLoading: boolean = false;
  private _searchAlgorithm: SearchAlgorithm =
    TranslationSearchAlgorithm.getInstance();

  private static _instance: SearchBarState | null = null;

  public static getInstance(): SearchBarState {
    if (this._instance === null) this._instance = new SearchBarState();

    return this._instance;
  }

  private constructor() {
    makeAutoObservable(this);
  }

  get algorithm() {
    return this._searchAlgorithm;
  }

  set algorithm(value: SearchAlgorithm) {
    this._searchAlgorithm = value;
  }

  get query(): string {
    return this._query;
  }

  set query(value: string) {
    this._latestSearch++;
    this._result = null;
    this._chapters = [];
    this._query = value;
    this._isLoading = !!value.trim();
  }

  get chapters(): QuickNavigationResult[] {
    return this._chapters;
  }

  get result() {
    return this._result;
  }

  get isLoading() {
    return this._isLoading;
  }

  async search() {
    const search = ++this._latestSearch;
    const trimmed = this._query.trim();

    this._result = trimmed ? QuickNavigationResult.produce(trimmed) : null;
    this._chapters = this._result
      ? []
      : QuickNavigationResult.forChapterName(trimmed);
    this._isLoading = this._result === null && trimmed.length > 1;
    if (!this._isLoading) return;

    const result = await this.fetch(trimmed);

    runInAction(() => {
      if (search !== this._latestSearch) return;
      this._result = result;
      this._isLoading = false;
    });
  }

  private async fetch(query: string): Promise<ErrorResult | FetchedResult> {
    if (!(this._searchAlgorithm instanceof TranslationSearchAlgorithm))
      return new ErrorResult("Failure");

    const controller = BackendApi.SearchController;
    const response =
      this._searchAlgorithm.methodology ===
      TranslationSearchMethodology.ContextSearch
        ? await controller.contextSearch(query)
        : await controller.textSearch(query);

    if (response.status === ResponseCodes.BAD_REQUEST)
      return new ErrorResult("InvalidQuery");
    if (!response.ok || !Array.isArray(response.data?.verses))
      return new ErrorResult("Failure");
    return response.data.verses.map(VerseTranslationWithVerse.fromJson);
  }
}

type Result = QuickNavigationResult | ErrorResult | FetchedResult;

type FetchedResult = VerseTranslationWithVerse[] | RootPlain[];
