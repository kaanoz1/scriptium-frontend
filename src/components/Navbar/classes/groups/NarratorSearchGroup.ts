import { TNarratorPlain } from "@/dto/Islam/Hadith/ArabicOnly";
import {
  SEARCH_PAGE_SIZE,
  SearchGroup,
  SearchRequest,
} from "@/components/Navbar/classes/groups/SearchGroup";
import { BackendApi } from "@/tool/Fetchers/BackendApi";

export class NarratorSearchGroup extends SearchGroup<TNarratorPlain> {
  public readonly key = "Narrators";
  public readonly scope = "jarhTadil";
  protected readonly isArabicOnly = true;

  protected fetchPage({ query }: SearchRequest, page: number) {
    return BackendApi.JarhTadilArabicOnlyController.narrators({
      query,
      page,
      pageSize: SEARCH_PAGE_SIZE,
    });
  }
}
