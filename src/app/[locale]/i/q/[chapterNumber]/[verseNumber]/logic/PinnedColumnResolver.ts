export enum VerseReadingColumn {
  VerseText = "verseText",
  Translation = "translation",
}

export type VerseColumnHeights = Readonly<Record<VerseReadingColumn, number>>;

export class PinnedColumnResolver {
  public static readonly DEFAULT_MINIMUM_RATIO = 1.35;

  public constructor(
    private readonly minimumRatio: number = PinnedColumnResolver.DEFAULT_MINIMUM_RATIO,
  ) {}

  public resolve(heights: VerseColumnHeights): VerseReadingColumn | null {
    const verseText = heights[VerseReadingColumn.VerseText];
    const translation = heights[VerseReadingColumn.Translation];

    if (verseText <= 0 || translation <= 0) return null;

    if (this.isMuchTaller(translation, verseText))
      return VerseReadingColumn.VerseText;

    if (this.isMuchTaller(verseText, translation))
      return VerseReadingColumn.Translation;

    return null;
  }

  private isMuchTaller(candidate: number, reference: number): boolean {
    return candidate >= reference * this.minimumRatio;
  }
}
