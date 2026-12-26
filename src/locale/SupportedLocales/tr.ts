import { trMetadata } from "@/locale/SupportedLocales/Metadata/tr";
import { trHadith } from "@/locale/SupportedLocales/Hadith/tr";
import { trJarhTadil } from "@/locale/SupportedLocales/JarhTadil/tr";
import { trErrors } from "@/locale/SupportedLocales/Errors/tr";
import { trStatistics } from "@/locale/SupportedLocales/Statistics/tr";
import { trDiscord } from "@/locale/SupportedLocales/Discord/tr";
import { trDevelopers } from "@/locale/SupportedLocales/Developers/tr";
// noinspection GrazieInspectionRunner

import { SystemLanguage } from "@/locale/SystemLanguage";

export const tr: SystemLanguage = {
  Navbar: {
    Placeholder: "Arayın...",
    QuickNavigation: {
      Header: "Hızlı Gezinti",
      Description:
        "Sure ve ayet numaralarını kullanarak doğrudan erişim sağlayın.",
      ValidSeparators: "Geçerli Ayırıcılar:",
      ExampleDescriptions: {
        Header: "Örnekler",
        SurahVerse: "{surah}. sure, {verse}. ayet",
        GoesToSurah: "{surah}. sureye gider",
        WarningDescription:
          "Sure adıyla da arayabilirsiniz, örneğin: Bakara 255.",
      },
      MobileHamburgerButton: {
        Title: "Menü",
        Language: "Sistem Dili",
        Resources: "Kaynaklar",
        Appearance: "Görünüm",
        Explore: "Keşfet",
        Home: "Ana sayfa",
        Light: "Açık",
        Dark: "Koyu",
        Soon: "Yakında",
      },
      MobileSearchModal: {
        SearchInputPlaceholder: "Ara...",
        PressEnterToNavigateDirectly: "Enter tuşuna basın.",
        IfThisPersistContactUs: "Bu durum devam ederse, bize ulaşın.",
        NoResultsFound: "Sonuç bulunamadı.",
        TryAdjustingYourSearch: "Aramayı değiştirerek tekrar deneyin.",
        Translations: "Mealler",
        Roots: "Kökler",
        Local: "Diliniz",
        Back: "Geri",
        Clear: "Temizle",
        Close: "Kapat",
        Navigate: "Gezin",
        Select: "Seç",
        Errors: {
          InvalidReference: "Böyle bir sure veya ayet yok",
          InvalidQuery: "Bu metin aranamıyor",
          Failure: "Arama başarısız oldu. Lütfen daha sonra tekrar deneyin.",
        },
      },
    },
    Configuration: {
      Header: "Arama Ayarları",
      Apply: "Uygula",
      SearchAlgorithms: {
        TranslationSearch: {
          Header: "Meal Araması",
          Description: "Kelime veya cümle bazlı mealler içinde arama yapın.",
          Configuration: {
            Methodology: {
              Header: "Arama Metodolojisi",
              SearchPreference: {
                MatchSearch: {
                  Header: "Tam Eşleşme",
                  Description:
                    "Girdiğiniz kelimelerin tam olarak geçtiği sonuçları gösterir.",
                },
                SemanticSearch: {
                  Header: "Anlamsal Arama",
                  Description:
                    "Kelimelerin anlamdaşlarını ve bağlamını dikkate alarak arama yapar.",
                },
              },
              ResultConfigs: {
                Header: "Sonuç Yapılandırması",
                EmphasizeMatches: {
                  Header: "Eşleşmeleri Vurgula",
                  Description:
                    "Arama terimlerini sonuçlar içinde belirginleştirir.",
                },
                FilterDuplicates: {
                  Header: "Tekrarları Filtrele",
                  Description: "Benzer sonuçların tekrar etmesini engeller.",
                },
              },
            },
          },
        },
        RootSearch: {
          Header: "Kök Araması",
          Description: "Kelimelerin Arapça köklerine göre arama yapın.",
        },
      },
      Back: "Geri",
    },
    Buttons: {
      LanguageChange: {
        Header: "Dil Değiştir",
        Description: "Uygulama dilini seçin.",
        AiNotice: "Çeviriler yapay zekâ tarafından yapılmaktadır, hatalı olabilir.",
      },
      Documentation: {
        About: {
          Header: "Hakkında",
          Description: "Scriptium projesi hakkında bilgi edinin.",
        },
        Discord: {
          Header: "Discord",
          Description: "Botumuz ve komutları.",
        },
        ForDevelopers: {
          Header: "Geliştiriciler İçin",
          Description: "API ve dökümantasyon detayları.",
        },
        Header: "Hakkında ve belgeler",
      },
      Statistics: "İstatistikler",
    },
  },
  Footer: {
    AllRightsReserved: "Tüm hakları saklıdır.",
    Email: "E-posta",
  },
  Tooltip: {
    Platform: {
      NotActive: "Henüz aktif değil.",
    },
  },
  Pages: {
    Statistics: trStatistics,
    Home: {
      HeroSubtitle: "Evrensel teoloji kütüphanesi.",
      Eyebrow: "Açık teoloji kütüphanesi",
      CollectionTitle: "Gelenekler",
      CollectionDescription:
        "Kutsal metinlerini ve ilmi mirasını keşfetmek için bir gelenek seçin.",
      Explore: "Keşfet",
      ComingSoon: "Yakında",
      QuickAccess: "Hızlı erişim",
      QuickLinks: {
        Quran: "Kur'an",
        Bible: "Kitab-ı Mukaddes",
        Tanakh: "Tanah",
      },
      IslamCard: {
        Title: "İslam",
        NativeTitle: "الإسلام",
        Description:
          "Kur'an-ı Kerim ve klasik İslami ilimler: tefsir, hadis, fıkıh, kelam ve dahası.",
      },
      ChristianityCard: {
        Title: "Hristiyanlık",
        NativeTitle: "Χριστιανισμός",
        Description: "Eski ve Yeni Ahit, karşılaştırmalı çeviri analiziyle.",
      },
      JudaismCard: {
        Title: "Yahudilik",
        NativeTitle: "יהדות",
        Description:
          "Tevrat ve İbranice kutsal metinler, dillerarası araçlarla.",
      },
      HinduismCard: {
        Title: "Hinduizm",
        SanskritTitle: "Sanatana Dharma",
        Description:
          "Vedik metinler, Upanişadlar ve antik Sanskrit kaynaklarının felsefi analizi.",
      },
      BuddhismCard: {
        Title: "Budizm",
        PaliTitle: "Buddhadharma",
        Description:
          "Pali Külliyatı, Sutralar ve aydınlanma yolunun temel öğretilerinin incelenmesi.",
      },
      Messages: {
        DatabaseIncapability:
          "Veritabanlarımız henüz bu kitap için yeterli kapasiteye sahip değil. Kullanıcılarımıza sunabileceğimiz veriler için sürekli araştırmalarımıza devam ediyoruz.",
      },
    },
    Islam: {
      Index: {
        Eyebrow: "İslami ilimler",
        Title: "İslam",
        Description:
          "Kur'an-ı Kerim ve onun etrafında gelişen klasik ilimler: tefsirden hadis tenkidine, fıkıhtan kelama.",
        Available: "Erişilebilir",
        ComingSoon: "Yakında",
        Open: "Aç",
        Sciences: {
          Quran: {
            Title: "Kur'an-ı Kerim",
            NativeTitle: "القرآن الكريم",
            Description:
              "Arapça metin, mealler, kelime kelime analiz ve kök araması.",
          },
          Tafsir: {
            Title: "Tefsir",
            NativeTitle: "التفسير",
            Description: "Kur'an'ın klasik ve modern tefsirleri.",
          },
          Hadith: {
            Title: "Hadis",
            NativeTitle: "الحديث",
            Description: "Hz. Muhammed'e ve sahabeye nispet edilen rivayetler, ravi zincirleriyle birlikte.",
          },
          JarhTadil: {
            Title: "Cerh ve Ta'dil",
            NativeTitle: "الجرح والتعديل",
            Description:
              "Ravi tenkidi: hadis ravilerinin güvenilirliğinin değerlendirilmesi.",
          },
          Fiqh: {
            Title: "Fıkıh",
            NativeTitle: "الفقه",
            Description: "Mezhepler boyunca İslam hukuku.",
          },
          Usul: {
            Title: "Fıkıh Usulü",
            NativeTitle: "أصول الفقه",
            Description: "Hukuki çıkarımın ilke ve yöntemleri.",
          },
          Kalam: {
            Title: "Kelam",
            NativeTitle: "علم الكلام",
            Description: "Sistematik teoloji ve ekolleri.",
          },
          Sirah: {
            Title: "Siyer",
            NativeTitle: "السيرة النبوية",
            Description: "Hz. Muhammed'in hayatı.",
          },
          Tasawwuf: {
            Title: "Tasavvuf",
            NativeTitle: "التصوف",
            Description: "İslam maneviyatı ve klasik literatürü.",
          },
        },
      },
      Hadith: trHadith,
      JarhTadil: trJarhTadil,
      Quran: {
        Components: {
          Header: {
            FilterPlaceholder: "İsim, anlam veya numaraya göre filtrele…",
            Header: "Sureler",
            Description: "Bir sure seçin.",
          },
          ChapterCard: {
            Verses: "Ayet",
          },
          TranslationPicker: {
            Trigger: "Mealleri seç",
            Title: "Mealler",
            Description:
              "Arapça metnin yanında hangi meallerin, hangi sırayla görüneceğini seçin.",
            Done: "Bitti",
            Selected: "Seçtiğiniz mealler",
            OrderHint: "İlk sıradaki en önce gösterilir. Sıralamak için sürükleyin.",
            Add: "{name} mealini seçtiklerinize ekle",
            Added: "{name} seçtiğiniz çevirilere eklendi.",
            DragHandle: "{name} mealini taşı: sürükleyin veya ok tuşlarını kullanın",
            MoveUp: "{name} mealini yukarı taşı",
            MoveDown: "{name} mealini aşağı taşı",
            Remove: "{name} mealini kaldır",
            KeepOne: "En az bir meal seçili kalmalı.",
            Moved: "{name} {position}. sıraya taşındı.",
            All: "Tüm mealler",
            Search: "Meal veya çevirmen ara…",
            NoResults: "Aramanızla eşleşen meal yok.",
          },
        },
        Chapter: {
          Components: {
            Header: {
              Header: "Sure Detayları",
              Description:
                "Bu surenin ayetlerini, meallerini ve okunuşlarını inceleyin.",
            },
            TranslationIndicator: {
              Translations: "Meal",
            },
            Settings: {
              Title: "Okuma Ayarları",
              Description: "Okuma deneyiminizi kişiselleştirin.",
              FontFamily: "Arapça Yazı Tipi",
              FontSize: "Arapça Yazı Boyutu",
              Min: "Min",
              Max: "Maks",
              Done: "Bitti",
            },
            Translations: {
              Title: "Mealler",
              Description:
                "Arapça metnin yanında görüntülemek istediğiniz mealleri seçin.",
              Done: "Bitti",
            },
            Share: {
              Title: "Sureyi Paylaş",
              Description: "Bu sureyi başkalarıyla paylaşın.",
              Copy: "Kopyala",
              Close: "Kapat",
            },
            VerseContainer: {
              VerseContainerHeader: {
                UtilToolButtons: {
                  AudioPlayButton: {
                    NotActiveYet: "Sesli dinleme henüz aktif değil.",
                  },
                  NextChapterButton: {
                    NoNextChapter: "Son suredesiniz.",
                  },
                  PreviousChapterButton: {
                    NoPreviousChapter: "İlk suredesiniz.",
                  },
                  ShareButton: {
                    Title: "Paylaş",
                    Description:
                      "Aşağıdaki metni sosyal medya aracılığıyla paylaşın veya panoya kopyalayın.",
                    Copy: "Metni kopyala",
                    Close: "Kapat",
                    CopySuccessful: "Metin kopyalandı. Mesajınıza veya gönderinize yapıştırabilirsiniz.",
                    CopyFailed: "Kopyalanamadı. Lütfen tekrar deneyin.",
                    CopyLink: "Bağlantıyı kopyala",
                    LinkCopied: "Bağlantı kopyalandı. Açan herkes doğrudan bu sayfaya gelir.",
                  },
                  QuranConfigurationButton: {
                    Title: "Okuma Ayarları",
                    Description:
                      "Kur'an görünümünün tarzını ve içeriğini kişiselleştirin.",
                    FontFamily: "Arapça Yazı Tipi",
                    FontSize: "Arapça Yazı Boyutu",
                    Disclaimer:
                      "Varyasyon isimleri ve metin yapılarının hangi kuruluşlar tarafından sağlandığını incelemek için tıklayın:",
                    DataProvider: "Veri Sağlayıcıları",
                    Done: "Bitti",
                    ViewSettings: "Görünüm Seçenekleri",
                    TextVariations: "Metin Varyasyonları",
                    Preview: "Önizleme",
                    ShowArabicText: "Arapça Metni Göster",
                    ShowArabicTextDescription:
                      "Orijinal Arapça ayetleri görüntüler.",
                    ShowTranslation: "Meali Göster",
                    ShowTranslationDescription: "Seçili mealleri görüntüler.",
                    ShowTransliteration: "Transliterasyonu Göster",
                    ShowTransliterationDescription:
                      "Arapça metnin Latin harfleriyle okunuşunu görüntüler.",
                    EnglishTransliterationFallback: "İngilizce Transliterasyonu Kullan",
                    EnglishTransliterationFallbackDescription:
                      "Dilinizde transliterasyon yoksa İngilizcesini gösterir.",
                  },
                },
              },
              VerseBox: {
                NoTransliterationAvailable: "Türkçe transliterasyon bulunamadı.",
                TransliterationLanguage: "{language} transliterasyon",
                VerseBoxTranslation: {
                  NoProvidedTranslation: "Seçili kaynak için meal bulunamadı.",
                },
              },
            },
          },
          Verse: {
            Components: {
              VerseTranslation: {
                Header: "Mealler",
                Description: "Bu ayet için farklı mealleri karşılaştırın.",
              },
              VerseTransliterations: {
                NoTransliterationAvailable: "Türkçe transliterasyon bulunamadı.",
                TransliterationLanguage: "{language} transliterasyon",
              },
              VerseWordTable: {
                Sequence: "Sıra",
                Word: "Kelime",
                Root: "Kök",
                Words: "Kelimeler",
                StickyToggleInfo:
                  "Sayfayı kaydırırken bu tablonun ekranda sabit kalması için bu ayarı açın.",
              },
              UtilToolButtons: {
                NextVerseButton: {
                  NoNextVerse: "Son ayettesiniz.",
                },
                PreviousVerseButton: {
                  NoPreviousVerse: "İlk ayettesiniz.",
                },
                AudioPlayButton: {
                  NotActiveYet: "Sesli dinleme henüz aktif değil.",
                },
                QuranConfigurationButton: {
                  Title: "Okuma Ayarları",
                  Description:
                    "Kur'an görünümünün tarzını ve içeriğini kişiselleştirin.",
                  FontFamily: "Arapça Yazı Tipi",
                  FontSize: "Arapça Yazı Boyutu",
                  Disclaimer:
                    "Varyasyon isimleri ve metin yapılarının hangi kuruluşlar tarafından sağlandığını incelemek için tıklayın:",
                  DataProvider: "Veri Sağlayıcıları",
                  Done: "Bitti",
                  ViewSettings: "Görünüm Seçenekleri",
                  ShowArabicText: "Arapça Metni Göster",
                  ShowArabicTextDescription:
                    "Orijinal Arapça ayetleri görüntüler.",
                  ShowTranslation: "Meali Göster",
                  ShowTranslationDescription: "Seçili mealleri görüntüler.",
                  ShowTransliteration: "Transliterasyonu Göster",
                  ShowTransliterationDescription:
                    "Arapça metnin Latin harfleriyle okunuşunu görüntüler.",
                },
              },
              VerseTranslationTable: {
                NoActiveTranslationsSelected: "Bir çeviri seçmediniz.",
                StickyToggleInfo:
                  "Sayfayı kaydırırken bu tablonun ekranda sabit kalması için bu ayarı açın.",
                Translations: "Çeviriler",
                ResourceTabs: "Ayet kaynakları",
                Tafsir: "Tefsir",
                TafsirComingSoon: "Tefsir yakında eklenecek.",
                Hadith: "Hadis",
                HadithLoadError: "Bu ayeti alıntılayan hadisler yüklenemedi.",
                YourTranslations: "Seçtiğiniz çeviriler",
                NoProvidedTranslation: "Bu çeviride bu ayetin metni yok.",
              },
            },
          },
        },
        Root: {
          Components: {
            Header: {
              Occurrences: "Tekrar",
              SearchPlaceholder: "Kök ara…",
              Header: "Kökler",
              Description: "",
            },
            Sort: {
              Label: "Sırala",
              Occurrences: "Tekrar sayısı",
              Alphabetical: "Alfabetik",
              Ascending: "Artan",
              Descending: "Azalan",
            },
          },
        },
      },
    },
    Christianity: {
      Index: {
        Eyebrow: "Hristiyan ilahiyatı",
        Title: "Hristiyanlık",
        Description:
          "Kutsal metin ve onun etrafında gelişen teolojik gelenekler: Kilise Babalarından konsillere.",
        Available: "Erişilebilir",
        ComingSoon: "Yakında",
        Open: "Aç",
        Sciences: {
          Bible: {
            Title: "Kitab-ı Mukaddes",
            NativeTitle: "Βίβλος",
            Description: "Asıl dillerinde Eski ve Yeni Ahit, çevirileriyle.",
          },
          Apocrypha: {
            Title: "Apokrif",
            NativeTitle: "Ἀπόκρυφα",
            Description: "Deuterokanonik ve apokrif yazılar.",
          },
          Exegesis: {
            Title: "Egzegez",
            NativeTitle: "Ἐξήγησις",
            Description: "Kitab-ı Mukaddes yorumu ve hermenötik.",
          },
          Patristics: {
            Title: "Patristik",
            NativeTitle: "Patres Ecclesiae",
            Description: "Kilise Babalarının yazıları.",
          },
          Councils: {
            Title: "Konsiller ve İnanç Bildirgeleri",
            NativeTitle: "Σύνοδοι",
            Description:
              "Ekümenik konsiller, inanç bildirgeleri ve itikatnameler.",
          },
          Dogmatics: {
            Title: "Dogmatik",
            NativeTitle: "Θεολογία",
            Description: "Sistematik teoloji ve doktrin.",
          },
          CanonLaw: {
            Title: "Kanon Hukuku",
            NativeTitle: "Ius Canonicum",
            Description: "Kilise hukuku ve kaynakları.",
          },
          Liturgy: {
            Title: "Litürji",
            NativeTitle: "Λειτουργία",
            Description: "İbadet, ayinler ve litürjik metinler.",
          },
          History: {
            Title: "Kilise Tarihi",
            NativeTitle: "Historia Ecclesiastica",
            Description: "Kilisenin tarihi.",
          },
        },
      },
    },
    Judaism: {
      Index: {
        Eyebrow: "Yahudi ilmi mirası",
        Title: "Yahudilik",
        Description:
          "İbranice Kitab-ı Mukaddes ve onu yorumlayan rabbani literatür: Mişna'dan responsa'ya.",
        Available: "Erişilebilir",
        ComingSoon: "Yakında",
        Open: "Aç",
        Sciences: {
          Tanakh: {
            Title: "Tanah",
            NativeTitle: "תנ״ך",
            Description: "İbranice Kitab-ı Mukaddes: Tora, Neviim ve Ketuvim.",
          },
          Mishnah: {
            Title: "Mişna",
            NativeTitle: "מִשְׁנָה",
            Description: "Sözlü Tora'nın ilk yazılı derlemesi.",
          },
          Talmud: {
            Title: "Talmud",
            NativeTitle: "תַּלְמוּד",
            Description: "Babil ve Kudüs Talmudları.",
          },
          Midrash: {
            Title: "Midraş",
            NativeTitle: "מִדְרָשׁ",
            Description: "Kutsal metnin rabbani yorumu.",
          },
          Targum: {
            Title: "Targum",
            NativeTitle: "תַּרְגּוּם",
            Description: "İbranice Kitab-ı Mukaddes'in Aramice çevirileri.",
          },
          Halakha: {
            Title: "Halaha",
            NativeTitle: "הֲלָכָה",
            Description: "Yahudi hukuku ve kodifikasyonları.",
          },
          Responsa: {
            Title: "Responsa",
            NativeTitle: "שו״ת",
            Description:
              "Yüzyıllar boyunca hukuki sorulara verilen rabbani cevaplar.",
          },
          Philosophy: {
            Title: "Yahudi Felsefesi",
            NativeTitle: "הגות",
            Description: "Orta Çağ ve modern Yahudi felsefesi.",
          },
          Kabbalah: {
            Title: "Kabala",
            NativeTitle: "קַבָּלָה",
            Description: "Yahudi mistisizmi ve klasik metinleri.",
          },
        },
      },
    },
    About: {
      WhatIsScriptium: {
        Badge: "Proje Hakkında",
        Title: "Scriptium Nedir?",
        Description:
          "Scriptium, dünyanın en derin teolojik ve felsefi kaynaklarını modern ve erişilebilir bir formatta toplamak, yapılandırmak ve sunmak için oluşturulmuş özel bir platformdur.",
      },
      BetaWarning: {
        Title: "Beta Sürümü Uyarısı",
        Description:
          "Scriptium şu anda Beta aşamasındadır. Zaman zaman tutarsız verilerle veya eksik özelliklerle karşılaşabilirsiniz. Herhangi bir sorun fark ederseniz, lütfen bize bildirin: ",
      },
      DataSources: {
        Title: "Veri Kaynakları",
        Description:
          "Scriptium'daki her veri kümesi ve nereden geldiği. Çalışmalarını erişilebilir kıldıkları için bu projelere içtenlikle teşekkür ederiz.",
        Groups: {
          Quran: "Kur'an",
          Hadith: "Hadis ve Raviler",
        },
        Datasets: {
          QuranText: {
            Title: "Kur'an metni",
            Description:
              "Altı varyantta Arapça metin: Osmanî, sade ve bunların minimal/düz/temiz baskıları.",
          },
          QuranTranslations: {
            Title: "Kur'an mealleri",
            Description:
              "Mütercimleriyle birlikte meal baskıları.",
          },
          QuranTransliteration: {
            Title: "Transliterasyon",
            Description:
              "Her ayetin Latin harfleriyle okunuşu.",
          },
          QuranWordsAndRoots: {
            Title: "Kelimeler ve kökler",
            Description:
              "Kelime kelime ayrıştırma ve her kelimenin Arapça kökü.",
          },
          ChapterMeanings: {
            Title: "Sure adları ve anlamları",
            Description:
              "Scriptium tarafından derlenen sure adlarının okunuşları ve anlamları. Çinceleri Ma Jian mealine dayanır.",
          },
          HadithCorpus: {
            Title: "Hadis külliyatı",
            Description:
              "Kitaplar, rivayetler, senedler, hükümler, konular ve Kur'an alıntıları; yalnızca Arapça.",
          },
          JarhTadil: {
            Title: "Cerh ve ta'dil",
            Description:
              "Ravi biyografileri ve münekkitlerin onlar hakkındaki sözleri; yalnızca Arapça.",
          },
        },
      },
      Contact: {
        Title: "İletişim",
        Description:
          "Bir sorunuz, geri bildiriminiz mi var veya katkıda bulunmak mı istiyorsunuz? Bize doğrudan ulaşın.",
      },
      Discord: {
        Title: "Discord Botu",
        Description:
          "Scriptium botuyla ayetleri, sureleri ve kökleri kendi sunucunuzda okuyun.",
        SeeCommands: "Komutları gör",
      },
      Support: {
        DisabledStatus: "Devre Dışı",
        NotActiveYet: "Aktif değil.",
        Title: "Projeyi Destekle",
        Description:
          "Bağış ve destek seçenekleri şu anda devre dışıdır, ancak bizi destekleme isteğinizi takdir ediyoruz!",
      },
      Technologies: {
        Title: "Kullanılan Teknolojiler",
        Description: "Projede kullanılan teknolojiler aşağıdadır. Her kart, teknolojinin resmî sitesine gider.",
        Items: {
          NextJs: "Web için React çatısı.",
          React: "Kullanıcı arayüzü kütüphanesi.",
          TypeScript: "Tip denetimli JavaScript.",
          TailwindCss: "Hazır sınıflarla çalışan CSS çatısı.",
          ShadcnUi: "Kopyalanıp kullanılan arayüz bileşenleri.",
          FramerMotion: "React için animasyon kütüphanesi.",
          MobX: "Basit ve ölçeklenebilir durum yönetimi.",
          NextIntl: "Next.js için çok dillilik.",
          DotNet: "Ücretsiz, açık kaynaklı, her platformda.",
          CSharp: "Modern ve tip güvenli dil.",
          PostgreSql: "Gelişmiş ilişkisel veritabanı.",
          Sqlite: "Küçük, hızlı, tek dosyalık veritabanı.",
          Prisma: "Node.js ve TypeScript için yeni nesil ORM.",
          Docker: "İşletim sistemi düzeyinde sanallaştırma.",
          Ollama: "Dil modellerini yerelde çalıştırır.",
          EsLint: "Eklentilerle genişleyen kod denetleyici.",
          Redis: "Bellek içi veri deposu.",
          Axios: "Promise tabanlı HTTP istemcisi.",
          FluentValidation: ".NET için doğrulama kütüphanesi.",
          LuceneNet: "Arama motoru kütüphanesi.",
          Scalar: "Kolay API dokümantasyonu.",
          Rust: "Hızlı ve bellek güvenli dil.",
          Poise: "Rust için Discord bot çatısı.",
        },
      },
    },
    Developers: trDevelopers,
    Discord: trDiscord,
  },
  Terms: {
    General: {
      HomePage: "Ana Sayfa",
    },
    Islam: {
      this: "İslam",
      Quran: {
        this: "Kur'an",
        Chapter: {
          this: "Sure",
          Numbered: "{number}. Sure",
        },
        Verse: {
          this: "Ayet",
          Numbered: "{number}. Ayet",
        },
        Root: {
          this: "Kök",
        },
        TextVariations: {
          simple: "İmlaî",
          simpleMinimal: "İmlaî, az harekeli",
          simplePlain: "İmlaî, yalın",
          simpleClean: "İmlaî, harekesiz",
          uthmani: "Osmanî",
          uthmaniMinimal: "Osmanî, az harekeli",
        },
      },
    },
    Labels: {
      Close: "Kapat",
      Loading: "Yükleniyor",
      Breadcrumb: "Sayfa yolu",
      ToggleTheme: "Temayı değiştir",
      StickyMode: "Tabloyu ekranda sabit tut",
      PlayAudio: "Sesi çal",
      Share: "Paylaş",
      OpenVerse: "Ayeti aç",
      PreviousChapter: "Önceki sure",
      NextChapter: "Sonraki sure",
      PreviousVerse: "Önceki ayet",
      NextVerse: "Sonraki ayet",
    },
  },
  Util: {
    Components: {
      Error: trErrors,
      ThisPageIsUnderConstruction: {
        Header: "Yapım Aşamasında",
        Description:
          "Bu sayfayı hayata geçirmek için yoğun bir şekilde çalışıyoruz. Lütfen daha sonra tekrar kontrol edin!",
      },
    },
  },
  Metadata: trMetadata,
} as const;

export default tr;
