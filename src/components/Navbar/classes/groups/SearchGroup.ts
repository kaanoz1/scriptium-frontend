import { action, computed, makeObservable, observable, runInAction } from "mobx";
import { TPaged } from "@/dto/Islam/Hadith/ArabicOnly";
import {
  SearchMethodology,
  SearchScope,
} from "@/configuration/UserPreferences/Search/SearchPreferences";
import { ResponseCodes } from "@/util/types/ResponseCodes";
import { TSerializedResponse } from "@/util/types/SerializedResponse";

export type SearchRequest = {
  query: string;
  locale: string;
  methodology: SearchMethodology;
};

export type SearchGroupKey = "Verses" | "Roots" | "Hadiths" | "Narrators" | "Critics";

export type SearchGroupStatus =
  | "loading"
  | "ready"
  | "needsArabic"
  | "invalid"
  | "unavailable"
  | "tooMany"
  | "failed";

export const SEARCH_PAGE_SIZE = 20;
const PREVIEW_SIZE = 5;

const FAILURES: Partial<Record<number, SearchGroupStatus>> = {
  [ResponseCodes.BAD_REQUEST]: "invalid",
  [ResponseCodes.SERVICE_UNAVAILABLE]: "unavailable",
  [ResponseCodes.TOO_MANY_REQUESTS]: "tooMany",
};

const ARABIC_LETTER = /[\u0621-\u064a]/;

export const isArabicQuery = (query: string): boolean => ARABIC_LETTER.test(query);

const isSameRequest = (a: SearchRequest | null, b: SearchRequest): boolean =>
  a?.query === b.query && a.locale === b.locale && a.methodology === b.methodology;

export abstract class SearchGroup<T> {
  public abstract readonly key: SearchGroupKey;
  public abstract readonly scope: SearchScope;
  protected readonly isArabicOnly: boolean = false;

  private _status: SearchGroupStatus = "loading";
  private _items: T[] = [];
  private _total = 0;
  private _isTotalLowerBound = false;
  private _visibleCount = SEARCH_PAGE_SIZE;
  private _isLoadingMore = false;
  private request: SearchRequest | null = null;

  public constructor() {
    makeObservable<
      SearchGroup<T>,
      | "_status"
      | "_items"
      | "_total"
      | "_isTotalLowerBound"
      | "_visibleCount"
      | "_isLoadingMore"
    >(this, {
      _status: observable,
      _items: observable.ref,
      _total: observable,
      _isTotalLowerBound: observable,
      _visibleCount: observable,
      _isLoadingMore: observable,
      items: computed,
      hasMore: computed,
      reset: action,
      search: action,
      showMore: action,
    });
  }

  protected abstract fetchPage(
    request: SearchRequest,
    page: number,
  ): Promise<TSerializedResponse<TPaged<T>>>;

  get status(): SearchGroupStatus {
    return this._status;
  }

  get items(): T[] {
    return this._items.slice(0, this._visibleCount);
  }

  get total(): number {
    return this._total;
  }

  get isTotalLowerBound(): boolean {
    return this._isTotalLowerBound;
  }

  get hasMore(): boolean {
    return this._visibleCount < this._total;
  }

  get isLoadingMore(): boolean {
    return this._isLoadingMore;
  }

  public reset(): void {
    this.request = null;
    this._status = "loading";
    this._items = [];
    this._total = 0;
    this._isTotalLowerBound = false;
    this._isLoadingMore = false;
  }

  public async search(request: SearchRequest, isPreview: boolean): Promise<void> {
    if (this._status === "ready" && isSameRequest(this.request, request)) {
      if (!isPreview) this._visibleCount = Math.max(this._visibleCount, SEARCH_PAGE_SIZE);
      return;
    }

    this.reset();
    this.request = request;
    this._visibleCount = isPreview ? PREVIEW_SIZE : SEARCH_PAGE_SIZE;

    if (this.isArabicOnly && !isArabicQuery(request.query)) {
      this._status = "needsArabic";
      return;
    }

    const response = await this.fetchPage(request, 1);
    runInAction(() => {
      if (request !== this.request) return;
      if (!response.ok || !response.data) {
        this._status = FAILURES[response.status] ?? "failed";
        return;
      }
      this._items = response.data.items;
      this._total = response.data.totalCount;
      this._isTotalLowerBound = response.data.totalIsLowerBound;
      this._status = "ready";
    });
  }

  public async showMore(): Promise<void> {
    const { request } = this;
    if (!request || this._isLoadingMore) return;

    const isPreview = this._visibleCount < SEARCH_PAGE_SIZE;
    const target = isPreview ? SEARCH_PAGE_SIZE : this._visibleCount + SEARCH_PAGE_SIZE;
    const isLoaded = this._items.length >= Math.min(target, this._total);
    if (isLoaded) {
      this._visibleCount = target;
      return;
    }

    this._isLoadingMore = true;
    const page = Math.floor(this._items.length / SEARCH_PAGE_SIZE) + 1;
    const response = await this.fetchPage(request, page);
    runInAction(() => {
      if (request !== this.request) return;
      this._isLoadingMore = false;
      if (!response.ok || !response.data) return;
      this._items = [...this._items, ...response.data.items];
      this._visibleCount = target;
    });
  }
}
