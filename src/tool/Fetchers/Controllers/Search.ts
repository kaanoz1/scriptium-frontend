import { apiGet } from "@/tool/Fetchers/Controllers/apiGet";
import { TPaged } from "@/dto/Islam/Hadith/ArabicOnly";
import { TVerseMatch } from "@/dto/Islam/Quran/Verse/Match";
import { TSearchResultPlain } from "@/dto/Shared/SearchResult/Plain";

const BASE = "/api/islam/quranic";

export class SearchController {
  private static _instance: SearchController | null = null;

  private constructor() {}

  public static getInstance(): SearchController {
    if (!SearchController._instance) SearchController._instance = new SearchController();
    return SearchController._instance;
  }

  public contextSearch(query: string) {
    return apiGet<TSearchResultPlain>(
      BASE,
      "/context-search",
      { query },
      "SearchController.contextSearch",
    );
  }

  public verseSearch(query: string, locale: string, page: number, pageSize: number) {
    return apiGet<TPaged<TVerseMatch>>(
      BASE,
      "/verse-search",
      { query, locale, page, pageSize },
      "SearchController.verseSearch",
    );
  }
}
