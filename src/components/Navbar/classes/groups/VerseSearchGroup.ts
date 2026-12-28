import { TPaged } from "@/dto/Islam/Hadith/ArabicOnly";
import { TVerseMatch } from "@/dto/Islam/Quran/Verse/Match";
import { TVerseTranslationWithVerse } from "@/dto/Islam/Quran/VerseTranslation/WithVerse";
import {
  SEARCH_PAGE_SIZE,
  SearchGroup,
  SearchRequest,
} from "@/components/Navbar/classes/groups/SearchGroup";
import { paginate } from "@/components/Navbar/classes/groups/paginate";
import { BackendApi } from "@/tool/Fetchers/BackendApi";
import { TSerializedResponse } from "@/util/types/SerializedResponse";

const groupByVerse = (found: TVerseTranslationWithVerse[]): TVerseMatch[] => {
  const matches = new Map<string, TVerseMatch>();
  for (const { verse, translation, text } of found) {
    const key = `${verse.chapter.sequence}:${verse.sequence}`;
    const match: TVerseMatch = matches.get(key) ?? {
      chapter: verse.chapter,
      sequence: verse.sequence,
      text: verse.simple,
      highlights: [],
      translations: [],
    };
    matches.set(key, match);
    if (match.translations.some((t) => t.language === translation.language.code)) continue;
    match.translations.push({
      name: translation.name,
      authors: translation.authors.map((author) => author.name),
      language: translation.language.code,
      text,
      highlights: [],
    });
  }
  return [...matches.values()];
};

export class VerseSearchGroup extends SearchGroup<TVerseMatch> {
  public readonly key = "Verses";
  public readonly scope = "quran";

  protected async fetchPage(
    request: SearchRequest,
    page: number,
  ): Promise<TSerializedResponse<TPaged<TVerseMatch>>> {
    const controller = BackendApi.SearchController;
    if (request.methodology === "text")
      return controller.verseSearch(request.query, request.locale, page, SEARCH_PAGE_SIZE);

    const response = await controller.contextSearch(request.query);
    return paginate(response, groupByVerse(response.data?.verses ?? []), page);
  }
}
