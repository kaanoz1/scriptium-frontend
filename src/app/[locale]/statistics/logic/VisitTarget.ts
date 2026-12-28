export class VisitTarget {
  private constructor(
    public readonly chapter: number,
    public readonly verse: number | null,
  ) {}

  public static ofChapter(chapter: number): VisitTarget {
    return new VisitTarget(chapter, null);
  }

  public static ofVerse(chapter: number, verse: number): VisitTarget {
    return new VisitTarget(chapter, verse);
  }

  public get path(): string {
    return this.verse === null ? `${this.chapter}` : `${this.chapter}/${this.verse}`;
  }

  public equals(other: VisitTarget): boolean {
    return this.chapter === other.chapter && this.verse === other.verse;
  }
}
