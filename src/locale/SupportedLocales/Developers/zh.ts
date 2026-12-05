import { DevelopersMessages } from "@/locale/SupportedLocales/Developers/types";

export const zhDevelopers: DevelopersMessages = {
  Breadcrumb: "开发者",
  Hero: {
    Eyebrow: "公开 REST API",
    Title: "开发者",
    Description:
      "基于 Scriptium 图书馆进行开发：通过简单的只读 JSON API 获取古兰经及其词语、词根与译本，数百部阿拉伯文圣训集，以及传述人评判文献。",
    BaseUrl: "基础 URL",
    QuickStart: "快速上手",
    QuickStartDescription: "获取《开端章》第一节，无需密钥，无需注册：",
    BrowseEndpoints: "浏览接口",
    ViewSource: "查看源代码",
    Facts: {
      NoKey: "无需 API 密钥",
      ReadOnly: "只读 GET 请求",
      Json: "JSON 响应",
      Endpoints: "{count} 个接口",
    },
  },
  Navigation: {
    Title: "本页内容",
    Introduction: "快速上手",
    Concepts: "基本约定",
    Endpoints: "接口",
    FairUse: "合理使用与署名",
    Source: "源代码",
  },
  Concepts: {
    Title: "基本约定",
    Description: "以下约定适用于所有接口。",
    Envelope: {
      Title: "响应结构",
      Description:
        "每个成功的响应都是只含一个 data 属性的 JSON 对象。错误不经包装：校验失败时返回符合 RFC 9110 的问题文档，列出无效字段；其他错误返回一段简短的纯文本信息。",
      Success: "200 OK",
      ValidationError: "400 Bad Request",
    },
    StatusCodes: {
      Title: "状态码",
      Description: "API 只使用少数几个状态码。",
      Ok: "请求成功，数据位于 data 中。",
      BadRequest: "路径参数或查询参数未通过校验，响应正文在 errors 下列出出错的字段。",
      NotFound: "资源不存在，例如超出该章末尾的经文编号，或不存在的圣训编号。",
      TooManyRequests: "短时间内请求过多。请稍候，再以指数退避的方式重试。",
      ServerError: "服务器端出现问题。请稍后重试；若问题持续，请告知我们。",
    },
    Caching: {
      Title: "缓存",
      Description:
        "单个资源和固定列表会按完整 URL（路径与查询字符串）在服务器端缓存：默认 10 天，古兰经搜索 30 天，统计数据 1 天，访问数据 1 小时。分页和带筛选的列表每次请求都会重新计算。请尽量复用相同的 URL，并在您的一端做好缓存。",
    },
    ArabicOnly: {
      Title: "纯阿拉伯文语料库（ao）",
      Description:
        "圣训与传述人褒贬学数据来自阿拉伯文资料，位于带 ao（arabic only，仅阿拉伯文）后缀的路径下：/api/islam/hadith/ao 和 /api/islam/jarh-tadil/ao。今后的译本语料库将以各自的前缀与之并列，ao 路径保持不变。",
    },
    Enums: {
      Title: "枚举代码",
      Description:
        "等级、类型、品级和典籍类别以数字返回。查询筛选既可用数字，也可用成员名称，因此 grade=0 与 grade=Sahih 等效。",
      UsedBy: "使用方",
      Value: "值",
      Name: "名称",
    },
    Offsets: {
      Title: "文本位置",
      Description:
        "matnStart/matnEnd、传述人提及位置（start/end）和搜索高亮均为左闭右开的字符区间 [start, end)。它们按 UTF-16 码元计数，与 JavaScript 字符串完全一致，可直接传给 String.prototype.slice。圣训的位置对应 text，搜索高亮对应各条结果的 matn。",
    },
    Pagination: {
      Title: "分页",
      Description:
        "分页接口接受 page（从 1 开始）和 pageSize（限定在 1–100），返回 items、page、pageSize 和 totalCount。搜索计数最多到 10,000，超过时 totalIsLowerBound 为 true。",
    },
  },
  Endpoints: {
    Title: "接口",
    Description: "所有接口均响应 GET 请求并返回 JSON。各路由中的路径参数已高亮显示。",
    Count: "{count} 个接口",
  },
  Endpoint: {
    Parameters: "参数",
    NoParameters: "此接口不接受参数。",
    Name: "名称",
    Location: "位置",
    Type: "类型",
    Description: "说明",
    Required: "必填",
    Optional: "可选",
    Default: "默认值：{value}",
    Path: "路径",
    Query: "查询",
    Request: "请求示例",
    Response: "响应示例",
    ResponseNote: "真实响应，仅保留少量条目。",
    Copy: "复制",
    Copied: "已复制",
    CopyFailed: "无法复制到剪贴板。",
    Curl: "cURL",
    Fetch: "fetch（TypeScript）",
    CachedDays: "缓存 {count} 天",
    CachedHours: "缓存 {count} 小时",
    Live: "实时计算",
    Notes: "说明",
  },
  Groups: {
    Chapters: {
      Title: "古兰经 · 章",
      Description: "全部 114 章，可单独获取，也可连同全部经文一起获取。",
    },
    Verses: {
      Title: "古兰经 · 经文",
      Description: "单节经文，含全部文本变体、译本、音译和逐词数据。",
    },
    Roots: {
      Title: "古兰经 · 词根",
      Description: "阿拉伯文词根及古兰经中由其派生的所有词语。",
    },
    Translations: {
      Title: "古兰经 · 译本",
      Description: "图书馆中可用的译本。",
    },
    Search: {
      Title: "古兰经 · 搜索",
      Description: "通过译文按词语或按含义查找经文。",
    },
    Hadith: {
      Title: "圣训（仅阿拉伯文）",
      Description: "阿拉伯文圣训库中的典籍、圣训、传述系统、同义组、主题及全文搜索。",
    },
    JarhTadil: {
      Title: "传述人褒贬学（仅阿拉伯文）",
      Description: "传述人、其师长与学生，以及评判学者对他们的评语。",
    },
    Statistics: {
      Title: "统计",
      Description: "整个图书馆的数据，以及匿名汇总的阅读情况。",
    },
  },
  FairUse: {
    Title: "合理使用与署名",
    Description: "API 免费使用，无需密钥。请帮助我们保持这一点：",
    Rules: {
      Cache: "在您的一端缓存响应，不要反复获取很少变动的数据。",
      Pace: "保持适度的请求频率，遇到 429 和 5xx 响应时主动退避，不要批量抓取语料库。",
      Contact: "如计划大量或商业使用，请先与我们联系。",
    },
    Limits: "为保护服务，请求可能在不另行通知的情况下受到限流。Scriptium 处于测试阶段期间，限额可能调整。",
    Attribution: {
      Title: "署名",
      Description: "展示来自 API 的数据时，请注明 Scriptium 并附上 scriptium.net 的链接，同时注明数据的原始来源：",
    },
    Sources: {
      Tanzil: {
        Name: "Tanzil.net",
        Description: "古兰经原文与译本",
      },
      AcikKuran: {
        Name: "AçıkKuran",
        Description: "古兰经数据与译本",
      },
      HadithCorpus: {
        Name: "阿拉伯文圣训库",
        Description: "圣训文本、传述系统、等级与传述人评判",
      },
    },
    Disclaimer: "等级和传述人品级按原始文献的记载呈现，并非 Scriptium 的裁定。",
  },
  Source: {
    Title: "开源",
    Description: "Scriptium 采用 MIT 许可证，欢迎提交 Issue 和 Pull Request。",
    Backend: "后端 · .NET API",
    Frontend: "前端 · Next.js",
    Scalar: "在本地以 Development 模式运行后端时，还会在 /scalar/v1 提供交互式的 Scalar API 参考。",
  },
};
