import { StatisticsMessages } from "@/locale/SupportedLocales/Statistics/types";

export const deStatistics: StatisticsMessages = {
  Breadcrumb: "Statistik",
  Eyebrow: "Die Bibliothek in Zahlen",
  Title: "Statistik",
  Description:
    "Was die Scriptium-Bibliothek enthält, wie ihre Texte aufgebaut sind und was am häufigsten gelesen wird.",
  UpdatedAt: "Stand: {date}",
  Unavailable: {
    Title: "Derzeit nicht verfügbar",
    Description: "Dieser Bereich konnte nicht geladen werden. Bitte versuchen Sie es später erneut.",
  },
  Overview: {
    Title: "Auf einen Blick",
    Description: "Gesamtzahlen über alle Bestände der Bibliothek.",
    Quran: "Koran",
    Hadith: "Hadith",
    QuranTotals: {
      Chapters: "Suren",
      Verses: "Verse",
      Words: "Wörter",
      Roots: "Wurzeln",
      Translations: "Übersetzungen",
      TranslationLanguages: "Übersetzungssprachen",
      Authors: "Übersetzer",
      VerseTranslations: "Übersetzte Verse",
      Transliterations: "Transliterationen",
    },
    HadithTotals: {
      Books: "Bücher",
      Categories: "Gattungen",
      Hadiths: "Überlieferungen",
      Chains: "Überlieferungsketten",
      Narrators: "Überlieferer",
      Scholars: "Kritiker",
      Statements: "Urteile der Kritiker",
      Topics: "Themen",
      MeaningGroups: "Hadith-Gruppen",
      QuranQuotes: "Koranzitate",
    },
  },
  Quran: {
    Title: "Koran",
    Description: "Der Aufbau des Textes, Sure für Sure.",
    ChapterChart: {
      Title: "Länge der einzelnen Suren",
      Description:
        "Jeder Balken steht für eine Sure in der Reihenfolge des Mushaf. Für Details mit der Maus über einen Balken fahren oder ihn antippen.",
      Words: "Wörter",
      Verses: "Verse",
      WordCount: "{count} Wörter",
      VerseCount: "{count} Verse",
      Chapter: "Sure",
    },
    TopRoots: {
      Title: "Häufigste Wurzeln",
      Description: "Wurzeln nach der Zahl der von ihnen abgeleiteten Wörter.",
      Count: "{count} Wörter",
    },
    Extremes: {
      Title: "Die längsten und die kürzesten",
      Description: "Gemessen in Wörtern.",
      LongestChapters: "Längste Suren",
      ShortestChapters: "Kürzeste Suren",
      LongestVerses: "Längste Verse",
      ShortestVerses: "Kürzeste Verse",
      Count: "{count} Wörter",
    },
    Translations: {
      Title: "Übersetzungen nach Sprache",
      Count: "{count} Übersetzungen",
    },
  },
  Hadith: {
    Title: "Hadith",
    Description: "Das arabische Hadith-Korpus: seine Bücher, Bewertungen und Überlieferer.",
    Grades: {
      Title: "Bewertungen",
      Description: "Wie die Überlieferungen des Korpus bewertet sind.",
    },
    Books: {
      Title: "Die umfangreichsten Bücher",
      Description: "Bücher nach Zahl der Überlieferungen.",
      Count: "{count} Überlieferungen",
    },
    Categories: {
      Title: "Gattungen",
      Description: "Überlieferungen je Buchgattung.",
      Books: "Bücher: {count}",
    },
    Narrators: {
      Title: "Am häufigsten genannte Überlieferer",
      Description: "Überlieferer danach, wie oft ihr Name in den Texten vorkommt.",
      Count: "{count} Nennungen",
    },
    QuotedVerses: {
      Title: "Am häufigsten zitierte Verse",
      Description: "Verse, die in den Überlieferungen am häufigsten zitiert werden.",
      Count: "{count} Zitate",
    },
    QuotingHadiths: {
      Title: "Überlieferungen mit den meisten Koranzitaten",
      Description: "Überlieferungen, die den Koran am häufigsten zitieren.",
      Number: "Nr. {number}",
      Count: "{count} Zitate",
    },
  },
  Usage: {
    Title: "Leseaktivität",
    Description:
      "Wie oft Seiten der Bibliothek ausgeliefert wurden, gemessen an den erfassten Abrufen.",
    TotalFetches: "Erfasste Abrufe",
    TrackedPages: "Erfasste Seiten",
    WindowTotal: "Letzte 30 Tage",
    DailyAverage: "Tagesdurchschnitt",
    Daily: {
      Title: "Letzte 30 Tage",
      Description: "Erfasste Abrufe pro Tag (UTC).",
      Tooltip: "{date}: {count}",
    },
    MostReadVerses: {
      Title: "Meistgelesene Verse",
      Count: "{count}-mal gelesen",
    },
    MostReadChapters: {
      Title: "Meistgelesene Suren",
      Count: "{count}-mal gelesen",
    },
    Empty: "Noch nichts erfasst.",
  },
};
