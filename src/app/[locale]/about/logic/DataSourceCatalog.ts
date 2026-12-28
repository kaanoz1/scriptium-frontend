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
  QuranEmblem = "QuranEmblem",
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
const QURAN_SO = new DataSource("Quran.so", "https://quran.so");
const HADITH_KG = new DataSource(
  "Hadith KG (Emad Jumaah)",
  "https://huggingface.co/datasets/emadjumaah/hadith-kg",
);
const COMMONS_EMBLEM = new DataSource(
  "حبيشان (Wikimedia Commons)",
  "https://commons.wikimedia.org/wiki/File:HolyQuran-icon-green.svg",
);
const CC_BY_4 = new DataSource("CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/");
const CC_BY_SA_4 = new DataSource("CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/");
const SCRIPTIUM = new DataSource("Scriptium");

export class DataSourceCatalog {
  public static readonly groups: ReadonlyArray<DatasetGroup> = [
    new DatasetGroup(DatasetGroupKey.Quran, [
      new DatasetAssignment(DatasetKey.QuranText, [TANZIL_TEXT]),
      new DatasetAssignment(DatasetKey.QuranTranslations, [TANZIL_TRANSLATIONS]),
      new DatasetAssignment(DatasetKey.QuranTransliteration, [TANZIL_TRANSLATIONS]),
      new DatasetAssignment(DatasetKey.QuranWordsAndRoots, [ACIK_KURAN]),
      new DatasetAssignment(DatasetKey.ChapterMeanings, [ACIK_KURAN, QURAN_SO, SCRIPTIUM]),
      new DatasetAssignment(DatasetKey.QuranEmblem, [COMMONS_EMBLEM, CC_BY_SA_4]),
    ]),
    new DatasetGroup(DatasetGroupKey.Hadith, [
      new DatasetAssignment(DatasetKey.HadithCorpus, [HADITH_KG, CC_BY_4]),
      new DatasetAssignment(DatasetKey.JarhTadil, [HADITH_KG, CC_BY_4]),
    ]),
  ];

  public static groupOf(datasetKey: string): DatasetGroup | undefined {
    return this.groups.find((group) => group.assignments.some(({ key }) => key === datasetKey));
  }
}
