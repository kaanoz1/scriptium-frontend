import { TScholarPlain } from "@/dto/Islam/JarhTadil/ArabicOnly";
import { SearchGroup, SearchRequest } from "@/components/Navbar/classes/groups/SearchGroup";
import { OnceLoaded } from "@/components/Navbar/classes/groups/OnceLoaded";
import { paginate } from "@/components/Navbar/classes/groups/paginate";
import { BackendApi } from "@/tool/Fetchers/BackendApi";
import { normalizeSearch } from "@/util/normalizeSearch";

export class CriticSearchGroup extends SearchGroup<TScholarPlain> {
  public readonly key = "Critics";
  public readonly scope = "jarhTadil";
  protected readonly isArabicOnly = true;

  private readonly scholars = new OnceLoaded(() =>
    BackendApi.JarhTadilArabicOnlyController.scholars(),
  );

  protected async fetchPage({ query }: SearchRequest, page: number) {
    const response = await this.scholars.get();
    const normalized = normalizeSearch(query);
    const found = (response.data?.scholars ?? [])
      .filter((scholar) =>
        [scholar.knownAs, scholar.name].some((name) => normalizeSearch(name).includes(normalized)),
      )
      .sort((a, b) => b.statementCount - a.statementCount);
    return paginate(response, normalized ? found : [], page);
  }
}
