import { deMetadata } from "@/locale/SupportedLocales/Metadata/de";
import { deHadith } from "@/locale/SupportedLocales/Hadith/de";
import { deJarhTadil } from "@/locale/SupportedLocales/JarhTadil/de";
import { deErrors } from "@/locale/SupportedLocales/Errors/de";
import { deStatistics } from "@/locale/SupportedLocales/Statistics/de";
import { deDiscord } from "@/locale/SupportedLocales/Discord/de";
import { deDevelopers } from "@/locale/SupportedLocales/Developers/de";
import { SystemLanguage } from "@/locale/SystemLanguage";

export const de: SystemLanguage = {
  Navbar: {
    Placeholder: "Suchen …",
    QuickNavigation: {
      Header: "Schnellnavigation",
      Description: "Direkt über Suren- und Versnummer aufrufen.",
      ValidSeparators: "GÜLTIGE TRENNZEICHEN:",
      ExampleDescriptions: {
        Header: "Beispiele",
        SurahVerse: "Sure {surah}, Vers {verse}",
        GoesToSurah: "Führt zu Sure {surah}",
        WarningDescription:
          "Sie können auch nach dem Namen der Sure suchen, zum Beispiel: Baqara 255.",
      },
      MobileHamburgerButton: {
        Title: "Menü",
        Language: "Sprache",
        Resources: "Ressourcen",
        Appearance: "Darstellung",
        Explore: "Entdecken",
        Home: "Startseite",
        Light: "Hell",
        Dark: "Dunkel",
        Soon: "Bald",
      },
      MobileSearchModal: {
        SearchInputPlaceholder: "Suchen …",
        PressEnterToNavigateDirectly: "Klicken, um direkt dorthin zu gehen",
        IfThisPersistContactUs: "Wenn das Problem bleibt, schreiben Sie uns",
        NoResultsFound: "Keine Ergebnisse",
        TryAdjustingYourSearch: "Versuchen Sie es mit anderen Suchbegriffen",
        Translations: "Übersetzungen",
        Roots: "Wurzeln",
        Local: "Ihre Sprache",
        Back: "Zurück",
        Clear: "Löschen",
        Close: "Schließen",
        Navigate: "Navigieren",
        Select: "Auswählen",
        Errors: {
          InvalidReference: "Diese Sure oder diesen Vers gibt es nicht",
          InvalidQuery: "Nach diesem Text kann nicht gesucht werden",
          Failure: "Die Suche ist fehlgeschlagen. Bitte versuchen Sie es später erneut.",
        },
      },
    },
    Configuration: {
      Header: "Sucheinstellungen",
      Apply: "Übernehmen",
      SearchAlgorithms: {
        TranslationSearch: {
          Header: "Suche in Übersetzungen",
          Description: "Nach Wörtern oder Wendungen in den Übersetzungen suchen.",
          Configuration: {
            Methodology: {
              Header: "Suchmethode",
              SearchPreference: {
                MatchSearch: {
                  Header: "Genaue Übereinstimmung",
                  Description: "Zeigt Ergebnisse, in denen Ihre Suchbegriffe genau so vorkommen.",
                },
                SemanticSearch: {
                  Header: "Semantische Suche",
                  Description: "Berücksichtigt bei der Suche Synonyme und Zusammenhang.",
                },
              },
              ResultConfigs: {
                Header: "Ergebnisanzeige",
                EmphasizeMatches: {
                  Header: "Treffer hervorheben",
                  Description: "Hebt die Suchbegriffe in den Ergebnissen hervor.",
                },
                FilterDuplicates: {
                  Header: "Duplikate ausblenden",
                  Description: "Verhindert, dass sich ähnliche Ergebnisse wiederholen.",
                },
              },
            },
          },
        },
        RootSearch: {
          Header: "Wurzelsuche. NOCH NICHT AKTIV",
          Description: "Nach arabischen Wortwurzeln suchen.",
        },
      },
      Back: "Zurück",
    },
    Buttons: {
      LanguageChange: {
        Header: "Sprache ändern",
        Description: "Wählen Sie die Sprache der Anwendung.",
        AiNotice: "Die Übersetzungen werden von einer KI erstellt und können Fehler enthalten.",
      },
      Documentation: {
        About: {
          Header: "Über uns",
          Description: "Mehr über das Projekt Scriptium erfahren.",
        },
        Discord: {
          Header: "Discord",
          Description: "Unser Bot und seine Befehle.",
        },
        ForDevelopers: {
          Header: "Für Entwickler",
          Description: "API und Dokumentation.",
        },
        Header: "Über uns und Dokumentation",
      },
      Statistics: "Statistik",
    },
  },
  Footer: {
    AllRightsReserved: "Alle Rechte vorbehalten.",
    Email: "E-Mail",
  },
  Tooltip: {
    Platform: {
      NotActive: "Noch nicht verfügbar.",
    },
  },
  Pages: {
    Statistics: deStatistics,
    Home: {
      HeroSubtitle: "Theologische Bibliothek.",
      Eyebrow: "Offene theologische Bibliothek",
      CollectionTitle: "Traditionen",
      CollectionDescription:
        "Wählen Sie eine Tradition, um ihre heiligen Schriften und ihre Gelehrsamkeit zu entdecken.",
      Explore: "Entdecken",
      ComingSoon: "Demnächst",
      QuickAccess: "Direkt einsteigen",
      QuickLinks: {
        Quran: "Der edle Koran",
        Bible: "Bibel",
        Tanakh: "Tanach",
      },
      IslamCard: {
        Title: "Islam",
        NativeTitle: "الإسلام",
        Description:
          "Der Koran und die klassischen islamischen Wissenschaften: Tafsir, Hadith, Fiqh, Kalam und mehr.",
      },
      ChristianityCard: {
        Title: "Christentum",
        NativeTitle: "Χριστιανισμός",
        Description: "Altes und Neues Testament mit vergleichender Analyse der Übersetzungen.",
      },
      JudaismCard: {
        Title: "Judentum",
        NativeTitle: "יהדות",
        Description: "Die Tora und die hebräischen Schriften mit sprachübergreifenden Werkzeugen.",
      },
      HinduismCard: {
        Title: "Hinduismus",
        SanskritTitle: "Sanatana Dharma",
        Description:
          "Veden, Upanishaden und die philosophische Analyse der alten Sanskrit-Schriften.",
      },
      BuddhismCard: {
        Title: "Buddhismus",
        PaliTitle: "Buddhadharma",
        Description:
          "Der Pali-Kanon, die Sutren und die Kernlehren des Weges zur Erleuchtung.",
      },
      Messages: {
        DatabaseIncapability:
          "Für dieses Buch reichen unsere Datenbestände noch nicht aus. Wir suchen ständig nach Daten, die wir unseren Nutzern bereitstellen können.",
      },
    },
    Islam: {
      Index: {
        Eyebrow: "Islamische Wissenschaften",
        Title: "Islam",
        Description:
          "Der Koran und die klassischen Disziplinen, die um ihn entstanden sind – von Exegese und Hadithkritik bis zu Recht und Theologie.",
        Available: "Verfügbar",
        ComingSoon: "Demnächst",
        Open: "Öffnen",
        Sciences: {
          Quran: {
            Title: "Der edle Koran",
            NativeTitle: "القرآن الكريم",
            Description: "Arabischer Text, Übersetzungen, Wort-für-Wort-Analyse und Wurzelsuche.",
          },
          Tafsir: {
            Title: "Tafsir",
            NativeTitle: "التفسير",
            Description: "Klassische und moderne Koranexegese.",
          },
          Hadith: {
            Title: "Hadith",
            NativeTitle: "الحديث",
            Description:
              "Berichte, die Muhammad und seinen Gefährten zugeschrieben werden, mit ihren Überlieferungsketten.",
          },
          JarhTadil: {
            Title: "Jarh wa Ta'dil",
            NativeTitle: "الجرح والتعديل",
            Description: "Überliefererkritik: die Beurteilung der Zuverlässigkeit der Hadith-Überlieferer.",
          },
          Fiqh: {
            Title: "Fiqh",
            NativeTitle: "الفقه",
            Description: "Islamische Rechtswissenschaft über die Rechtsschulen hinweg.",
          },
          Usul: {
            Title: "Usul al-Fiqh",
            NativeTitle: "أصول الفقه",
            Description: "Grundlagen und Methodik der Rechtsfindung.",
          },
          Kalam: {
            Title: "Kalam",
            NativeTitle: "علم الكلام",
            Description: "Systematische Theologie und ihre Schulen.",
          },
          Sirah: {
            Title: "Sira",
            NativeTitle: "السيرة النبوية",
            Description: "Das Leben des Propheten Muhammad.",
          },
          Tasawwuf: {
            Title: "Tasawwuf",
            NativeTitle: "التصوف",
            Description: "Islamische Spiritualität und ihre klassische Literatur.",
          },
        },
      },
      Hadith: deHadith,
      JarhTadil: deJarhTadil,
      Quran: {
        Components: {
          Header: {
            FilterPlaceholder: "Nach Name, Bedeutung oder Nummer filtern …",
            Header: "Die Suren des Korans",
            Description: "Wählen Sie unten eine Sure zum Lesen.",
          },
          ChapterCard: {
            Verses: "Verse",
          },
          TranslationPicker: {
            Trigger: "Übersetzungen wählen",
            Title: "Übersetzungen",
            Description:
              "Wählen Sie die Übersetzungen, die neben dem arabischen Text erscheinen, und ihre Reihenfolge.",
            Done: "Fertig",
            Selected: "Ihre Übersetzungen",
            OrderHint: "Die erste wird zuerst angezeigt. Zum Umsortieren ziehen.",
            Add: "{name} zu Ihren Übersetzungen hinzufügen",
            Added: "{name} wurde zu Ihren Übersetzungen hinzugefügt.",
            DragHandle: "{name} verschieben: ziehen oder die Pfeiltasten verwenden",
            MoveUp: "{name} nach oben",
            MoveDown: "{name} nach unten",
            Remove: "{name} entfernen",
            KeepOne: "Mindestens eine Übersetzung bleibt ausgewählt.",
            Moved: "{name} steht jetzt an Position {position}.",
            All: "Alle Übersetzungen",
            Search: "Übersetzungen oder Übersetzer suchen …",
            NoResults: "Keine Übersetzung passt zu Ihrer Suche.",
          },
        },
        Chapter: {
          Components: {
            Header: {
              Header: "Zur Sure",
              Description: "Die Verse, Übersetzungen und Transliterationen dieser Sure.",
            },
            TranslationIndicator: {
              Translations: "Übersetzungen",
            },
            Settings: {
              Title: "Leseeinstellungen",
              Description: "Passen Sie die Darstellung an.",
              FontFamily: "Arabische Schriftart",
              FontSize: "Arabische Schriftgröße",
              Min: "Min.",
              Max: "Max.",
              Done: "Fertig",
            },
            Translations: {
              Title: "Übersetzungen",
              Description:
                "Wählen Sie die Übersetzungen, die neben dem arabischen Text angezeigt werden sollen.",
              Done: "Fertig",
            },
            Share: {
              Title: "Sure teilen",
              Description: "Teilen Sie diese Sure mit anderen.",
              Copy: "Kopieren",
              Close: "Schließen",
            },
            VerseContainer: {
              VerseContainerHeader: {
                UtilToolButtons: {
                  AudioPlayButton: {
                    NotActiveYet: "Die Audiowiedergabe ist noch nicht verfügbar.",
                  },
                  NextChapterButton: {
                    NoNextChapter: "Sie sind bei der letzten Sure.",
                  },
                  PreviousChapterButton: {
                    NoPreviousChapter: "Sie sind bei der ersten Sure.",
                  },
                  ShareButton: {
                    Title: "Teilen",
                    Description:
                      "Teilen Sie den folgenden Text in sozialen Netzwerken oder kopieren Sie ihn in die Zwischenablage.",
                    Copy: "Text kopieren",
                    Close: "Schließen",
                    CopySuccessful: "Text kopiert. Sie können ihn in eine Nachricht oder einen Beitrag einfügen.",
                    CopyFailed: "Kopieren fehlgeschlagen. Bitte versuchen Sie es erneut.",
                    CopyLink: "Link kopieren",
                    LinkCopied: "Link kopiert. Er führt direkt zu dieser Seite.",
                  },
                  QuranConfigurationButton: {
                    Title: "Leseeinstellungen",
                    Description: "Passen Sie Darstellung und Inhalt der Koranansicht an.",
                    FontFamily: "Arabische Schriftart",
                    FontSize: "Arabische Schriftgröße",
                    Disclaimer:
                      "Die Bezeichnungen der Varianten und ihre Textgestalt stammen ausschließlich von unserem",
                    DataProvider: "Datenanbieter",
                    Done: "Fertig",
                    ViewSettings: "Anzeigeoptionen",
                    TextVariations: "Textvarianten",
                    Preview: "Vorschau",
                    ShowArabicText: "Arabischen Text anzeigen",
                    ShowArabicTextDescription: "Die arabischen Originalverse anzeigen.",
                    ShowTranslation: "Übersetzung anzeigen",
                    ShowTranslationDescription: "Die ausgewählten Übersetzungen anzeigen.",
                    ShowTransliteration: "Transliteration anzeigen",
                    ShowTransliterationDescription:
                      "Die Aussprache des arabischen Textes in lateinischer Schrift anzeigen.",
                    EnglishTransliterationFallback: "Englische Transliteration als Ersatz",
                    EnglishTransliterationFallbackDescription:
                      "Zeigt die englische Transliteration, wenn es in Ihrer Sprache keine gibt.",
                  },
                },
              },
              VerseBox: {
                NoTransliterationAvailable: "Keine deutsche Transliteration gefunden.",
                TransliterationLanguage: "Transliteration ({language})",
                VerseBoxTranslation: {
                  NoProvidedTranslation: "Für die gewählte Quelle gibt es keine Übersetzung.",
                },
              },
            },
          },
          Verse: {
            Components: {
              VerseTranslation: {
                Header: "Übersetzungen",
                Description: "Verschiedene Übersetzungen dieses Verses vergleichen.",
              },
              VerseTransliterations: {
                NoTransliterationAvailable: "Keine deutsche Transliteration gefunden.",
                TransliterationLanguage: "Transliteration ({language})",
              },
              VerseWordTable: {
                Sequence: "Nr.",
                Word: "Text",
                Root: "Wurzel(n)",
                Words: "Wort/Wörter",
                StickyToggleInfo:
                  "Fixieren, damit die Tabelle beim Scrollen der Seite sichtbar bleibt.",
              },
              UtilToolButtons: {
                NextVerseButton: {
                  NoNextVerse: "Sie sind beim letzten Vers.",
                },
                PreviousVerseButton: {
                  NoPreviousVerse: "Sie sind beim ersten Vers.",
                },
                AudioPlayButton: {
                  NotActiveYet: "Die Audiowiedergabe ist noch nicht verfügbar.",
                },
                QuranConfigurationButton: {
                  Title: "Leseeinstellungen",
                  Description: "Passen Sie Darstellung und Inhalt der Koranansicht an.",
                  FontFamily: "Arabische Schriftart",
                  FontSize: "Arabische Schriftgröße",
                  Disclaimer:
                    "Die Bezeichnungen der Varianten und ihre Textgestalt stammen ausschließlich von unserem",
                  DataProvider: "Datenanbieter",
                  Done: "Fertig",
                  ViewSettings: "Anzeigeoptionen",
                  ShowArabicText: "Arabischen Text anzeigen",
                  ShowArabicTextDescription: "Die arabischen Originalverse anzeigen.",
                  ShowTranslation: "Übersetzung anzeigen",
                  ShowTranslationDescription: "Die ausgewählten Übersetzungen anzeigen.",
                  ShowTransliteration: "Transliteration anzeigen",
                  ShowTransliterationDescription:
                    "Die Aussprache des arabischen Textes in lateinischer Schrift anzeigen.",
                },
              },
              VerseTranslationTable: {
                NoActiveTranslationsSelected: "Keine Übersetzung ausgewählt.",
                StickyToggleInfo:
                  "Fixieren, damit die Tabelle beim Scrollen der Seite sichtbar bleibt.",
                Translations: "Übersetzungen",
                ResourceTabs: "Quellen zum Vers",
                Tafsir: "Tafsir",
                TafsirComingSoon: "Tafsir folgt in Kürze.",
                Hadith: "Hadith",
                HadithLoadError: "Die Hadithe, die diesen Vers zitieren, konnten nicht geladen werden.",
                YourTranslations: "Ihre Übersetzungen",
                NoProvidedTranslation: "Diese Übersetzung enthält keinen Text für diesen Vers.",
              },
            },
          },
        },
        Root: {
          Components: {
            Header: {
              Occurrences: "Vorkommen",
              SearchPlaceholder: "Wurzeln suchen …",
              Header: "Die Wurzeln des Korans",
              Description: "",
            },
            Sort: {
              Label: "Sortieren nach",
              Occurrences: "Vorkommen",
              Alphabetical: "Alphabetisch",
              Ascending: "Aufsteigend",
              Descending: "Absteigend",
            },
          },
        },
      },
    },
    Christianity: {
      Index: {
        Eyebrow: "Christliche Gelehrsamkeit",
        Title: "Christentum",
        Description:
          "Die Heilige Schrift und die theologischen Traditionen, die um sie entstanden sind – von den Kirchenvätern bis zu den Konzilien.",
        Available: "Verfügbar",
        ComingSoon: "Demnächst",
        Open: "Öffnen",
        Sciences: {
          Bible: {
            Title: "Bibel",
            NativeTitle: "Βίβλος",
            Description: "Altes und Neues Testament in den Ursprachen, mit Übersetzungen.",
          },
          Apocrypha: {
            Title: "Apokryphen",
            NativeTitle: "Ἀπόκρυφα",
            Description: "Deuterokanonische und apokryphe Schriften.",
          },
          Exegesis: {
            Title: "Exegese",
            NativeTitle: "Ἐξήγησις",
            Description: "Bibelauslegung und Hermeneutik.",
          },
          Patristics: {
            Title: "Patristik",
            NativeTitle: "Patres Ecclesiae",
            Description: "Die Schriften der Kirchenväter.",
          },
          Councils: {
            Title: "Konzilien & Bekenntnisse",
            NativeTitle: "Σύνοδοι",
            Description: "Ökumenische Konzilien, Glaubensbekenntnisse und Bekenntnisschriften.",
          },
          Dogmatics: {
            Title: "Dogmatik",
            NativeTitle: "Θεολογία",
            Description: "Systematische Theologie und Glaubenslehre.",
          },
          CanonLaw: {
            Title: "Kirchenrecht",
            NativeTitle: "Ius Canonicum",
            Description: "Das Recht der Kirche und seine Quellen.",
          },
          Liturgy: {
            Title: "Liturgie",
            NativeTitle: "Λειτουργία",
            Description: "Gottesdienst, Riten und liturgische Texte.",
          },
          History: {
            Title: "Kirchengeschichte",
            NativeTitle: "Historia Ecclesiastica",
            Description: "Die Geschichte der Kirche.",
          },
        },
      },
    },
    Judaism: {
      Index: {
        Eyebrow: "Jüdische Gelehrsamkeit",
        Title: "Judentum",
        Description:
          "Die Hebräische Bibel und die rabbinische Literatur, die sie auslegt – von der Mischna bis zu den Responsen.",
        Available: "Verfügbar",
        ComingSoon: "Demnächst",
        Open: "Öffnen",
        Sciences: {
          Tanakh: {
            Title: "Tanach",
            NativeTitle: "תנ״ך",
            Description: "Die Hebräische Bibel: Tora, Neviim und Ketuvim.",
          },
          Mishnah: {
            Title: "Mischna",
            NativeTitle: "מִשְׁנָה",
            Description: "Die erste schriftliche Sammlung der mündlichen Tora.",
          },
          Talmud: {
            Title: "Talmud",
            NativeTitle: "תַּלְמוּד",
            Description: "Der Babylonische und der Jerusalemer Talmud.",
          },
          Midrash: {
            Title: "Midrasch",
            NativeTitle: "מִדְרָשׁ",
            Description: "Rabbinische Auslegung des Bibeltextes.",
          },
          Targum: {
            Title: "Targum",
            NativeTitle: "תַּרְגּוּם",
            Description: "Aramäische Übersetzungen der Hebräischen Bibel.",
          },
          Halakha: {
            Title: "Halacha",
            NativeTitle: "הֲלָכָה",
            Description: "Das jüdische Religionsgesetz und seine Kodifizierungen.",
          },
          Responsa: {
            Title: "Responsen",
            NativeTitle: "שו״ת",
            Description: "Rabbinische Antworten auf Rechtsfragen durch die Jahrhunderte.",
          },
          Philosophy: {
            Title: "Jüdische Philosophie",
            NativeTitle: "הגות",
            Description: "Jüdische Philosophie des Mittelalters und der Neuzeit.",
          },
          Kabbalah: {
            Title: "Kabbala",
            NativeTitle: "קַבָּלָה",
            Description: "Die jüdische Mystik und ihre klassischen Texte.",
          },
        },
      },
    },
    About: {
      WhatIsScriptium: {
        Badge: "Über das Projekt",
        Title: "Was ist Scriptium?",
        Description:
          "Scriptium ist eine Plattform, die die bedeutendsten theologischen und philosophischen Quellen der Welt sammelt, ordnet und in einer modernen, zugänglichen Form präsentiert.",
      },
      BetaWarning: {
        Title: "Hinweis zur Beta-Version",
        Description:
          "Scriptium befindet sich derzeit in der Beta-Phase. Gelegentlich können Ihnen unstimmige Daten oder unfertige Funktionen begegnen. Wenn Ihnen etwas auffällt, helfen Sie uns bitte mit einer Nachricht an",
      },
      DataSources: {
        Title: "Datenquellen",
        Description:
          "Alle Datensätze auf Scriptium und ihre Herkunft. Wir sind diesen Projekten sehr dankbar, dass sie ihre Arbeit zur Verfügung stellen.",
        Groups: {
          Quran: "Koran",
          Hadith: "Hadith & Überlieferer",
        },
        Datasets: {
          QuranText: {
            Title: "Korantext",
            Description:
              "Arabischer Text in sechs Varianten: Uthmani, einfach und ihre Fassungen minimal, plain und clean.",
          },
          QuranTranslations: {
            Title: "Koranübersetzungen",
            Description: "Übersetzungen mit ihren Übersetzern.",
          },
          QuranTransliteration: {
            Title: "Transliteration",
            Description: "Jeder Vers in lateinischer Umschrift.",
          },
          QuranWordsAndRoots: {
            Title: "Wörter und Wurzeln",
            Description: "Wort-für-Wort-Segmentierung und die arabische Wurzel jedes Wortes.",
          },
          ChapterMeanings: {
            Title: "Namen und Bedeutungen der Suren",
            Description: "Lesung und Bedeutung der Surennamen, zusammengestellt von Scriptium. Die chinesischen folgen Ma Jian.",
          },
          HadithCorpus: {
            Title: "Hadith-Korpus",
            Description:
              "Bücher, Überlieferungen, Überlieferungsketten, Bewertungen, Themen und Koranzitate, nur auf Arabisch.",
          },
          JarhTadil: {
            Title: "Jarh wa Ta'dil",
            Description: "Biografien der Überlieferer und die Urteile der Kritiker über sie, nur auf Arabisch.",
          },
        },
      },
      Contact: {
        Title: "Kontakt",
        Description:
          "Sie haben eine Frage, Feedback oder möchten mitwirken? Schreiben Sie uns direkt.",
      },
      Discord: {
        Title: "Discord-Bot",
        Description: "Lesen Sie Verse, Suren und Wurzeln mit dem Scriptium-Bot auf Ihrem eigenen Server.",
        SeeCommands: "Befehle ansehen",
      },
      Support: {
        DisabledStatus: "Noch nicht verfügbar.",
        NotActiveYet: "Noch nicht verfügbar.",
        Title: "Das Projekt unterstützen",
        Description:
          "Unterstützungsmöglichkeiten sind derzeit deaktiviert, aber wir freuen uns sehr über Ihre Bereitschaft, uns zu helfen!",
      },
      Technologies: {
        Title: "Verwendete Technologien",
        Description: "Hier finden Sie die eingesetzten Technologien. Jede Karte führt zur offiziellen Website.",
        Items: {
          NextJs: "React-Framework für das Web.",
          React: "Bibliothek für Benutzeroberflächen.",
          TypeScript: "JavaScript mit Typen.",
          TailwindCss: "CSS-Framework mit Utility-Klassen.",
          ShadcnUi: "UI-Komponenten zum Kopieren.",
          FramerMotion: "Animationsbibliothek für React.",
          MobX: "Einfaches, skalierbares State-Management.",
          NextIntl: "Mehrsprachigkeit für Next.js.",
          DotNet: "Kostenlos, offen, plattformübergreifend.",
          CSharp: "Moderne, typsichere Sprache.",
          PostgreSql: "Fortschrittliche relationale Datenbank.",
          Sqlite: "Klein, schnell, eigenständig.",
          Prisma: "ORM der nächsten Generation für Node.js und TypeScript.",
          Docker: "Virtualisierung auf Betriebssystemebene.",
          Ollama: "Führt Sprachmodelle lokal aus.",
          EsLint: "Erweiterbares Linting-Werkzeug.",
          Redis: "Datenspeicher im Arbeitsspeicher.",
          Axios: "HTTP-Client auf Promise-Basis.",
          FluentValidation: "Validierungsbibliothek für .NET.",
          LuceneNet: "Bibliothek für Suchmaschinen.",
          Scalar: "API-Referenz leicht gemacht.",
          Rust: "Schnelle, speichersichere Sprache.",
          Poise: "Discord-Bot-Framework für Rust.",
        },
      },
    },
    Developers: deDevelopers,
    Discord: deDiscord,
  },
  Terms: {
    General: {
      HomePage: "Startseite",
    },
    Islam: {
      this: "Islam",
      Quran: {
        this: "Der edle Koran",
        Chapter: {
          this: "Sure",
          Numbered: "Sure {number}",
        },
        Verse: {
          this: "Vers",
          Numbered: "Vers {number}",
        },
        Root: {
          this: "Wurzel",
        },
        TextVariations: {
          simple: "Einfach",
          simpleMinimal: "Einfach, minimal",
          simplePlain: "Einfach, schlicht",
          simpleClean: "Einfach, ohne Vokalzeichen",
          uthmani: "Uthmani",
          uthmaniMinimal: "Uthmani, minimal",
        },
      },
    },
    Labels: {
      Close: "Schließen",
      Loading: "Wird geladen",
      Breadcrumb: "Navigationspfad",
      ToggleTheme: "Farbschema wechseln",
      StickyMode: "Tabelle sichtbar halten",
      PlayAudio: "Audio abspielen",
      Share: "Teilen",
      OpenVerse: "Vers öffnen",
      PreviousChapter: "Vorherige Sure",
      NextChapter: "Nächste Sure",
      PreviousVerse: "Vorheriger Vers",
      NextVerse: "Nächster Vers",
    },
  },
  Util: {
    Components: {
      Error: deErrors,
      ThisPageIsUnderConstruction: {
        Header: "Im Aufbau",
        Description:
          "Wir arbeiten mit Hochdruck daran, diese Seite mit Leben zu füllen. Bitte schauen Sie später wieder vorbei!",
      },
    },
  },
  Metadata: deMetadata,
} as const;

export default de;
