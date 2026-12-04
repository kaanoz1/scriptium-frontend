export class DataSource {
  public constructor(
    public readonly name: string,
    public readonly url: string | null = null,
  ) {}

  public get hasLink(): boolean {
    return this.url !== null;
  }
}

export enum DatasetKey {
  ChapterMeanings = "ChapterMeanings",
  QuranText = "QuranText",
  QuranWordsAndRoots = "QuranWordsAndRoots",
  QuranTranslations = "QuranTranslations",
  QuranTransliteration = "QuranTransliteration",
  HadithCorpus = "HadithCorpus",
  JarhTadil = "JarhTadil",
}

export enum DatasetGroupKey {
  Quran = "Quran",
  Hadith = "Hadith",
}

export class DatasetAssignment {
  public constructor(
    public readonly key: DatasetKey,
    public readonly sources: ReadonlyArray<DataSource>,
  ) {}
}

export class DatasetGroup {
  public constructor(
    public readonly key: DatasetGroupKey,
    public readonly assignments: ReadonlyArray<DatasetAssignment>,
  ) {}
}

const TANZIL_TEXT = new DataSource("Tanzil.net", "https://tanzil.net/download/");
const TANZIL_TRANSLATIONS = new DataSource("Tanzil.net", "https://tanzil.net/trans/");
const ACIK_KURAN = new DataSource("AçıkKuran", "https://acikkuran.com");
const HADITH_DB = new DataSource("hadithdb (2017)");
const SCRIPTIUM = new DataSource("Scriptium");

export class DataSourceCatalog {
  public static readonly groups: ReadonlyArray<DatasetGroup> = [
    new DatasetGroup(DatasetGroupKey.Quran, [
      new DatasetAssignment(DatasetKey.QuranText, [TANZIL_TEXT]),
      new DatasetAssignment(DatasetKey.QuranTranslations, [TANZIL_TRANSLATIONS]),
      new DatasetAssignment(DatasetKey.QuranTransliteration, [TANZIL_TRANSLATIONS]),
      new DatasetAssignment(DatasetKey.QuranWordsAndRoots, [ACIK_KURAN]),
      new DatasetAssignment(DatasetKey.ChapterMeanings, [SCRIPTIUM]),
    ]),
    new DatasetGroup(DatasetGroupKey.Hadith, [
      new DatasetAssignment(DatasetKey.HadithCorpus, [HADITH_DB]),
      new DatasetAssignment(DatasetKey.JarhTadil, [HADITH_DB]),
    ]),
  ];
}
