export const enHadith = {
  Index: {
    Eyebrow: "Hadith literature",
    Title: "Hadith",
    Description:
      "Reports of the words, deeds and approvals attributed to Muhammad and to his companions and their successors, each preserved with the chain of narrators through which it was transmitted.",
    Available: "Available",
    ComingSoon: "Coming soon",
    Open: "Open",
    Sciences: {
      ArabicOnly: {
        Title: "Arabic Only Hadith Corpus",
        NativeTitle: "موسوعة الحديث الشريف",
        Description:
          "425 classical books, 715,000 narrations, 577,000 chains and 50,000 narrators in the original Arabic, with grades and narrator criticism.",
      },
      Translated: {
        Title: "Translated Collections",
        NativeTitle: "الكتب المترجمة",
        Description:
          "Hadith collections together with translations into other languages.",
      },
      HadithCommentaries: {
        Title: "Hadith commentaries",
        NativeTitle: "شروح الحديث",
        Description: "The great commentaries on the hadith books, tied to the reports they explain.",
      },
    },
  },
  Common: {
    CorpusShort: "Arabic Corpus",
    AH: "AH",
    DiedIn: "d. {year}",
    Hadiths: "Hadiths",
    Chains: "Chains",
    Narrators: "Narrators",
    Statements: "Statements",
    Books: "Books",
    Topics: "Subjects",
    Scholars: "Scholars",
    Search: "Search",
    Grade: "Grade",
    Type: "Type",
    Rank: "Grade",
    All: "All",
    AllBooks: "All books",
    ShowAll: "Show all",
    Clear: "Clear",
    None: "None recorded.",
    NoResults: "Nothing found.",
    ReadFull: "Open the hadith to read the full text.",
    ShowingRange: "Showing {from}–{to} of {total}",
    LoadMore: "Load more ({shown} of {total})",
    Pagination: "Pagination",
    Previous: "Previous",
    Next: "Next",
    Share: "Share",
    Copied: "Link copied",
    GradeTooltip:
      "Grades come from the source database and reflect its assessment of the chains; scholars may differ.",
    GradeNote: "Grades are taken from the <source>database</source>. They are not Scriptium's own judgement.",
    RankNote: "Narrator grades are taken from the <source>database</source>. They are not Scriptium's own judgement.",
    NarratorNote: "The narrator's grade and the grades of the hadiths are taken from the <source>database</source>. They are not Scriptium's own judgement.",
    RankTooltip:
      "Narrator grade on the source's twelve-step scale, with the verbal judgement shown in Arabic.",
    SourceNote:
      "Texts, chains, grades and narrator data come from an <source>Arabic hadith database</source> (2017 snapshot) and are shown as published there. Grades are the source's assessment, not a ruling by Scriptium; consult the specialists for religious questions.",
  },
  Grades: {
    NoChain: "No chain",
    Sahih: "Sahih",
    Hasan: "Hasan",
    Daif: "Da'if",
    VeryWeak: "Very weak",
    AccusedOfForgery: "Suspected forgery",
    Mawdu: "Fabricated",
    Mawquf: "Mawquf",
    Maqtu: "Maqtu'",
    NoSupport: "Unsupported",
  },
  Types: {
    Qudsi: "Qudsi",
    Marfu: "Marfu'",
    Mawquf: "Mawquf",
    Maqtu: "Maqtu'",
  },
  TypeDescriptions: {
    Qudsi:
      "Hadith qudsi: words attributed to God, transmitted through Muhammad.",
    Marfu: "Attributed to Muhammad himself.",
    Mawquf: "Stops at a companion: the companion's own words or deeds.",
    Maqtu: "Stops at a successor (tabi'i) or later.",
  },
  Ranks: {
    NotGraded: "Not graded",
    Companion: "Companion",
    HighlyReliable: "Highly reliable",
    Reliable: "Reliable",
    Truthful: "Truthful",
    TruthfulWithErrors: "Truthful, errs",
    Acceptable: "Acceptable",
    UnknownCondition: "Status unknown",
    Weak: "Weak",
    Unknown: "Unknown",
    Abandoned: "Abandoned",
    Suspected: "Suspected of lying",
    AttributedWithLying: "Attributed with lying",
  },
  Books: {
    Collections: {
      SixBooks: {
        Name: "The Six Books",
        Description: "The six most relied-upon hadith collections: al-Bukhari, Muslim, al-Tirmidhi, Abu Dawud, al-Nasa'i and Ibn Majah.",
      },
      NineBooks: {
        Name: "The Nine Books",
        Description: "The Six Books together with the Sunan of al-Darimi, the Muwatta of Malik and the Musnad of Ahmad ibn Hanbal.",
      },
    },
    Genres: {
      SahihAndMustakhraj: {
        Name: "Sahihs and mustakhrajs",
        Description: "Sahihs gather only hadiths their authors judged sound; mustakhrajs narrate the hadiths of an earlier book again through other chains.",
      },
      SunanAndMuwatta: {
        Name: "Sunan and Muwattas",
        Description: "Works arranged by the chapters of law; the Muwatta also records the views of the companions and successors.",
      },
      Musnad: {
        Name: "Musnads",
        Description: "Works that arrange hadiths by the companion who narrated them.",
      },
      MusannafAndJami: {
        Name: "Musannafs and jamis",
        Description: "Early works arranged by subject; the musannafs also hold many sayings of the companions and successors.",
      },
      MujamAndMashyakha: {
        Name: "Mu'jams and mashyakhas",
        Description: "Works arranged by the names of teachers or companions, usually in alphabetical order.",
      },
      JuzAndFawaid: {
        Name: "Juz' and fawa'id works",
        Description: "Short works on a single subject or narrator, and selections of notable narrations.",
      },
      Amali: {
        Name: "Amali",
        Description: "Hadiths written down as a scholar dictated them in teaching sessions.",
      },
      HadithSciences: {
        Name: "Hadith sciences",
        Description: "Works on the method of hadith, its rare words, its narrators and hidden defects in its chains.",
      },
      Aqidah: {
        Name: "Creed",
        Description: "Works that set out matters of belief through narrations.",
      },
      Fiqh: {
        Name: "Law",
        Description: "Works that discuss legal rulings and the narrations they rest on.",
      },
      Tafsir: {
        Name: "Qur'an commentary",
        Description: "Works that explain the verses of the Qur'an through narrations.",
      },
      QuranSciences: {
        Name: "Qur'anic sciences",
        Description: "Works on the readings, the occasions of revelation, abrogation and the compilation of the Qur'an.",
      },
      SirahAndShamail: {
        Name: "Sira and shama'il",
        Description: "Works on the life of the Prophet, his character and the signs of his prophethood.",
      },
      BiographyAndHistory: {
        Name: "Biographies and histories",
        Description: "Works on the lives of narrators and scholars and on the history of cities.",
      },
      Manaqib: {
        Name: "Virtues of the companions",
        Description: "Works that gather the narrations on the merits of the companions.",
      },
      ZuhdAndRaqaiq: {
        Name: "Asceticism and piety",
        Description: "Works on detachment from the world, supplication, knowledge and softening the heart.",
      },
      Akhlaq: {
        Name: "Ethics",
        Description: "Works on good and bad character and on manners.",
      },
      Mawduat: {
        Name: "Fabricated reports",
        Description: "Works that warn against invented reports and those who spread them.",
      },
    },
  },
  Corpus: {
    Eyebrow: "Arabic only",
    Title: "Hadith Corpus",
    Description:
      "Read every narration in the original Arabic, follow each chain narrator by narrator, and see what the critics said about them.",
    GradeDistribution: "Hadiths by grade",
    BooksDescription: "{count} books, grouped by genre.",
    BookCount: "{count, plural, one {# book} other {# books}}",
    TopNarrators: "Most prolific narrators",
    Explore: {
      Narrators: {
        Title: "Narrators",
        Description: "{count} narrators with grades, teachers and students.",
      },
      Scholars: {
        Title: "Critics",
        Description: "{count} scholars of jarh wa ta'dil and their statements.",
      },
      Topics: {
        Title: "Subjects",
        Description: "{count} entries in the subject index.",
      },
      Books: {
        Title: "Books",
        Description: "{count} collections, from the Sahihs to the histories.",
      },
    },
  },
  Book: {
    About: "About this book",
    City: "City",
    Publisher: "Publisher",
    Edition: "Edition",
    QuranQuotes: "Qur'an quotations",
    Range: "Numbers",
    JumpTo: "Go to hadith number",
    Go: "Go",
    NumberNotFound: "This book has no hadith with that number.",
    NumberLookupFailed: "The number could not be checked. Please try again.",
    SearchInBook: "Search in this book",
  },
  Hadith: {
    Details: "Reference and subjects",
    PageInBook: "page {page}",
    Taraf: "Opening (taraf)",
    QuranQuote: "Qur'an {ref}",
    QuranQuotes: "Qur'an verses quoted",
    Chains: "Chains of narration ({count})",
    ChainsDescription:
      "Each chain runs from the companion at the top down to the author of the book.",
    ChainN: "Chain {n}",
    ChainLength: "{n, plural, one {# narrator} other {# narrators}}",
    Author: "Author",
    Origin: "Origin",
    UnknownNarrator: "Narrator not described in the source",
    ShowAllChains: "Show all {count} chains",
    ShowFewerChains: "Show fewer chains",
    NoChains: "The source gives no analysed chain for this narration.",
    OtherNarrations: "Other narrations of this hadith",
    OtherNarrationsDescription:
      "The same report is narrated {count} times across the books.",
    OpenGroup: "All narrations",
  },
  Isnad: {
    Title: "Isnad tree",
    Toggle: "Draw the tree",
    Loading: "Loading…",
    Error: "The isnad tree could not be loaded.",
    Empty: "No chains to draw.",
    HadithDescription: "All chains of this narration merged into one tree.",
    GroupDescription:
      "All chains of every narration of this hadith, merged: companions on top, book authors (dashed) at the bottom.",
    Legend:
      "Merged from {chains, plural, one {# chain} other {# chains}}. Line width shows how many chains share a link; click a narrator to open their page.",
    Truncated:
      "Links used by fewer than {min} chains are hidden to keep the tree readable.",
    EdgeTitle: "{count, plural, one {# chain} other {# chains}}",
    NodeChains: "{count, plural, one {# chain} other {# chains}}",
  },
  Keyboard: {
    Title: "Arabic keyboard",
    Space: "Space",
    Delete: "Delete letter",
    Clear: "Clear",
    Close: "Close",
  },
  Search: {
    Eyebrow: "Full-text search",
    Title: "Search the hadith",
    Description:
      "Search the matn of every narration in Arabic. Diacritics are optional.",
    Placeholder: "e.g. إنما الأعمال بالنيات",
    Submit: "Search",
    Mode: "Match",
    Modes: {
      Smart: {
        Title: "Smart",
        Description:
          "Also matches attached particles (و ب ف ل ك ال) and word endings.",
      },
      Exact: {
        Title: "Exact words",
        Description: "Every word must appear exactly as typed.",
      },
      Phrase: {
        Title: "Phrase",
        Description: "The words must appear together, in order.",
      },
    },
    InBook: "Searching in",
    AllCategories: "All genres",
    NoResults: "No hadith matched. Try fewer words or the Smart mode.",
    TipsTitle: "Search tips",
    Tips: {
      Diacritics:
        "Type with or without harakat: الصلاة, الصلاه and الصَّلَاة find the same words.",
      Smart: "Smart mode finds وبالنية when you search نية.",
      Phrase: "Use Phrase mode for an exact wording such as لا ضرر ولا ضرار.",
    },
  },
  Settings: {
    Title: "Reading",
    Font: "Arabic font",
    FontSize: "Font size",
    ShowIsnad: {
      Title: "Show the isnad",
      Description: "Hide it to read only the report itself.",
    },
    ShowIsnadTree: {
      Title: "Draw the isnad tree",
      Description: "Merge all chains into one tree below the text.",
    },
    HighlightNarrators: {
      Title: "Link narrators",
      Description: "Underline names, coloured by grade.",
    },
    HighlightQuran: {
      Title: "Mark Qur'an quotations",
      Description: "Highlight and link quoted verses.",
    },
  },
  Narrators: {
    Eyebrow: "Rijal",
    Title: "Narrators",
    Description:
      "Everyone who appears in a chain, with their grade, dates and the hadiths they transmitted.",
    SearchPlaceholder: "Name or kunya, e.g. أبو هريرة",
    Found: "{count, plural, one {# narrator} other {# narrators}}",
    HadithCount: "{count, plural, one {# hadith} other {# hadiths}}",
  },
  Narrator: {
    Born: "Born",
    Died: "Died",
    Age: "Age",
    Generation: "Generation (tabaqa)",
    Residence: "Lived in",
    DeathPlace: "Died in",
    Lineage: "Lineage",
    Profession: "Profession",
    InBukhari: "Narrator of al-Bukhari",
    InMuslim: "Narrator of Muslim",
    Ikhtilat: "Memory deteriorated (ikhtilat)",
    Tadlis: "Known for tadlis",
    StubNote:
      "The source does not describe this narrator; the name was taken from chain texts.",
    Statements: "What the critics said",
    StatementsDescription:
      "Jarh wa ta'dil statements, ordered by the critic's death date.",
    Teachers: "Teachers",
    TeachersDescription:
      "Narrators they report from, by number of shared chains.",
    Students: "Students",
    StudentsDescription:
      "Narrators who report from them, by number of shared chains.",
    GradesOfHadiths: "Grades of the hadiths they narrated",
    Hadiths: "Hadiths they narrated",
    HadithsDescription: "Every narration whose chain includes this narrator.",
  },
  Scholars: {
    Eyebrow: "Jarh wa ta'dil",
    Title: "Critics of narrators",
    Description:
      "The scholars whose judgements on narrators decide how chains are graded.",
    FilterPlaceholder: "Filter by name…",
    Sort: { Statements: "Most statements", Death: "Earliest first" },
    Count: "{count, plural, one {# scholar} other {# scholars}}",
    StatementCount: "{count, plural, one {# statement} other {# statements}}",
  },
  Scholar: {
    Statements: "Statements",
    StatementsDescription:
      "Narrators they judged, most prolific narrators first.",
  },
  Topics: {
    Eyebrow: "Subject index",
    Title: "Subjects",
    Description:
      "A tree of subjects, from broad themes down to individual reports.",
    LinkedGroup: "Hadith on this subject · {count, plural, one {# narration} other {# narrations}}",
    Subtopics: "{count, plural, one {# entry} other {# entries}}",
    Narrations: "{count, plural, one {# narration} other {# narrations}}",
  },
  Group: {
    Breadcrumb: "Narrations",
    Eyebrow: "One hadith, every narration",
    Description:
      "These narrations report the same meaning; they differ in wording, chain and book.",
    Narrations: "Narrations",
    Companions: "Companions",
    CompanionsDescription:
      "Narrators at the top of the chains and how many chains start with them.",
    GradesOfNarrations: "Narrations by grade",
  },
  Quran: {
    Eyebrow: "Qur'an in hadith",
    Title: "Hadith citing {ref}",
    Description: "Narrations that quote this verse.",
    OpenVerse: "Open the verse",
    None: "No hadith in the corpus quotes this verse.",
    SeeAll: "See all",
    ArabicOnly: "Arabic only",
    ArabicOnlyHint:
      "These references come from the Arabic-only hadith corpus. The narrations are shown in their original Arabic; translations are not available yet.",
  },
} as const;
