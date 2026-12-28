import { VerseCountIndicator } from "@/util/Islam/Quran/Chapter/VerseCountIndicator";
import { findChaptersByName } from "@/util/Islam/Quran/Chapter/chapterName";
import { ErrorResult } from "@/components/Navbar/classes/ErrorResult";

export class QuickNavigationResult {
  private static readonly REFERENCE = /^\?*(\d+)(?:[.:,;/"\s]+(\d+))?[.:,;/"\s]*$/;
  private static readonly NAMED_VERSE = /^(.*\D)[.:,;/"\s]+(\d+)$/;

  private constructor(
    public readonly chapter: number,
    public readonly verse: number | null,
  ) {}

  public get path(): string {
    return this.verse === null
      ? `i/q/${this.chapter}`
      : `i/q/${this.chapter}/${this.verse}`;
  }

  public static produce(query: string): QuickNavigationResult | ErrorResult | null {
    const trimmed = query.trim();

    const reference = this.REFERENCE.exec(trimmed);
    if (reference)
      return this.to(
        Number(reference[1]),
        reference[2] === undefined ? null : Number(reference[2]),
      );

    const named = this.NAMED_VERSE.exec(trimmed);
    const chapters = named ? findChaptersByName(named[1]) : [];
    return named && chapters.length === 1
      ? this.to(chapters[0], Number(named[2]))
      : null;
  }

  public static forChapterName(query: string): QuickNavigationResult[] {
    return findChaptersByName(query).map(
      (chapter) => new QuickNavigationResult(chapter, null),
    );
  }

  private static to(
    chapter: number,
    verse: number | null,
  ): QuickNavigationResult | ErrorResult | null {
    const verseCount = VerseCountIndicator[chapter - 1];
    if (!verseCount && verse === null) return null;
    if (!verseCount || (verse !== null && (verse < 1 || verse > verseCount)))
      return new ErrorResult("InvalidReference");
    return new QuickNavigationResult(chapter, verse);
  }
}
