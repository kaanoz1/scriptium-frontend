import { makeAutoObservable } from "mobx";
import { PreferenceStore } from "@/configuration/UserPreferences/PreferenceStore";

export const SEARCH_SCOPES = ["quran", "roots", "hadith", "jarhTadil"] as const;
export type SearchScope = (typeof SEARCH_SCOPES)[number];

export const SEARCH_METHODOLOGIES = ["text", "semantic"] as const;
export type SearchMethodology = (typeof SEARCH_METHODOLOGIES)[number];

type Snapshot = {
  scopes: SearchScope[];
  methodology: SearchMethodology;
  emphasize: boolean;
};

const DEFAULT_SCOPES: readonly SearchScope[] = ["quran"];

export class SearchPreferences implements PreferenceStore {
  public readonly storageKey = "search_pref";

  private _scopes: readonly SearchScope[] = DEFAULT_SCOPES;
  private _methodology: SearchMethodology = "text";
  private _emphasize = true;

  public constructor() {
    makeAutoObservable(this, { storageKey: false });
  }

  public restore(saved: unknown): void {
    const { scopes, methodology, emphasize } = (saved ?? {}) as Partial<Snapshot>;
    if (Array.isArray(scopes)) {
      const known = SEARCH_SCOPES.filter((scope) => scopes.includes(scope));
      if (known.length > 0) this._scopes = known;
    }
    if (methodology && SEARCH_METHODOLOGIES.includes(methodology))
      this._methodology = methodology;
    if (typeof emphasize === "boolean") this._emphasize = emphasize;
  }

  public snapshot(): Snapshot {
    return {
      scopes: [...this._scopes],
      methodology: this._methodology,
      emphasize: this._emphasize,
    };
  }

  get scopes(): readonly SearchScope[] {
    return this._scopes;
  }

  public includes(scope: SearchScope): boolean {
    return this._scopes.includes(scope);
  }

  public toggleScope(scope: SearchScope): void {
    const next = SEARCH_SCOPES.filter(
      (candidate) => this.includes(candidate) !== (candidate === scope),
    );
    if (next.length > 0) this._scopes = next;
  }

  get methodology(): SearchMethodology {
    return this._methodology;
  }

  set methodology(value: SearchMethodology) {
    this._methodology = value;
  }

  get emphasize(): boolean {
    return this._emphasize;
  }

  set emphasize(value: boolean) {
    this._emphasize = value;
  }
}
