import { makeAutoObservable, observable } from "mobx";
import { SearchScope } from "@/configuration/UserPreferences/Search/SearchPreferences";
import { QuickNavigationResult } from "@/components/Navbar/classes/QuickNavigationResult";
import { ErrorResult } from "@/components/Navbar/classes/ErrorResult";
import { SearchRequest } from "@/components/Navbar/classes/groups/SearchGroup";
import { VerseSearchGroup } from "@/components/Navbar/classes/groups/VerseSearchGroup";
import { RootSearchGroup } from "@/components/Navbar/classes/groups/RootSearchGroup";
import { HadithSearchGroup } from "@/components/Navbar/classes/groups/HadithSearchGroup";
import { NarratorSearchGroup } from "@/components/Navbar/classes/groups/NarratorSearchGroup";
import { CriticSearchGroup } from "@/components/Navbar/classes/groups/CriticSearchGroup";

export type AnySearchGroup =
  | VerseSearchGroup
  | RootSearchGroup
  | HadithSearchGroup
  | NarratorSearchGroup
  | CriticSearchGroup;

const MIN_QUERY_LENGTH = 2;
const HAS_DIGIT = /\p{Nd}/u;

export class SearchBarState {
  private _query = "";
  private _isPending = false;
  private _navigation: QuickNavigationResult | ErrorResult | null = null;
  private _chapters: QuickNavigationResult[] = [];
  private _groups: AnySearchGroup[] = [];

  private readonly allGroups: readonly AnySearchGroup[] = [
    new VerseSearchGroup(),
    new RootSearchGroup(),
    new HadithSearchGroup(),
    new NarratorSearchGroup(),
    new CriticSearchGroup(),
  ];

  private static _instance: SearchBarState | null = null;

  public static getInstance(): SearchBarState {
    if (this._instance === null) this._instance = new SearchBarState();

    return this._instance;
  }

  private constructor() {
    makeAutoObservable<SearchBarState, "allGroups" | "_groups">(this, {
      allGroups: false,
      _groups: observable.ref,
    });
  }

  get query(): string {
    return this._query;
  }

  set query(value: string) {
    this._query = value;
    this._isPending = !!value.trim();
    this._navigation = null;
    this._chapters = [];
    this._groups = [];
    for (const group of this.allGroups) group.reset();
  }

  get isPending(): boolean {
    return this._isPending;
  }

  get navigation() {
    return this._navigation;
  }

  get chapters(): QuickNavigationResult[] {
    return this._chapters;
  }

  get groups(): AnySearchGroup[] {
    return this._groups;
  }

  public search(options: Omit<SearchRequest, "query">, scopes: readonly SearchScope[]): void {
    const query = this._query.trim();

    this._isPending = false;
    if (scopes.includes("quran")) this.navigate(query);

    const isSearchable = query.length >= MIN_QUERY_LENGTH || HAS_DIGIT.test(query);
    this._groups =
      isSearchable && !this._navigation
        ? this.allGroups.filter((group) => scopes.includes(group.scope))
        : [];

    const isPreview = this._groups.length > 1;
    for (const group of this._groups) void group.search({ ...options, query }, isPreview);
  }

  private navigate(query: string): void {
    const target = QuickNavigationResult.produce(query);
    const isChapter = target instanceof QuickNavigationResult && target.verse === null;

    this._navigation = isChapter ? null : target;
    if (isChapter) this._chapters = [target];
    else this._chapters = target ? [] : QuickNavigationResult.forChapterName(query);
  }
}
