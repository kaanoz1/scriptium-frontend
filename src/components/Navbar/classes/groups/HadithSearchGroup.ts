import { THadithListItem } from "@/dto/Islam/Hadith/ArabicOnly";
import {
  SEARCH_PAGE_SIZE,
  SearchGroup,
  SearchRequest,
} from "@/components/Navbar/classes/groups/SearchGroup";
import { BackendApi } from "@/tool/Fetchers/BackendApi";

export class HadithSearchGroup extends SearchGroup<THadithListItem> {
  public readonly key = "Hadiths";
  public readonly scope = "hadith";
  protected readonly isArabicOnly = true;

  protected fetchPage({ query }: SearchRequest, page: number) {
    return BackendApi.HadithArabicOnlyController.search({ query, page, pageSize: SEARCH_PAGE_SIZE });
  }
}
