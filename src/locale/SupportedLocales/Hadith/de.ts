import { HadithMessages } from "@/locale/SupportedLocales/Hadith/types";

export const deHadith: HadithMessages = {
  Index: {
    Eyebrow: "Hadith-Literatur",
    Title: "Hadith",
    Description:
      "Berichte über Worte, Taten und stillschweigende Billigungen, die Muhammad sowie seinen Gefährten und deren Nachfolgern zugeschrieben werden – jeder mit der Kette der Überlieferer, über die er weitergegeben wurde.",
    Available: "Verfügbar",
    ComingSoon: "Demnächst",
    Open: "Öffnen",
    Sciences: {
      ArabicOnly: {
        Title: "Arabisches Hadith-Korpus",
        NativeTitle: "موسوعة الحديث الشريف",
        Description:
          "425 klassische Werke, 715.000 Überlieferungen, 577.000 Überlieferungsketten und 50.000 Überlieferer im arabischen Original, mit Bewertungen und Überliefererkritik.",
      },
      Translated: {
        Title: "Übersetzte Sammlungen",
        NativeTitle: "الكتب المترجمة",
        Description: "Hadith-Sammlungen zusammen mit Übersetzungen in andere Sprachen.",
      },
      HadithCommentaries: {
        Title: "Hadithkommentare",
        NativeTitle: "شروح الحديث",
        Description: "Die großen Kommentare zu den Hadithbüchern, verbunden mit den Berichten, die sie erklären.",
      },
    },
  },
  Common: {
    CorpusShort: "Arabisches Korpus",
    AH: "n. H.",
    DiedIn: "gest. {year}",
    Hadiths: "Hadithe",
    Chains: "Ketten",
    Narrators: "Überlieferer",
    Statements: "Urteile",
    Books: "Bücher",
    Topics: "Themen",
    Scholars: "Gelehrte",
    Search: "Suche",
    Grade: "Bewertung",
    Type: "Art",
    Rank: "Rang",
    All: "Alle",
    AllBooks: "Alle Bücher",
    ShowAll: "Alle anzeigen",
    Clear: "Zurücksetzen",
    None: "Keine Einträge.",
    NoResults: "Nichts gefunden.",
    ReadFull: "Öffnen Sie den Hadith, um den vollständigen Text zu lesen.",
    ShowingRange: "{from}–{to} von {total}",
    LoadMore: "Mehr laden ({shown} von {total})",
    Pagination: "Seitennavigation",
    Previous: "Zurück",
    Next: "Weiter",
    Share: "Teilen",
    Copied: "Link kopiert",
    GradeTooltip:
      "Die Bewertungen stammen aus der Quelldatenbank und geben deren Einschätzung der Ketten wieder; Gelehrte können anders urteilen.",
    GradeNote: "Die Bewertungen stammen aus der <source>Datenbank</source> und sind kein Urteil von Scriptium.",
    RankNote: "Die Ränge der Überlieferer stammen aus der <source>Datenbank</source> und sind kein Urteil von Scriptium.",
    NarratorNote: "Der Rang des Überlieferers und die Bewertungen der Hadithe stammen aus der <source>Datenbank</source> und sind kein Urteil von Scriptium.",
    RankTooltip:
      "Rang des Überlieferers auf der zwölfstufigen Skala der Quelle, mit dem Urteil im arabischen Wortlaut.",
    SourceNote:
      "Texte, Ketten, Bewertungen und Angaben zu den Überlieferern stammen aus einer <source>arabischen Hadith-Datenbank</source> (Stand 2017) und werden so wiedergegeben, wie sie dort veröffentlicht sind. Die Bewertungen sind die Einschätzung der Quelle, kein Urteil von Scriptium; wenden Sie sich mit religiösen Fragen an Fachgelehrte.",
  },
  Grades: {
    NoChain: "Ohne Kette",
    Sahih: "Sahih",
    Hasan: "Hasan",
    Daif: "Da'if",
    VeryWeak: "Sehr schwach",
    AccusedOfForgery: "Fälschungsverdacht",
    Mawdu: "Erfunden",
    Mawquf: "Mauquf",
    Maqtu: "Maqtu'",
    NoSupport: "Ohne Grundlage",
  },
  Types: {
    Qudsi: "Qudsi",
    Marfu: "Marfu'",
    Mawquf: "Mauquf",
    Maqtu: "Maqtu'",
  },
  TypeDescriptions: {
    Qudsi: "Hadith qudsi: Worte, die Gott zugeschrieben und durch Muhammad überliefert werden.",
    Marfu: "Wird Muhammad selbst zugeschrieben.",
    Mawquf: "Endet bei einem Gefährten: dessen eigene Worte oder Taten.",
    Maqtu: "Endet bei einem Nachfolger (Tābiʿī) oder später.",
  },
  Ranks: {
    NotGraded: "Nicht eingestuft",
    Companion: "Gefährte",
    HighlyReliable: "Höchst zuverlässig",
    Reliable: "Zuverlässig",
    Truthful: "Wahrhaftig",
    TruthfulWithErrors: "Wahrhaftig, irrt bisweilen",
    Acceptable: "Annehmbar",
    UnknownCondition: "Zustand unbekannt",
    Weak: "Schwach",
    Unknown: "Unbekannt",
    Abandoned: "Verworfen",
    Suspected: "Der Lüge verdächtigt",
    AttributedWithLying: "Der Lüge bezichtigt",
  },
  Books: {
    Collections: {
      SixBooks: {
        Name: "Die sechs Bücher",
        Description: "Die sechs angesehensten Hadith-Sammlungen: al-Bukhari, Muslim, at-Tirmidhi, Abu Dawud, an-Nasa'i und Ibn Madscha.",
      },
      NineBooks: {
        Name: "Die neun Bücher",
        Description: "Die sechs Bücher zusammen mit den Sunan von ad-Darimi, dem Muwatta von Malik und dem Musnad von Ahmad ibn Hanbal.",
      },
    },
    Genres: {
      SahihAndMustakhraj: {
        Name: "Sahih-Werke und Mustachradsch",
        Description: "Sahih-Werke enthalten nur Hadithe, die ihr Verfasser für authentisch hielt; Mustachradsch-Werke überliefern die Hadithe eines früheren Buches über andere Ketten.",
      },
      SunanAndMuwatta: {
        Name: "Sunan und Muwatta",
        Description: "Nach den Kapiteln des Rechts geordnete Werke; der Muwatta enthält auch die Ansichten der Gefährten und Nachfolger.",
      },
      Musnad: {
        Name: "Musnad-Werke",
        Description: "Werke, die Hadithe nach dem überliefernden Gefährten ordnen.",
      },
      MusannafAndJami: {
        Name: "Musannaf- und Dschami-Werke",
        Description: "Frühe, nach Themen geordnete Werke; die Musannaf-Werke enthalten auch viele Aussprüche der Gefährten und Nachfolger.",
      },
      MujamAndMashyakha: {
        Name: "Mu'dscham und Maschyacha",
        Description: "Nach den Namen der Lehrer oder Gefährten geordnete Werke, meist alphabetisch.",
      },
      JuzAndFawaid: {
        Name: "Dschuz' und Fawa'id",
        Description: "Kurze Werke zu einem einzelnen Thema oder Überlieferer sowie ausgewählte Überlieferungen.",
      },
      Amali: {
        Name: "Amali",
        Description: "Hadithe, die ein Gelehrter in Lehrsitzungen diktierte.",
      },
      HadithSciences: {
        Name: "Hadithwissenschaften",
        Description: "Werke zur Methodik, zu seltenen Wörtern, zu Überlieferern und verborgenen Mängeln der Ketten.",
      },
      Aqidah: {
        Name: "Glaubenslehre",
        Description: "Werke, die Glaubensfragen anhand von Überlieferungen darlegen.",
      },
      Fiqh: {
        Name: "Recht",
        Description: "Werke über Rechtsurteile und die Überlieferungen, auf denen sie beruhen.",
      },
      Tafsir: {
        Name: "Koranauslegung",
        Description: "Werke, die die Verse des Korans durch Überlieferungen erklären.",
      },
      QuranSciences: {
        Name: "Koranwissenschaften",
        Description: "Werke zu Lesarten, Offenbarungsanlässen, Abrogation und Zusammenstellung des Korans.",
      },
      SirahAndShamail: {
        Name: "Sira und Schama'il",
        Description: "Werke über das Leben des Propheten, seinen Charakter und die Zeichen seines Prophetentums.",
      },
      BiographyAndHistory: {
        Name: "Biografien und Geschichte",
        Description: "Werke über das Leben der Überlieferer und Gelehrten und die Geschichte von Städten.",
      },
      Manaqib: {
        Name: "Vorzüge der Gefährten",
        Description: "Werke, die Überlieferungen über die Verdienste der Gefährten sammeln.",
      },
      ZuhdAndRaqaiq: {
        Name: "Askese und Frömmigkeit",
        Description: "Werke über Weltentsagung, Bittgebet, Wissen und das Erweichen des Herzens.",
      },
      Akhlaq: {
        Name: "Ethik",
        Description: "Werke über gute und schlechte Eigenschaften und über gutes Benehmen.",
      },
      Mawduat: {
        Name: "Erfundene Berichte",
        Description: "Werke, die vor erfundenen Berichten und ihren Verbreitern warnen.",
      },
    },
  },
  Corpus: {
    Eyebrow: "Nur Arabisch",
    Title: "Hadith-Korpus",
    Description:
      "Lesen Sie jede Überlieferung im arabischen Original, verfolgen Sie jede Kette Überlieferer für Überlieferer und sehen Sie, was die Kritiker über sie sagten.",
    GradeDistribution: "Hadithe nach Bewertung",
    BooksDescription: "{count} Bücher, nach Gattung gruppiert.",
    BookCount: "{count, plural, one {# Buch} other {# Bücher}}",
    TopNarrators: "Die produktivsten Überlieferer",
    Explore: {
      Narrators: {
        Title: "Überlieferer",
        Description: "{count} Überlieferer mit Rang, Lehrern und Schülern.",
      },
      Scholars: {
        Title: "Kritiker",
        Description: "{count} Gelehrte des Jarh wa Ta'dil und ihre Urteile.",
      },
      Topics: {
        Title: "Themen",
        Description: "{count} Einträge im Themenverzeichnis.",
      },
      Books: {
        Title: "Bücher",
        Description: "{count} Sammlungen, von den Sahih-Werken bis zu den Geschichtswerken.",
      },
    },
  },
  Book: {
    About: "Über dieses Buch",
    City: "Ort",
    Publisher: "Verlag",
    Edition: "Ausgabe",
    QuranQuotes: "Koranzitate",
    Range: "Nummern",
    JumpTo: "Zu Hadith-Nummer springen",
    Go: "Los",
    NumberNotFound: "Dieses Buch enthält keinen Hadith mit dieser Nummer.",
    NumberLookupFailed: "Die Nummer konnte nicht geprüft werden. Bitte versuchen Sie es erneut.",
    SearchInBook: "In diesem Buch suchen",
  },
  Hadith: {
    Details: "Fundstelle und Themen",
    PageInBook: "S. {page}",
    Taraf: "Anfang (Taraf)",
    QuranQuote: "Koran {ref}",
    QuranQuotes: "Zitierte Koranverse",
    Chains: "Überlieferungsketten ({count})",
    ChainsDescription:
      "Jede Kette verläuft vom Gefährten an der Spitze hinunter bis zum Verfasser des Buches.",
    ChainN: "Kette {n}",
    ChainLength: "{n, number} Überlieferer",
    Author: "Verfasser",
    Origin: "Ursprung",
    UnknownNarrator: "Überlieferer in der Quelle nicht beschrieben",
    ShowAllChains: "Alle {count} Ketten anzeigen",
    ShowFewerChains: "Weniger Ketten anzeigen",
    NoChains: "Die Quelle enthält für diese Überlieferung keine analysierte Kette.",
    OtherNarrations: "Weitere Überlieferungen dieses Hadith",
    OtherNarrationsDescription: "Derselbe Bericht ist in den Büchern {count}-mal überliefert.",
    OpenGroup: "Alle Überlieferungen",
  },
  Isnad: {
    Title: "Isnad-Baum",
    Toggle: "Baum zeichnen",
    Loading: "Wird geladen …",
    Error: "Der Isnad-Baum konnte nicht geladen werden.",
    Empty: "Keine Ketten zum Zeichnen.",
    HadithDescription: "Alle Ketten dieser Überlieferung, zu einem Baum zusammengeführt.",
    GroupDescription:
      "Alle Ketten aller Überlieferungen dieses Hadith, zusammengeführt: oben die Gefährten, unten (gestrichelt) die Verfasser der Bücher.",
    Legend:
      "Aus {chains, plural, one {# Kette} other {# Ketten}} zusammengeführt. Die Linienstärke zeigt, wie viele Ketten eine Verbindung teilen; ein Klick auf einen Überlieferer öffnet seine Seite.",
    Truncated:
      "Verbindungen, die von weniger als {min} Ketten genutzt werden, sind ausgeblendet, damit der Baum lesbar bleibt.",
    EdgeTitle: "{count, plural, one {# Kette} other {# Ketten}}",
    NodeChains: "{count, plural, one {# Kette} other {# Ketten}}",
  },
  Keyboard: {
    Title: "Arabische Tastatur",
    Space: "Leerzeichen",
    Delete: "Buchstaben löschen",
    Clear: "Leeren",
    Close: "Schließen",
  },
  Search: {
    Eyebrow: "Volltextsuche",
    Title: "Hadithe durchsuchen",
    Description:
      "Durchsuchen Sie den Matn jeder Überlieferung auf Arabisch. Vokalzeichen sind nicht nötig.",
    Placeholder: "z. B. إنما الأعمال بالنيات",
    Submit: "Suchen",
    Mode: "Abgleich",
    Modes: {
      Smart: {
        Title: "Intelligent",
        Description: "Findet auch angehängte Partikeln (و ب ف ل ك ال) und Wortendungen.",
      },
      Exact: {
        Title: "Genaue Wörter",
        Description: "Jedes Wort muss genau so vorkommen, wie es eingegeben wurde.",
      },
      Phrase: {
        Title: "Wortfolge",
        Description: "Die Wörter müssen zusammen und in dieser Reihenfolge vorkommen.",
      },
    },
    InBook: "Suche in",
    AllCategories: "Alle Gattungen",
    NoResults: "Kein Hadith gefunden. Versuchen Sie es mit weniger Wörtern oder im intelligenten Modus.",
    TipsTitle: "Suchtipps",
    Tips: {
      Diacritics:
        "Mit oder ohne Harakat schreiben: الصلاة, الصلاه und الصَّلَاة finden dieselben Wörter.",
      Smart: "Der intelligente Modus findet وبالنية, wenn Sie nach نية suchen.",
      Phrase: "Für einen genauen Wortlaut wie لا ضرر ولا ضرار den Modus „Wortfolge“ verwenden.",
    },
  },
  Settings: {
    Title: "Lesen",
    Font: "Arabische Schrift",
    FontSize: "Schriftgröße",
    ShowIsnad: {
      Title: "Isnad anzeigen",
      Description: "Ausblenden, um nur den Bericht selbst zu lesen.",
    },
    ShowIsnadTree: {
      Title: "Isnad-Baum zeichnen",
      Description: "Alle Ketten unter dem Text zu einem Baum zusammenführen.",
    },
    HighlightNarrators: {
      Title: "Überlieferer verlinken",
      Description: "Namen unterstreichen, farbig nach Rang.",
    },
    HighlightQuran: {
      Title: "Koranzitate markieren",
      Description: "Zitierte Verse hervorheben und verlinken.",
    },
  },
  Narrators: {
    Eyebrow: "Ridschal",
    Title: "Überlieferer",
    Description:
      "Alle, die in einer Kette vorkommen, mit Rang, Lebensdaten und den Hadithen, die sie weitergegeben haben.",
    SearchPlaceholder: "Name oder Kunya, z. B. أبو هريرة",
    Found: "{count, number} Überlieferer",
    HadithCount: "{count, plural, one {# Hadith} other {# Hadithe}}",
  },
  Narrator: {
    Born: "Geboren",
    Died: "Gestorben",
    Age: "Alter",
    Generation: "Generation (Tabaqa)",
    Residence: "Wohnort",
    DeathPlace: "Sterbeort",
    Lineage: "Abstammung",
    Profession: "Beruf",
    InBukhari: "Überlieferer bei al-Buchari",
    InMuslim: "Überlieferer bei Muslim",
    Ikhtilat: "Gedächtnis ließ nach (Ichtilat)",
    Tadlis: "Für Tadlis bekannt",
    StubNote:
      "Die Quelle beschreibt diesen Überlieferer nicht; der Name wurde den Kettentexten entnommen.",
    Statements: "Was die Kritiker sagten",
    StatementsDescription:
      "Urteile des Jarh wa Ta'dil, geordnet nach dem Todesjahr des Kritikers.",
    Teachers: "Lehrer",
    TeachersDescription: "Überlieferer, von denen diese Person berichtet, nach Zahl der gemeinsamen Ketten.",
    Students: "Schüler",
    StudentsDescription: "Überlieferer, die von dieser Person berichten, nach Zahl der gemeinsamen Ketten.",
    GradesOfHadiths: "Bewertungen der überlieferten Hadithe",
    Hadiths: "Überlieferte Hadithe",
    HadithsDescription: "Jede Überlieferung, in deren Kette dieser Überlieferer steht.",
  },
  Scholars: {
    Eyebrow: "Jarh wa Ta'dil",
    Title: "Kritiker der Überlieferer",
    Description:
      "Die Gelehrten, deren Urteile über die Überlieferer darüber entscheiden, wie die Ketten bewertet werden.",
    FilterPlaceholder: "Nach Namen filtern …",
    Sort: { Statements: "Meiste Urteile", Death: "Früheste zuerst" },
    Count: "{count, plural, one {# Gelehrter} other {# Gelehrte}}",
    StatementCount: "{count, plural, one {# Urteil} other {# Urteile}}",
  },
  Scholar: {
    Statements: "Urteile",
    StatementsDescription: "Beurteilte Überlieferer, die produktivsten zuerst.",
  },
  Topics: {
    Eyebrow: "Themenverzeichnis",
    Title: "Themen",
    Description: "Ein Baum der Themen, von großen Bereichen bis hin zu einzelnen Berichten.",
    LinkedGroup: "Hadith zu diesem Thema · {count, plural, one {# Überlieferung} other {# Überlieferungen}}",
    Subtopics: "{count, plural, one {# Eintrag} other {# Einträge}}",
    Narrations: "{count, plural, one {# Überlieferung} other {# Überlieferungen}}",
  },
  Group: {
    Breadcrumb: "Überlieferungen",
    Eyebrow: "Ein Hadith, alle Überlieferungen",
    Description:
      "Diese Überlieferungen geben dieselbe Bedeutung wieder; sie unterscheiden sich in Wortlaut, Kette und Buch.",
    Narrations: "Überlieferungen",
    Companions: "Gefährten",
    CompanionsDescription:
      "Überlieferer an der Spitze der Ketten und wie viele Ketten mit ihnen beginnen.",
    GradesOfNarrations: "Überlieferungen nach Bewertung",
  },
  Quran: {
    Eyebrow: "Der Koran im Hadith",
    Title: "Hadithe, die {ref} zitieren",
    Description: "Überlieferungen, die diesen Vers zitieren.",
    OpenVerse: "Vers öffnen",
    None: "Kein Hadith im Korpus zitiert diesen Vers.",
    SeeAll: "Alle ansehen",
    ArabicOnly: "Nur Arabisch",
    ArabicOnlyHint:
      "Diese Verweise stammen aus dem rein arabischen Hadith-Korpus. Die Überlieferungen werden im arabischen Original angezeigt; Übersetzungen gibt es noch nicht.",
  },
};
