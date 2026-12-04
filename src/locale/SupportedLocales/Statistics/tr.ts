import { StatisticsMessages } from "@/locale/SupportedLocales/Statistics/types";

export const trStatistics: StatisticsMessages = {
  Breadcrumb: "İstatistikler",
  Eyebrow: "Rakamlarla kütüphane",
  Title: "İstatistikler",
  Description:
    "Scriptium kütüphanesinde neler bulunduğu, metinlerin yapısı ve okuyucuların en çok neleri açtığı.",
  UpdatedAt: "Güncellendi: {date}",
  Unavailable: {
    Title: "Şu anda kullanılamıyor",
    Description: "Bu bölüm yüklenemedi. Lütfen daha sonra tekrar deneyin.",
  },
  Overview: {
    Title: "Genel bakış",
    Description: "Kütüphanedeki tüm külliyatların toplamları.",
    Quran: "Kur'an",
    Hadith: "Hadis",
    QuranTotals: {
      Chapters: "Sure",
      Verses: "Ayet",
      Words: "Kelime",
      Roots: "Kök",
      Translations: "Meal",
      TranslationLanguages: "Meal dili",
      Authors: "Mütercim",
      VerseTranslations: "Ayet meali",
      Transliterations: "Transliterasyon",
    },
    HadithTotals: {
      Books: "Eser",
      Categories: "Tür",
      Hadiths: "Rivayet",
      Chains: "Sened",
      Narrators: "Ravi",
      Scholars: "Münekkit",
      Statements: "Münekkit görüşü",
      Topics: "Konu",
      MeaningGroups: "Hadis grubu",
      QuranQuotes: "Kur'an iktibası",
    },
  },
  Quran: {
    Title: "Kur'an",
    Description: "Metnin yapısı, sure sure.",
    ChapterChart: {
      Title: "Surelerin uzunluğu",
      Description: "Her çubuk mushaf sırasıyla bir sureyi gösterir. Ayrıntılar için üzerine gelin veya dokunun.",
      Words: "Kelime",
      Verses: "Ayet",
      WordCount: "{count} kelime",
      VerseCount: "{count} ayet",
      Chapter: "Sure",
    },
    TopRoots: {
      Title: "En sık geçen kökler",
      Description: "Türetilen kelime sayısına göre kökler.",
      Count: "{count} kelime",
    },
    Extremes: {
      Title: "En uzun ve en kısa",
      Description: "Kelime sayısına göre.",
      LongestChapters: "En uzun sureler",
      ShortestChapters: "En kısa sureler",
      LongestVerses: "En uzun ayetler",
      ShortestVerses: "En kısa ayetler",
      Count: "{count} kelime",
    },
    Translations: {
      Title: "Dillere göre mealler",
      Count: "{count} meal",
    },
  },
  Hadith: {
    Title: "Hadis",
    Description: "Arapça hadis külliyatı: eserleri, hükümleri ve ravileri.",
    Grades: {
      Title: "Hükümler",
      Description: "Külliyattaki rivayetlerin hükümlere göre dağılımı.",
    },
    Books: {
      Title: "En büyük eserler",
      Description: "Rivayet sayısına göre eserler.",
      Count: "{count} rivayet",
    },
    Categories: {
      Title: "Türler",
      Description: "Eser türlerine göre rivayet sayıları.",
      Books: "Eser: {count}",
    },
    Narrators: {
      Title: "En çok anılan raviler",
      Description: "İsimlerinin metinlerde geçme sıklığına göre raviler.",
      Count: "{count} anılma",
    },
    QuotedVerses: {
      Title: "En çok iktibas edilen ayetler",
      Description: "Rivayetlerde en sık iktibas edilen ayetler.",
      Count: "{count} iktibas",
    },
    QuotingHadiths: {
      Title: "En çok ayet iktibas eden rivayetler",
      Description: "En fazla Kur'an iktibası içeren rivayetler.",
      Number: "No. {number}",
      Count: "{count} iktibas",
    },
  },
  Usage: {
    Title: "Okuma etkinliği",
    Description:
      "Kayıtlı isteklere göre kütüphane sayfalarının ne sıklıkla sunulduğu.",
    TotalFetches: "Kayıtlı istek",
    TrackedPages: "İzlenen sayfa",
    WindowTotal: "Son 30 gün",
    DailyAverage: "Günlük ortalama",
    Daily: {
      Title: "Son 30 gün",
      Description: "Günlük kayıtlı istek sayısı (UTC).",
      Tooltip: "{date}: {count}",
    },
    MostReadVerses: {
      Title: "En çok okunan ayetler",
      Count: "{count} okuma",
    },
    MostReadChapters: {
      Title: "En çok okunan sureler",
      Count: "{count} okuma",
    },
    Empty: "Henüz kayıt yok.",
  },
};
