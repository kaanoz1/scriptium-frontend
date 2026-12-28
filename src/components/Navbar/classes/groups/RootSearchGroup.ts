import { TRootWithWordCount } from "@/dto/Islam/Quran/Root/WithWordCount";
import {
  isArabicQuery,
  SearchGroup,
  SearchRequest,
} from "@/components/Navbar/classes/groups/SearchGroup";
import { OnceLoaded } from "@/components/Navbar/classes/groups/OnceLoaded";
import { paginate } from "@/components/Navbar/classes/groups/paginate";
import { BackendApi } from "@/tool/Fetchers/BackendApi";
import { normalizeSearch } from "@/util/normalizeSearch";

const ARABIC_ARTICLE = /^ال(?=.{3})/;
const VOWELS = /[aeiou]/g;

const EXACT = 2;
const PARTIAL = 1;
const NONE = 0;

const matchArabic = (root: string, query: string): number => {
  if (root === query || root === query.replace(ARABIC_ARTICLE, "")) return EXACT;
  return root.includes(query) ? PARTIAL : NONE;
};

const matchLatin = (root: string, query: string): number => {
  if (root === query || root === query.replace(VOWELS, "")) return EXACT;
  return root.includes(query) ? PARTIAL : NONE;
};

export class RootSearchGroup extends SearchGroup<TRootWithWordCount> {
  public readonly key = "Roots";
  public readonly scope = "roots";

  private readonly roots = new OnceLoaded(() => BackendApi.RootController.listAdvanced());

  protected async fetchPage({ query }: SearchRequest, page: number) {
    const response = await this.roots.get();
    return paginate(response, this.find(response.data ?? [], query), page);
  }

  private find(roots: TRootWithWordCount[], query: string): TRootWithWordCount[] {
    const normalized = normalizeSearch(query);
    if (!normalized) return [];

    const score = isArabicQuery(query)
      ? (root: TRootWithWordCount) => matchArabic(normalizeSearch(root.text), normalized)
      : (root: TRootWithWordCount) => matchLatin(root.latin.toLowerCase(), normalized);

    return roots
      .map((root) => ({ root, score: score(root) }))
      .filter((match) => match.score > NONE)
      .sort((a, b) => b.score - a.score || b.root.occurrences - a.root.occurrences)
      .map((match) => match.root);
  }
}
