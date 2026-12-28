import { enMetadata } from "@/locale/SupportedLocales/Metadata/en";
import { enHadith } from "@/locale/SupportedLocales/Hadith/en";
import { enJarhTadil } from "@/locale/SupportedLocales/JarhTadil/en";
import { enErrors } from "@/locale/SupportedLocales/Errors/en";
import { enStatistics } from "@/locale/SupportedLocales/Statistics/en";
import { enDiscord } from "@/locale/SupportedLocales/Discord/en";
import { enDevelopers } from "@/locale/SupportedLocales/Developers/en";
import { SystemLanguage } from "@/locale/SystemLanguage";

export const en: SystemLanguage = {
  Navbar: {
    Placeholder: "Search..",
    QuickNavigation: {
      Header: "Quick Navigation",
      Description: "Access directly using surah and verse numbers.",
      ValidSeparators: "VALID SEPARATORS:",
      ExampleDescriptions: {
        Header: "Examples",
        SurahVerse: "Surah {surah}, verse {verse}",
        GoesToSurah: "Goes to surah {surah}",
        WarningDescription:
          "You can also search by surah name, for example: Baqarah 255.",
      },
      MobileHamburgerButton: {
        Title: "Menu",
        Language: "Language",
        Resources: "Resources",
        Appearance: "Appearance",
        Explore: "Explore",
        Home: "Home",
        Light: "Light",
        Dark: "Dark",
        Soon: "Soon",
      },
      MobileSearchModal: {
        SearchInputPlaceholder: "Search...",
        PressEnterToNavigateDirectly: "Click to navigate directly",
        IfThisPersistContactUs: "If this persists, contact us",
        NoResultsFound: "No results found",
        TryAdjustingYourSearch: "Try adjusting your search",
        Translations: "Translations",
        Roots: "Roots",
        Local: "Your language",
        Back: "Back",
        Clear: "Clear",
        Close: "Close",
        Navigate: "Navigate",
        Select: "Select",
        Errors: {
          InvalidReference: "There is no such chapter or verse",
          InvalidQuery: "This text cannot be searched",
          Failure: "The search failed. Please try again later.",
        },
      },
    },
    Configuration: {
      Header: "Search Configuration",
      Apply: "Apply",
      SearchAlgorithms: {
        TranslationSearch: {
          Header: "Translation Search",
          Description: "Search within translations based on words or phrases.",
          Configuration: {
            Methodology: {
              Header: "Search Methodology",
              SearchPreference: {
                MatchSearch: {
                  Header: "Exact Match",
                  Description:
                    "Shows results where your keywords appear exactly.",
                },
                SemanticSearch: {
                  Header: "Semantic Search",
                  Description: "Searches by considering synonyms and context.",
                },
              },
              ResultConfigs: {
                Header: "Result Configuration",
                EmphasizeMatches: {
                  Header: "Emphasize Matches",
                  Description: "Highlights search terms within the results.",
                },
                FilterDuplicates: {
                  Header: "Filter Duplicates",
                  Description: "Prevents repetitive similar results.",
                },
              },
            },
          },
        },
        RootSearch: {
          Header: "Root Search. NOT ACTIVE YET",
          Description: "Search based on Arabic word roots.",
        },
      },
      Back: "Back",
    },
    Buttons: {
      LanguageChange: {
        Header: "Change Language",
        Description: "Select the application language.",
        AiNotice: "Translations are made by AI and may contain mistakes.",
      },
      Documentation: {
        About: {
          Header: "About",
          Description: "Learn more about the Scriptium project.",
        },
        Discord: {
          Header: "Discord",
          Description: "Our bot and its commands.",
        },
        ForDevelopers: {
          Header: "For Developers",
          Description: "API and documentation details.",
        },
        Header: "About and documentation",
      },
      Statistics: "Statistics",
    },
  },
  Footer: {
    AllRightsReserved: "All rights reserved.",
    Email: "Email",
  },
  Tooltip: {
    Platform: {
      NotActive: "Not active yet.",
    },
  },
  Pages: {
    Statistics: enStatistics,
    Home: {
      HeroSubtitle: "Theology library.",
      Eyebrow: "Open theology library",
      CollectionTitle: "Traditions",
      CollectionDescription:
        "Choose a tradition to explore its sacred texts and scholarship.",
      Explore: "Explore",
      ComingSoon: "Coming soon",
      QuickAccess: "Jump in",
      QuickLinks: {
        Quran: "The Noble Qur'an",
        Bible: "Bible",
        Tanakh: "Tanakh",
      },
      IslamCard: {
        Title: "Islam",
        NativeTitle: "الإسلام",
        Description:
          "The Qur'an and the classical Islamic sciences: tafsir, hadith, fiqh, kalam and more.",
      },
      ChristianityCard: {
        Title: "Christianity",
        NativeTitle: "Χριστιανισμός",
        Description:
          "The Old and New Testaments with comparative translation analysis.",
      },
      JudaismCard: {
        Title: "Judaism",
        NativeTitle: "יהדות",
        Description:
          "The Torah and the Hebrew scriptures with cross-linguistic tools.",
      },
      HinduismCard: {
        Title: "Hinduism",
        SanskritTitle: "Sanatana Dharma",
        Description:
          "Vedic texts, Upanishads, and philosophical analysis of ancient Sanskrit scriptures.",
      },
      BuddhismCard: {
        Title: "Buddhism",
        PaliTitle: "Buddhadharma",
        Description:
          "Analysis of Pali Canon, Sutras, and the core teachings of the enlightened path.",
      },
      Messages: {
        DatabaseIncapability:
          "Our databases do not have enough capability for this book yet. We are constantly searching for data to provide for our users.",
      },
    },
    Islam: {
      Index: {
        Eyebrow: "Islamic sciences",
        Title: "Islam",
        Description:
          "The Qur'an and the classical disciplines built around it, from exegesis and hadith criticism to law and theology.",
        Available: "Available",
        ComingSoon: "Coming soon",
        Open: "Open",
        Sciences: {
          Quran: {
            Title: "The Noble Qur'an",
            NativeTitle: "القرآن الكريم",
            Description:
              "Arabic text, translations, word-by-word analysis and root search.",
          },
          Tafsir: {
            Title: "Tafsir",
            NativeTitle: "التفسير",
            Description: "Classical and modern exegesis of the Qur'an.",
          },
          Hadith: {
            Title: "Hadith",
            NativeTitle: "الحديث",
            Description:
              "Reports attributed to Muhammad and his companions, with their chains of narration.",
          },
          JarhTadil: {
            Title: "Jarh wa Ta'dil",
            NativeTitle: "الجرح والتعديل",
            Description:
              "Narrator criticism: assessing the reliability of hadith transmitters.",
          },
          Fiqh: {
            Title: "Fiqh",
            NativeTitle: "الفقه",
            Description: "Islamic jurisprudence across the schools of law.",
          },
          Usul: {
            Title: "Usul al-Fiqh",
            NativeTitle: "أصول الفقه",
            Description:
              "The principles and methodology behind legal reasoning.",
          },
          Kalam: {
            Title: "Kalam",
            NativeTitle: "علم الكلام",
            Description: "Systematic theology and its schools of thought.",
          },
          Sirah: {
            Title: "Sirah",
            NativeTitle: "السيرة النبوية",
            Description: "The life of the Prophet Muhammad.",
          },
          Tasawwuf: {
            Title: "Tasawwuf",
            NativeTitle: "التصوف",
            Description: "Islamic spirituality and its classical literature.",
          },
        },
      },
      Hadith: enHadith,
      JarhTadil: enJarhTadil,
      Quran: {
        Components: {
          Header: {
            FilterPlaceholder: "Filter by name, meaning or number…",
            Header: "Al-Qur'an Chapters",
            Description: "Select a Surah below to read.",
          },
          ChapterCard: {
            Verses: "Verses",
          },
          TranslationPicker: {
            Trigger: "Choose translations",
            Title: "Translations",
            Description:
              "Choose the translations shown alongside the Arabic text, and the order they appear in.",
            Done: "Done",
            Selected: "Your translations",
            OrderHint: "The first one is shown first. Drag to reorder.",
            Add: "Add {name} to your translations",
            Added: "{name} added to your translations.",
            DragHandle: "Move {name}: drag, or use the arrow keys",
            MoveUp: "Move {name} up",
            MoveDown: "Move {name} down",
            Remove: "Remove {name}",
            KeepOne: "At least one translation stays selected.",
            Moved: "{name} moved to position {position}.",
            All: "All translations",
            Search: "Search translations or translators…",
            NoResults: "No translation matches your search.",
          },
        },
        Chapter: {
          Components: {
            Header: {
              Header: "Surah Details",
              Description:
                "Explore the verses, translations, and transliterations of this chapter.",
            },
            TranslationIndicator: {
              Translations: "Translations",
            },
            Settings: {
              Title: "Reading Settings",
              Description: "Customize your reading experience.",
              FontFamily: "Arabic Font Family",
              FontSize: "Arabic Font Size",
              Min: "Min",
              Max: "Max",
              Done: "Done",
            },
            Translations: {
              Title: "Translations",
              Description:
                "Select the translations you want to display alongside the Arabic text.",
              Done: "Done",
            },
            Share: {
              Title: "Share Surah",
              Description: "Share this chapter with others.",
              Copy: "Copy",
              Close: "Close",
            },
            VerseContainer: {
              VerseContainerHeader: {
                UtilToolButtons: {
                  AudioPlayButton: {
                    NotActiveYet: "Audio playback is not available yet.",
                  },
                  NextChapterButton: {
                    NoNextChapter: "You are at the last chapter.",
                  },
                  PreviousChapterButton: {
                    NoPreviousChapter: "You are at the first chapter.",
                  },
                  ShareButton: {
                    Title: "Share",
                    Description:
                      "Share the text below via social media or copy it to your clipboard.",
                    Copy: "Copy text",
                    Close: "Close",
                    CopySuccessful: "Text copied, ready to paste into a message or post.",
                    CopyFailed: "Couldn't copy. Please try again.",
                    CopyLink: "Copy link",
                    LinkCopied: "Link copied. Anyone who opens it lands on this page.",
                  },
                  QuranConfigurationButton: {
                    Title: "Reading Settings",
                    Description:
                      "Customize the appearance and content of the Quran view.",
                    FontFamily: "Arabic Font Family",
                    FontSize: "Arabic Font Size",
                    Disclaimer:
                      "Variation names and their text structures are strictly provided and categorized by our",
                    DataProvider: "Data Provider",
                    Done: "Done",
                    ViewSettings: "View Options",
                    TextVariations: "Text Variations",
                    Preview: "Preview",
                    ShowArabicText: "Show Arabic Text",
                    ShowArabicTextDescription:
                      "Display the original Arabic verses.",
                    ShowTranslation: "Show Translation",
                    ShowTranslationDescription:
                      "Display the selected translations.",
                    ShowTransliteration: "Show Transliteration",
                    ShowTransliterationDescription:
                      "Display Latin pronunciation of the Arabic text.",
                    EnglishTransliterationFallback: "Fall Back to English Transliteration",
                    EnglishTransliterationFallbackDescription:
                      "Show the English transliteration when there is none in your language.",
                  },
                },
              },
              VerseBox: {
                NoTransliterationAvailable: "No English transliteration was found.",
                TransliterationLanguage: "{language} transliteration",
                VerseBoxTranslation: {
                  NoProvidedTranslation:
                    "No translation available for the selected source.",
                },
              },
            },
          },
          Verse: {
            Components: {
              VerseTranslation: {
                Header: "Translations",
                Description: "Compare different translations for this verse.",
              },
              VerseTransliterations: {
                NoTransliterationAvailable: "No English transliteration was found.",
                TransliterationLanguage: "{language} transliteration",
              },
              VerseWordTable: {
                Sequence: "Sequence",
                Word: "Text",
                Root: "Root(s)",
                Words: "Word(s)",
                StickyToggleInfo:
                  "Enable sticky mode to keep this table visible while scrolling the page.",
              },
              UtilToolButtons: {
                NextVerseButton: {
                  NoNextVerse: "You are at the last verse.",
                },
                PreviousVerseButton: {
                  NoPreviousVerse: "You are at the first verse.",
                },
                AudioPlayButton: {
                  NotActiveYet: "Audio playback is not available yet.",
                },
                QuranConfigurationButton: {
                  Title: "Reading Settings",
                  Description:
                    "Customize the appearance and content of the Quran view.",
                  FontFamily: "Arabic Font Family",
                  FontSize: "Arabic Font Size",
                  Disclaimer:
                    "Variation names and their text structures are strictly provided and categorized by our",
                  DataProvider: "Data Provider",
                  Done: "Done",
                  ViewSettings: "View Options",
                  ShowArabicText: "Show Arabic Text",
                  ShowArabicTextDescription:
                    "Display the original Arabic verses.",
                  ShowTranslation: "Show Translation",
                  ShowTranslationDescription:
                    "Display the selected translations.",
                  ShowTransliteration: "Show Transliteration",
                  ShowTransliterationDescription:
                    "Display Latin pronunciation of the Arabic text.",
                },
              },
              VerseTranslationTable: {
                NoActiveTranslationsSelected:
                  "No active translations selected.",
                StickyToggleInfo:
                  "Enable sticky mode to keep this table visible while scrolling the page.",
                Translations: "Translations",
                ResourceTabs: "Verse resources",
                Tafsir: "Tafsir",
                TafsirComingSoon: "Tafsir is coming soon.",
                Hadith: "Hadith",
                HadithLoadError: "The hadiths citing this verse could not be loaded.",
                YourTranslations: "Your translations",
                NoProvidedTranslation: "This translation has no text for this verse.",
              },
            },
          },
        },
        Root: {
          Components: {
            Header: {
              Occurrences: "Occurrences",
              SearchPlaceholder: "Search roots…",
              Header: "Roots of Qur'an",
              Description: "",
            },
            Sort: {
              Label: "Sort by",
              Occurrences: "Occurrences",
              Alphabetical: "Alphabetical",
              Ascending: "Ascending",
              Descending: "Descending",
            },
          },
        },
      },
    },
    Christianity: {
      Index: {
        Eyebrow: "Christian scholarship",
        Title: "Christianity",
        Description:
          "Scripture and the theological traditions built around it, from the Church Fathers to the councils.",
        Available: "Available",
        ComingSoon: "Coming soon",
        Open: "Open",
        Sciences: {
          Bible: {
            Title: "Bible",
            NativeTitle: "Βίβλος",
            Description:
              "The Old and New Testaments in their original languages, with translations.",
          },
          Apocrypha: {
            Title: "Apocrypha",
            NativeTitle: "Ἀπόκρυφα",
            Description: "Deuterocanonical and apocryphal writings.",
          },
          Exegesis: {
            Title: "Exegesis",
            NativeTitle: "Ἐξήγησις",
            Description: "Biblical interpretation and hermeneutics.",
          },
          Patristics: {
            Title: "Patristics",
            NativeTitle: "Patres Ecclesiae",
            Description: "The writings of the Church Fathers.",
          },
          Councils: {
            Title: "Councils & Creeds",
            NativeTitle: "Σύνοδοι",
            Description: "Ecumenical councils, creeds and confessions.",
          },
          Dogmatics: {
            Title: "Dogmatics",
            NativeTitle: "Θεολογία",
            Description: "Systematic theology and doctrine.",
          },
          CanonLaw: {
            Title: "Canon Law",
            NativeTitle: "Ius Canonicum",
            Description: "Church law and its sources.",
          },
          Liturgy: {
            Title: "Liturgy",
            NativeTitle: "Λειτουργία",
            Description: "Worship, rites and liturgical texts.",
          },
          History: {
            Title: "Church History",
            NativeTitle: "Historia Ecclesiastica",
            Description: "The history of the Church.",
          },
        },
      },
    },
    Judaism: {
      Index: {
        Eyebrow: "Jewish scholarship",
        Title: "Judaism",
        Description:
          "The Hebrew Bible and the rabbinic literature that interprets it, from the Mishnah to the responsa.",
        Available: "Available",
        ComingSoon: "Coming soon",
        Open: "Open",
        Sciences: {
          Tanakh: {
            Title: "Tanakh",
            NativeTitle: "תנ״ך",
            Description: "The Hebrew Bible: Torah, Nevi'im and Ketuvim.",
          },
          Mishnah: {
            Title: "Mishnah",
            NativeTitle: "מִשְׁנָה",
            Description: "The first written compilation of the Oral Torah.",
          },
          Talmud: {
            Title: "Talmud",
            NativeTitle: "תַּלְמוּד",
            Description: "The Babylonian and Jerusalem Talmuds.",
          },
          Midrash: {
            Title: "Midrash",
            NativeTitle: "מִדְרָשׁ",
            Description: "Rabbinic interpretation of the biblical text.",
          },
          Targum: {
            Title: "Targum",
            NativeTitle: "תַּרְגּוּם",
            Description: "Aramaic translations of the Hebrew Bible.",
          },
          Halakha: {
            Title: "Halakha",
            NativeTitle: "הֲלָכָה",
            Description: "Jewish law and its codifications.",
          },
          Responsa: {
            Title: "Responsa",
            NativeTitle: "שו״ת",
            Description:
              "Rabbinic answers to legal questions across the centuries.",
          },
          Philosophy: {
            Title: "Jewish Philosophy",
            NativeTitle: "הגות",
            Description: "Medieval and modern Jewish philosophy.",
          },
          Kabbalah: {
            Title: "Kabbalah",
            NativeTitle: "קַבָּלָה",
            Description: "Jewish mysticism and its classical texts.",
          },
        },
      },
    },
    About: {
      WhatIsScriptium: {
        Badge: "About the Project",
        Title: "What is Scriptium?",
        Description:
          "Scriptium is a dedicated platform built to collect, structure, and present the world's most profound theological and philosophical sources in a modern, accessible format.",
      },
      BetaWarning: {
        Title: "Beta Version Warning",
        Description:
          "Scriptium is currently in Beta. You may occasionally encounter incoherent data or incomplete features. If you spot any issues, please help us by reporting them to ",
      },
      DataSources: {
        Title: "Data Sources",
        Description:
          "Every dataset on Scriptium and where it comes from. We are deeply grateful to these projects for making their work available.",
        Groups: {
          Quran: "Qur'an",
          Hadith: "Hadith & Narrators",
        },
        Datasets: {
          QuranText: {
            Title: "Qur'an text",
            Description:
              "Arabic text in six variants: Uthmani, simple and their minimal/plain/clean editions.",
          },
          QuranTranslations: {
            Title: "Qur'an translations",
            Description:
              "Translation editions with their translators.",
          },
          QuranTransliteration: {
            Title: "Transliteration",
            Description:
              "Latin-script reading of every verse.",
          },
          QuranWordsAndRoots: {
            Title: "Words and roots",
            Description:
              "Word-by-word segmentation and the Arabic root of each word.",
          },
          ChapterMeanings: {
            Title: "Chapter names and meanings",
            Description:
              "Readings and meanings of the surah names, compiled by Scriptium. The Chinese ones follow Ma Jian.",
          },
          HadithCorpus: {
            Title: "Hadith corpus",
            Description:
              "Books, narrations, chains of transmission, grades, topics and Qur'an quotations, in Arabic only.",
          },
          JarhTadil: {
            Title: "Jarh wa ta'dil",
            Description:
              "Narrator biographies and the critics' statements about them, in Arabic only.",
          },
        },
      },
      Contact: {
        Title: "Contact Us",
        Description:
          "Have a question, feedback, or want to contribute? Reach out to us directly.",
      },
      Discord: {
        Title: "Discord Bot",
        Description: "Read verses, surahs and roots in your own server with the Scriptium bot.",
        SeeCommands: "See the commands",
      },
      Support: {
        DisabledStatus: "Not Active Yet.",
        NotActiveYet: "Not Active Yet.",
        Title: "Support the Project",
        Description:
          "Funding options are currently disabled, but we appreciate your willingness to support us!",
      },
      Technologies: {
        Title: "Technologies Used",
        Description: "Explore the stack below. Each card links to the technology's official website.",
        Items: {
          NextJs: "React Framework for Web.",
          React: "Library for User Interfaces.",
          TypeScript: "Typed JavaScript Superset.",
          TailwindCss: "Utility-first CSS Framework.",
          ShadcnUi: "Copy-paste UI Components.",
          FramerMotion: "Animation Library for React.",
          MobX: "Simple, Scalable State Management.",
          NextIntl: "Internationalization for Next.js.",
          DotNet: "Free, Cross-platform, Open.",
          CSharp: "Modern & Type-safe Language.",
          PostgreSql: "Advanced Relational Database.",
          Sqlite: "Small, Fast, Self-contained.",
          Prisma: "Next-generation Node.js and TypeScript ORM.",
          Docker: "OS-level Virtualization.",
          Ollama: "Local LLM Runner.",
          EsLint: "Pluggable Linting Utility.",
          Redis: "In-memory Data Structure Store.",
          Axios: "Promise based HTTP Client.",
          FluentValidation: "Validation Library for .NET.",
          LuceneNet: "Search Engine Library.",
          Scalar: "API Reference with Ease.",
          Rust: "Fast and Memory-safe Language.",
          Poise: "Discord Bot Framework for Rust.",
        },
      },
    },
    Developers: enDevelopers,
    Discord: enDiscord,
  },
  Terms: {
    General: {
      HomePage: "Home",
    },
    Islam: {
      this: "Islam",
      Quran: {
        this: "The Noble Qur'an",
        Chapter: {
          this: "Chapter",
          Numbered: "Chapter {number}",
        },
        Verse: {
          this: "Verse",
          Numbered: "Verse {number}",
        },
        Root: {
          this: "Root",
        },
        TextVariations: {
          simple: "Simple",
          simpleMinimal: "Simple, minimal",
          simplePlain: "Simple, plain",
          simpleClean: "Simple, no diacritics",
          uthmani: "Uthmani",
          uthmaniMinimal: "Uthmani, minimal",
        },
      },
    },
    Labels: {
      Close: "Close",
      Loading: "Loading",
      Breadcrumb: "Breadcrumb",
      ToggleTheme: "Toggle theme",
      StickyMode: "Keep the table in view",
      PlayAudio: "Play audio",
      Share: "Share",
      OpenVerse: "Open verse",
      PreviousChapter: "Previous surah",
      NextChapter: "Next surah",
      PreviousVerse: "Previous verse",
      NextVerse: "Next verse",
    },
  },
  Util: {
    Components: {
      Error: enErrors,
      ThisPageIsUnderConstruction: {
        Header: "Under Construction",
        Description:
          "We are currently working hard to bring this page to life. Please check back later!",
      },
    },
  },
  Metadata: enMetadata,
} as const;

export default en;
