import { MetadataMessages } from "@/locale/SupportedLocales/Metadata/types";

export const zhMetadata: MetadataMessages = {
  Site: {
    Description:
      "神学图书馆——Scriptium 致力于收集、整理世界上最重要的神学与哲学文献，并以现代、易用的形式呈现。",
    ShortDescription: "Scriptium 是一座收录宗教经典与神学文献的开放图书馆。",
    Keywords: "神学, 宗教, 哲学, 古兰经, 宗教经典, 伊斯兰教, 圣训, 古兰经译本",
  },
  Crumbs: {
    Home: "首页",
    Islam: "伊斯兰教",
    Quran: "古兰经",
    Roots: "词根",
    Hadith: "圣训",
    HadithCorpus: "阿拉伯文圣训库",
    HadithTopics: "主题",
    JarhTadil: "传述人褒贬学",
    JarhTadilCorpus: "阿拉伯文传述人褒贬学文库",
    Narrators: "传述人",
    Scholars: "评判学者",
    About: "关于",
    Christianity: "基督教",
    Judaism: "犹太教",
    Verse: "第 {number} 节",
  },
  Errors: {
    Error: "错误",
    NotFound: "未找到",
    ChapterNotFound: "未找到该章",
    VerseNotFound: "未找到该节经文",
    RootNotFound: "未找到该词根",
    HadithNotFound: "未找到该圣训",
    BookNotFound: "未找到该典籍",
    SubjectNotFound: "未找到该主题",
    NarratorNotFound: "未找到该传述人",
    ScholarNotFound: "未找到该学者",
  },
  Home: {
    Title: "Scriptium——宗教经典与学术的神学图书馆",
    Description: "一座开放的神学图书馆，收集世界各大宗教的经典以及神学和哲学文献，并以现代、易用的形式呈现。",
  },
  About: {
    Title: "关于 Scriptium——开放的宗教经典图书馆",
    Description: "了解 Scriptium：一个从古兰经开始，收集、整理世界神学与哲学文献，并以现代、易用的形式呈现的平台。",
  },
  Discord: {
    Title: "Discord",
    Description: "加入 Scriptium 的 Discord 社区。",
  },
  Developers: {
    Title: "开发者",
    Description: "Scriptium API 与开发者文档。",
  },
  Statistics: {
    Title: "统计",
    Description: "Scriptium 图书馆中经文、译本和词根的统计数据。",
  },
  Christianity: {
    Title: "基督教——圣经、教父与神学",
    Description: "Scriptium 上的基督教经典与学术：圣经、次经、释经学、教父著作、大公会议与信经、教义学和教会法。即将推出。",
  },
  Judaism: {
    Title: "犹太教——塔纳赫、塔木德与拉比文献",
    Description: "Scriptium 上的犹太教经典与学术：塔纳赫、密释纳、塔木德、米德拉什、塔古姆、哈拉卡、答问集和卡巴拉。即将推出。",
  },
  Islam: {
    Title: "伊斯兰教——古兰经与伊斯兰学科",
    Description: "阅读附译本和逐词分析的古兰经，探索古典伊斯兰学科：经注学、圣训学、传述人褒贬学、教法学、认主学等。",
  },
  Quran: {
    Title: "古兰经——全部 114 章及译本",
    Description: "浏览古兰经全部 114 章。每一章均可阅读阿拉伯文原文，并附译本、音译和逐词分析。",
  },
  Chapter: {
    Title: "古兰经第 {number} 章 {meaning}——原文与译本",
    Description: "阅读古兰经第 {number} 章 {meaning}（{name}）：全部 {count} 节经文的阿拉伯文原文，附译本、音译和逐词分析。",
    DescriptionWithoutName:
      "阅读古兰经第 {number} 章 {meaning}：全部 {count} 节经文的阿拉伯文原文，附译本、音译和逐词分析。",
    Crumb: "第 {number} 章 {meaning}",
  },
  Verse: {
    Title: "古兰经 {chapter}:{verse}——{meaning}章第 {verse} 节",
    Description: "阅读{meaning}章第 {verse} 节（古兰经 {chapter}:{verse}）的阿拉伯文原文，附译本、音译和逐词词根分析。",
  },
  Roots: {
    Title: "古兰经阿拉伯文词根——完整词根索引",
    Description: "浏览古兰经中的每一个阿拉伯文词根及其出现次数。打开一个词根，即可查看由它派生的所有词语及其所在经文。",
  },
  Root: {
    Title: "词根 {text}（{latin}）——古兰经中的阿拉伯文词根",
    Description: "阿拉伯文词根 {text}（{latin}）在古兰经中出现 {count} 次。查看由它派生的每一个词语及其所在经文，并附译文。",
  },
  Hadith: {
    Title: "圣训——传述及其传述系统",
    Description: "以阿拉伯文原文阅读圣训集，附每一条传述系统、传述人生平、传述人褒贬学评语和主题索引。",
  },
  HadithCorpus: {
    Title: "阿拉伯文圣训库——425 部典籍、传述系统与传述人",
    Description:
      "以阿拉伯文搜索和阅读 425 部古典典籍中的 70 多万条圣训传述：《布哈里圣训实录》《穆斯林圣训实录》、各部《圣训集》、《艾哈迈德穆斯奈德》等，附传述系统和传述人品级。",
  },
  HadithSearch: {
    Title: "搜索阿拉伯文圣训",
    Description: "在 71.5 万条阿拉伯文圣训传述中进行全文搜索，可按等级和典籍筛选。",
  },
  HadithTopics: {
    Title: "按主题浏览圣训——主题索引",
    Description: "按主题浏览圣训：信仰、知识、功修、交易、伦理、先知传记等，一直细分到单条传述。",
  },
  HadithTopic: {
    Title: "{name}——有关此主题的圣训",
    Description: "主题：{path}。共 {count} 个子条目。",
  },
  HadithBook: {
    Title: "{name}——{author}",
    Description: "{author}所辑《{name}》：{count, number} 条阿拉伯文圣训，附传述系统和等级。",
    AuthorDied: "{author}（卒于伊历 {year} 年）",
  },
  HadithEntry: {
    Title: "{book} {number}",
    TitleWithGrade: "{book} {number}（{grade}）",
  },
  HadithGroup: {
    Title: "{text}——全部传述",
    Description: "这条圣训在 {books, number} 部典籍中共有 {count, number} 条传述，附 {chains, number} 条传述系统和合并后的传述系统树。",
  },
  HadithQuran: {
    Title: "引用古兰经 {ref} 的圣训",
    Description: "引用古兰经第 {ref} 节的圣训传述，阿拉伯文原文，附等级。",
  },
  JarhTadil: {
    Title: "传述人褒贬学——圣训传述人及其评判学者",
    Description: "圣训传述人的生平、师长与学生，以及传述人褒贬学学者对其可靠程度的评语。",
  },
  JarhTadilCorpus: {
    Title: "阿拉伯文传述人褒贬学文库——5 万名传述人及其评判学者",
    Description: "浏览约 5 万名圣训传述人的品级、师长与学生，以及 1000 多位传述人褒贬学学者的 12.7 万多条评语，阿拉伯文原文。",
  },
  Narrators: {
    Title: "圣训传述人——品级、师长与学生",
    Description: "浏览约 5 万名圣训传述人，附可靠程度品级、生卒年、师长、学生、传述人褒贬学评语及其传述的每一条圣训。",
  },
  Narrator: {
    Title: "{name}——圣训传述人",
    Description:
      "{subject}：传述了 {hadiths, number} 条圣训，有 {teachers, number} 位师长、{students, number} 名学生，评判学者对其有 {statements, number} 条评语。",
    WithRank: "{name}（{rank}）",
    WithDeath: "{subject}，卒于伊历 {year} 年",
  },
  Scholars: {
    Title: "传述人褒贬学学者——圣训传述人的评判者",
    Description: "传述人评判学者及其对圣训传述人的全部评语：1000 多位评判学者，12.7 万条评语。",
  },
  Scholar: {
    Title: "{name}——对圣训传述人的评语",
    Description: "{subject}：对圣训传述人的 {count, number} 条传述人褒贬学评语。",
    WithDeath: "{name}（卒于伊历 {year} 年）",
  },
};
