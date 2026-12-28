import { zhMetadata } from "@/locale/SupportedLocales/Metadata/zh";
import { zhHadith } from "@/locale/SupportedLocales/Hadith/zh";
import { zhJarhTadil } from "@/locale/SupportedLocales/JarhTadil/zh";
import { zhErrors } from "@/locale/SupportedLocales/Errors/zh";
import { zhStatistics } from "@/locale/SupportedLocales/Statistics/zh";
import { zhDiscord } from "@/locale/SupportedLocales/Discord/zh";
import { zhDevelopers } from "@/locale/SupportedLocales/Developers/zh";
import { SystemLanguage } from "@/locale/SystemLanguage";

export const zh: SystemLanguage = {
  Navbar: {
    Placeholder: "搜索…",
    QuickNavigation: {
      Header: "快速跳转",
      Description: "输入章号和节号，直接打开。",
      ValidSeparators: "可用的分隔符：",
      ExampleDescriptions: {
        Header: "示例",
        SurahVerse: "第 {surah} 章第 {verse} 节",
        GoesToSurah: "跳转到第 {surah} 章",
        WarningDescription: "也可以按章名搜索，例如：黄牛 255。",
      },
      MobileHamburgerButton: {
        Title: "菜单",
        Language: "语言",
        Resources: "资源",
        Appearance: "外观",
        Explore: "探索",
        Home: "首页",
        Light: "浅色",
        Dark: "深色",
        Soon: "即将推出",
      },
      MobileSearchModal: {
        SearchInputPlaceholder: "搜索…",
        PressEnterToNavigateDirectly: "点击直接前往",
        IfThisPersistContactUs: "如果问题持续，请联系我们",
        NoResultsFound: "未找到结果",
        TryAdjustingYourSearch: "请尝试换个关键词",
        Translations: "译本",
        Roots: "词根",
        Local: "您的语言",
        Back: "返回",
        Clear: "清除",
        Close: "关闭",
        Navigate: "移动",
        Select: "选择",
        Errors: {
          InvalidReference: "没有这一章或这一节",
          InvalidQuery: "无法搜索此文本",
          Failure: "搜索失败，请稍后再试。",
        },
      },
    },
    Configuration: {
      Header: "搜索设置",
      Apply: "应用",
      SearchAlgorithms: {
        TranslationSearch: {
          Header: "译文搜索",
          Description: "按词语或短语在译文中搜索。",
          Configuration: {
            Methodology: {
              Header: "搜索方式",
              SearchPreference: {
                MatchSearch: {
                  Header: "精确匹配",
                  Description: "只显示与关键词完全一致的结果。",
                },
                SemanticSearch: {
                  Header: "语义搜索",
                  Description: "结合同义词和上下文进行搜索。",
                },
              },
              ResultConfigs: {
                Header: "结果设置",
                EmphasizeMatches: {
                  Header: "高亮匹配",
                  Description: "在结果中突出显示搜索词。",
                },
                FilterDuplicates: {
                  Header: "过滤重复",
                  Description: "避免出现重复的相似结果。",
                },
              },
            },
          },
        },
        RootSearch: {
          Header: "词根搜索（尚未开放）",
          Description: "按阿拉伯文词根搜索。",
        },
      },
      Back: "返回",
    },
    Buttons: {
      LanguageChange: {
        Header: "切换语言",
        Description: "选择界面语言。",
        AiNotice: "界面译文由 AI 生成，可能存在错误。",
      },
      Documentation: {
        About: {
          Header: "关于",
          Description: "进一步了解 Scriptium 项目。",
        },
        Discord: {
          Header: "Discord",
          Description: "我们的机器人及其命令。",
        },
        ForDevelopers: {
          Header: "开发者",
          Description: "API 与文档。",
        },
        Header: "关于与文档",
      },
      Statistics: "统计",
    },
  },
  Footer: {
    AllRightsReserved: "保留所有权利。",
    Email: "电子邮件",
  },
  Tooltip: {
    Platform: {
      NotActive: "尚未开放。",
    },
  },
  Pages: {
    Statistics: zhStatistics,
    Home: {
      HeroSubtitle: "神学图书馆。",
      Eyebrow: "开放的神学图书馆",
      CollectionTitle: "宗教传统",
      CollectionDescription: "选择一个宗教传统，探索它的经典与学术。",
      Explore: "探索",
      ComingSoon: "即将推出",
      QuickAccess: "快速入口",
      QuickLinks: {
        Quran: "尊贵的古兰经",
        Bible: "圣经",
        Tanakh: "塔纳赫",
      },
      IslamCard: {
        Title: "伊斯兰教",
        NativeTitle: "الإسلام",
        Description: "古兰经与古典伊斯兰学科：经注学、圣训学、教法学、认主学等。",
      },
      ChristianityCard: {
        Title: "基督教",
        NativeTitle: "Χριστιανισμός",
        Description: "旧约与新约，附译本比较分析。",
      },
      JudaismCard: {
        Title: "犹太教",
        NativeTitle: "יהדות",
        Description: "妥拉与希伯来经卷，附跨语言研究工具。",
      },
      HinduismCard: {
        Title: "印度教",
        SanskritTitle: "Sanatana Dharma",
        Description: "吠陀、奥义书，以及对古代梵文经典的哲学分析。",
      },
      BuddhismCard: {
        Title: "佛教",
        PaliTitle: "Buddhadharma",
        Description: "巴利三藏、佛经，以及觉悟之道的核心教义。",
      },
      Messages: {
        DatabaseIncapability: "我们的数据库目前还不足以支持这部典籍。我们正在不断寻找可以提供给读者的数据。",
      },
    },
    Islam: {
      Index: {
        Eyebrow: "伊斯兰学科",
        Title: "伊斯兰教",
        Description: "古兰经以及围绕它形成的古典学科，从经注、圣训评判到教法与认主学。",
        Available: "已开放",
        ComingSoon: "即将推出",
        Open: "打开",
        Sciences: {
          Quran: {
            Title: "尊贵的古兰经",
            NativeTitle: "القرآن الكريم",
            Description: "阿拉伯文原文、译本、逐词分析与词根搜索。",
          },
          Tafsir: {
            Title: "经注学",
            NativeTitle: "التفسير",
            Description: "古典与现代的古兰经注释。",
          },
          Hadith: {
            Title: "圣训",
            NativeTitle: "الحديث",
            Description: "归于穆罕默德及其弟子的传述，附各自的传述系统。",
          },
          JarhTadil: {
            Title: "传述人褒贬学",
            NativeTitle: "الجرح والتعديل",
            Description: "传述人评判：考察圣训传述人的可靠程度。",
          },
          Fiqh: {
            Title: "教法学",
            NativeTitle: "الفقه",
            Description: "各教法学派的伊斯兰教法。",
          },
          Usul: {
            Title: "法源学",
            NativeTitle: "أصول الفقه",
            Description: "教法推理的原则与方法。",
          },
          Kalam: {
            Title: "认主学",
            NativeTitle: "علم الكلام",
            Description: "系统神学及其各个学派。",
          },
          Sirah: {
            Title: "先知传记",
            NativeTitle: "السيرة النبوية",
            Description: "先知穆罕默德的生平。",
          },
          Tasawwuf: {
            Title: "苏菲学",
            NativeTitle: "التصوف",
            Description: "伊斯兰灵修及其古典文献。",
          },
        },
      },
      Hadith: zhHadith,
      JarhTadil: zhJarhTadil,
      Quran: {
        Components: {
          Header: {
            FilterPlaceholder: "按名称、含义或编号筛选…",
            Header: "古兰经各章",
            Description: "在下方选择一章开始阅读。",
          },
          ChapterCard: {
            Verses: "节",
          },
          TranslationPicker: {
            Trigger: "选择译本",
            Title: "译本",
            Description: "选择与阿拉伯文原文一同显示的译本及其排列顺序。",
            Done: "完成",
            Selected: "已选译本",
            OrderHint: "排在第一位的最先显示。拖动可调整顺序。",
            Add: "将{name}添加到已选译本",
            Added: "{name}已添加到已选译本。",
            DragHandle: "移动{name}：拖动，或使用方向键",
            MoveUp: "将{name}上移",
            MoveDown: "将{name}下移",
            Remove: "移除{name}",
            KeepOne: "至少需要保留一个译本。",
            Moved: "{name}已移至第 {position} 位。",
            All: "全部译本",
            Search: "搜索译本或译者…",
            NoResults: "没有符合搜索条件的译本。",
          },
        },
        Chapter: {
          Components: {
            Header: {
              Header: "本章详情",
              Description: "浏览本章的经文、译本和音译。",
            },
            TranslationIndicator: {
              Translations: "译本",
            },
            Settings: {
              Title: "阅读设置",
              Description: "按自己的习惯调整阅读界面。",
              FontFamily: "阿拉伯文字体",
              FontSize: "阿拉伯文字号",
              Min: "最小",
              Max: "最大",
              Done: "完成",
            },
            Translations: {
              Title: "译本",
              Description: "选择要与阿拉伯文原文一同显示的译本。",
              Done: "完成",
            },
            Share: {
              Title: "分享本章",
              Description: "与他人分享这一章。",
              Copy: "复制",
              Close: "关闭",
            },
            VerseContainer: {
              VerseContainerHeader: {
                UtilToolButtons: {
                  AudioPlayButton: {
                    NotActiveYet: "音频播放暂未开放。",
                  },
                  NextChapterButton: {
                    NoNextChapter: "这已是最后一章。",
                  },
                  PreviousChapterButton: {
                    NoPreviousChapter: "这已是第一章。",
                  },
                  ShareButton: {
                    Title: "分享",
                    Description: "通过社交媒体分享下面的文字，或将其复制到剪贴板。",
                    Copy: "复制文本",
                    Close: "关闭",
                    CopySuccessful: "文本已复制，可直接粘贴到消息或帖子中。",
                    CopyFailed: "复制失败，请重试。",
                    CopyLink: "复制链接",
                    LinkCopied: "链接已复制，打开即可直达本页。",
                  },
                  QuranConfigurationButton: {
                    Title: "阅读设置",
                    Description: "调整古兰经页面的外观和显示内容。",
                    FontFamily: "阿拉伯文字体",
                    FontSize: "阿拉伯文字号",
                    Disclaimer: "各文本变体的名称及其文本结构，均由以下机构提供和分类：",
                    DataProvider: "数据提供方",
                    Done: "完成",
                    ViewSettings: "显示选项",
                    TextVariations: "文本变体",
                    Preview: "预览",
                    ShowArabicText: "显示阿拉伯文",
                    ShowArabicTextDescription: "显示阿拉伯文原文经文。",
                    ShowTranslation: "显示译文",
                    ShowTranslationDescription: "显示所选译本。",
                    ShowTransliteration: "显示音译",
                    ShowTransliterationDescription: "以拉丁字母显示阿拉伯文的读音。",
                    EnglishTransliterationFallback: "以英文音译代替",
                    EnglishTransliterationFallbackDescription: "没有您所用语言的音译时，显示英文音译。",
                  },
                },
              },
              VerseBox: {
                NoTransliterationAvailable: "未找到中文音译。",
                TransliterationLanguage: "{language}音译",
                VerseBoxTranslation: {
                  NoProvidedTranslation: "所选来源没有这节经文的译文。",
                },
              },
            },
          },
          Verse: {
            Components: {
              VerseTranslation: {
                Header: "译本",
                Description: "比较这节经文的不同译本。",
              },
              VerseTransliterations: {
                NoTransliterationAvailable: "未找到中文音译。",
                TransliterationLanguage: "{language}音译",
              },
              VerseWordTable: {
                Sequence: "序号",
                Word: "文本",
                Root: "词根",
                Words: "词语",
                StickyToggleInfo: "开启固定模式，滚动页面时表格保持可见。",
              },
              UtilToolButtons: {
                NextVerseButton: {
                  NoNextVerse: "这已是最后一节。",
                },
                PreviousVerseButton: {
                  NoPreviousVerse: "这已是第一节。",
                },
                AudioPlayButton: {
                  NotActiveYet: "音频播放暂未开放。",
                },
                QuranConfigurationButton: {
                  Title: "阅读设置",
                  Description: "调整古兰经页面的外观和显示内容。",
                  FontFamily: "阿拉伯文字体",
                  FontSize: "阿拉伯文字号",
                  Disclaimer: "各文本变体的名称及其文本结构，均由以下机构提供和分类：",
                  DataProvider: "数据提供方",
                  Done: "完成",
                  ViewSettings: "显示选项",
                  ShowArabicText: "显示阿拉伯文",
                  ShowArabicTextDescription: "显示阿拉伯文原文经文。",
                  ShowTranslation: "显示译文",
                  ShowTranslationDescription: "显示所选译本。",
                  ShowTransliteration: "显示音译",
                  ShowTransliterationDescription: "以拉丁字母显示阿拉伯文的读音。",
                },
              },
              VerseTranslationTable: {
                NoActiveTranslationsSelected: "尚未选择译本。",
                StickyToggleInfo: "开启固定模式，滚动页面时表格保持可见。",
                Translations: "译本",
                ResourceTabs: "经文资料",
                Tafsir: "经注",
                TafsirComingSoon: "经注即将推出。",
                Hadith: "圣训",
                HadithLoadError: "引用这节经文的圣训未能加载。",
                YourTranslations: "已选译本",
                NoProvidedTranslation: "这个译本没有这节经文的译文。",
              },
            },
          },
        },
        Root: {
          Components: {
            Header: {
              Occurrences: "出现次数",
              SearchPlaceholder: "搜索词根…",
              Header: "古兰经词根",
              Description: "",
            },
            Sort: {
              Label: "排序方式",
              Occurrences: "出现次数",
              Alphabetical: "字母顺序",
              Ascending: "升序",
              Descending: "降序",
            },
          },
        },
      },
    },
    Christianity: {
      Index: {
        Eyebrow: "基督教学术",
        Title: "基督教",
        Description: "圣经以及围绕它形成的神学传统，从教父到历次大公会议。",
        Available: "已开放",
        ComingSoon: "即将推出",
        Open: "打开",
        Sciences: {
          Bible: {
            Title: "圣经",
            NativeTitle: "Βίβλος",
            Description: "原文旧约与新约，附译本。",
          },
          Apocrypha: {
            Title: "次经与伪经",
            NativeTitle: "Ἀπόκρυφα",
            Description: "次经和伪经文献。",
          },
          Exegesis: {
            Title: "释经学",
            NativeTitle: "Ἐξήγησις",
            Description: "圣经解释与诠释学。",
          },
          Patristics: {
            Title: "教父学",
            NativeTitle: "Patres Ecclesiae",
            Description: "教父的著作。",
          },
          Councils: {
            Title: "大公会议与信经",
            NativeTitle: "Σύνοδοι",
            Description: "历次大公会议、信经与信条。",
          },
          Dogmatics: {
            Title: "教义学",
            NativeTitle: "Θεολογία",
            Description: "系统神学与教义。",
          },
          CanonLaw: {
            Title: "教会法",
            NativeTitle: "Ius Canonicum",
            Description: "教会的法律及其渊源。",
          },
          Liturgy: {
            Title: "礼仪",
            NativeTitle: "Λειτουργία",
            Description: "崇拜、礼仪与礼仪文本。",
          },
          History: {
            Title: "教会史",
            NativeTitle: "Historia Ecclesiastica",
            Description: "教会的历史。",
          },
        },
      },
    },
    Judaism: {
      Index: {
        Eyebrow: "犹太学术",
        Title: "犹太教",
        Description: "希伯来圣经以及诠释它的拉比文献，从密释纳到答问集。",
        Available: "已开放",
        ComingSoon: "即将推出",
        Open: "打开",
        Sciences: {
          Tanakh: {
            Title: "塔纳赫",
            NativeTitle: "תנ״ך",
            Description: "希伯来圣经：妥拉、先知书与圣录。",
          },
          Mishnah: {
            Title: "密释纳",
            NativeTitle: "מִשְׁנָה",
            Description: "口传妥拉的第一部成文汇编。",
          },
          Talmud: {
            Title: "塔木德",
            NativeTitle: "תַּלְמוּד",
            Description: "巴比伦塔木德与耶路撒冷塔木德。",
          },
          Midrash: {
            Title: "米德拉什",
            NativeTitle: "מִדְרָשׁ",
            Description: "拉比对圣经文本的诠释。",
          },
          Targum: {
            Title: "塔古姆",
            NativeTitle: "תַּרְגּוּם",
            Description: "希伯来圣经的亚兰文译本。",
          },
          Halakha: {
            Title: "哈拉卡",
            NativeTitle: "הֲלָכָה",
            Description: "犹太律法及其法典。",
          },
          Responsa: {
            Title: "答问集",
            NativeTitle: "שו״ת",
            Description: "历代拉比对律法问题的解答。",
          },
          Philosophy: {
            Title: "犹太哲学",
            NativeTitle: "הגות",
            Description: "中世纪与近现代的犹太哲学。",
          },
          Kabbalah: {
            Title: "卡巴拉",
            NativeTitle: "קַבָּלָה",
            Description: "犹太神秘主义及其经典文本。",
          },
        },
      },
    },
    About: {
      WhatIsScriptium: {
        Badge: "关于本项目",
        Title: "Scriptium 是什么？",
        Description: "Scriptium 致力于收集、整理世界上最重要的神学与哲学文献，并以现代、易用的形式呈现。",
      },
      BetaWarning: {
        Title: "测试版提示",
        Description:
          "Scriptium 目前处于测试阶段，您偶尔可能会遇到前后不一致的数据或尚未完成的功能。如发现问题，欢迎发送邮件至",
      },
      DataSources: {
        Title: "数据来源",
        Description: "Scriptium 上的每一套数据及其出处。衷心感谢这些项目公开分享他们的成果。",
        Groups: {
          Quran: "古兰经",
          Hadith: "圣训与传述人",
        },
        Datasets: {
          QuranText: {
            Title: "古兰经原文",
            Description: "六种版本的阿拉伯文原文：奥斯曼体、简体，以及它们的 minimal／plain／clean 版本。",
          },
          QuranTranslations: {
            Title: "古兰经译本",
            Description: "各译本及其译者。",
          },
          QuranTransliteration: {
            Title: "音译",
            Description: "每节经文的拉丁字母读法。",
          },
          QuranWordsAndRoots: {
            Title: "词语与词根",
            Description: "逐词切分，以及每个词的阿拉伯文词根。",
          },
          ChapterMeanings: {
            Title: "章名及其含义",
            Description: "各章名称的读音及含义，由 Scriptium 整理。中文名称依据马坚译本。",
          },
          HadithCorpus: {
            Title: "圣训库",
            Description: "典籍、传述、传述系统、等级、主题和古兰经引文，仅阿拉伯文。",
          },
          JarhTadil: {
            Title: "传述人褒贬学",
            Description: "传述人生平及评判学者对他们的评语，仅阿拉伯文。",
          },
        },
      },
      Contact: {
        Title: "联系我们",
        Description: "有问题、建议，或希望参与贡献？欢迎直接与我们联系。",
      },
      Discord: {
        Title: "Discord 机器人",
        Description: "使用 Scriptium 机器人，在您的服务器中阅读经文、章节与词根。",
        SeeCommands: "查看命令",
      },
      Support: {
        DisabledStatus: "尚未开放。",
        NotActiveYet: "尚未开放。",
        Title: "支持本项目",
        Description: "资助渠道目前尚未开放，但非常感谢您愿意支持我们！",
      },
      Technologies: {
        Title: "所用技术",
        Description: "以下是本项目使用的技术。每张卡片都链接到该技术的官方网站。",
        Items: {
          NextJs: "用于 Web 的 React 框架。",
          React: "用户界面库。",
          TypeScript: "带类型的 JavaScript 超集。",
          TailwindCss: "实用类优先的 CSS 框架。",
          ShadcnUi: "可直接复制使用的界面组件。",
          FramerMotion: "React 动画库。",
          MobX: "简单、可扩展的状态管理。",
          NextIntl: "Next.js 的多语言支持。",
          DotNet: "免费、开源、跨平台。",
          CSharp: "现代且类型安全的语言。",
          PostgreSql: "先进的关系型数据库。",
          Sqlite: "小巧、快速、自包含。",
          Prisma: "新一代 Node.js 与 TypeScript ORM。",
          Docker: "操作系统级虚拟化。",
          Ollama: "在本地运行大语言模型。",
          EsLint: "可插拔的代码检查工具。",
          Redis: "内存数据存储。",
          Axios: "基于 Promise 的 HTTP 客户端。",
          FluentValidation: ".NET 验证库。",
          LuceneNet: "搜索引擎库。",
          Scalar: "轻松生成 API 参考文档。",
          Rust: "快速且内存安全的语言。",
          Poise: "Rust 的 Discord 机器人框架。",
        },
      },
    },
    Developers: zhDevelopers,
    Discord: zhDiscord,
  },
  Terms: {
    General: {
      HomePage: "首页",
    },
    Islam: {
      this: "伊斯兰教",
      Quran: {
        this: "尊贵的古兰经",
        Chapter: {
          this: "章",
          Numbered: "第 {number} 章",
        },
        Verse: {
          this: "节",
          Numbered: "第 {number} 节",
        },
        Root: {
          this: "词根",
        },
        TextVariations: {
          simple: "标准拼写",
          simpleMinimal: "标准拼写，少量符号",
          simplePlain: "标准拼写，朴素",
          simpleClean: "标准拼写，无符号",
          uthmani: "奥斯曼体",
          uthmaniMinimal: "奥斯曼体，少量符号",
        },
      },
    },
    Labels: {
      Close: "关闭",
      Loading: "加载中",
      Breadcrumb: "页面路径",
      ToggleTheme: "切换主题",
      StickyMode: "固定表格",
      PlayAudio: "播放音频",
      Share: "分享",
      OpenVerse: "打开经文",
      PreviousChapter: "上一章",
      NextChapter: "下一章",
      PreviousVerse: "上一节",
      NextVerse: "下一节",
    },
  },
  Util: {
    Components: {
      Error: zhErrors,
      ThisPageIsUnderConstruction: {
        Header: "建设中",
        Description: "我们正在全力完善这个页面，请稍后再来看看！",
      },
    },
  },
  Metadata: zhMetadata,
} as const;

export default zh;
