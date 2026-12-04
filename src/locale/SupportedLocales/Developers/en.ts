export const enDevelopers = {
  Breadcrumb: "For Developers",
  Hero: {
    Eyebrow: "Public REST API",
    Title: "For Developers",
    Description:
      "Build on Scriptium's library. Read the Qur'an with its words, roots and translations, hundreds of Arabic hadith collections and the narrator-criticism literature through a simple, read-only JSON API.",
    BaseUrl: "Base URL",
    QuickStart: "Quick start",
    QuickStartDescription: "Fetch the first verse of al-Fatiha. No key, no sign-up:",
    BrowseEndpoints: "Browse endpoints",
    ViewSource: "View source",
    Facts: {
      NoKey: "No API key",
      ReadOnly: "Read-only GET",
      Json: "JSON responses",
      Endpoints: "{count} endpoints",
    },
  },
  Navigation: {
    Title: "On this page",
    Introduction: "Quick start",
    Concepts: "Key concepts",
    Endpoints: "Endpoints",
    FairUse: "Fair use & attribution",
    Source: "Source code",
  },
  Concepts: {
    Title: "Key concepts",
    Description: "A few conventions hold across every endpoint.",
    Envelope: {
      Title: "Response envelope",
      Description:
        "Every successful response is a JSON object with a single data property. Errors are not wrapped: validation failures return an RFC 9110 problem document listing the invalid fields, other errors a short plain-text message.",
      Success: "200 OK",
      ValidationError: "400 Bad Request",
    },
    StatusCodes: {
      Title: "Status codes",
      Description: "The API only uses a handful of status codes.",
      Ok: "The request succeeded; the payload is in data.",
      BadRequest: "A path or query parameter failed validation. The body lists the offending fields under errors.",
      NotFound: "The resource does not exist, e.g. a verse past the end of its chapter or a missing hadith number.",
      TooManyRequests: "Too many requests in a short time. Wait, then retry with exponential backoff.",
      ServerError: "Something went wrong on our side. Retry later and report it if it persists.",
    },
    Caching: {
      Title: "Caching",
      Description:
        "Single resources and fixed lists are cached on the server per exact URL (path and query string): 10 days by default, 30 days for Qur'an search, one day for statistics and one hour for usage figures. Paged and filtered lists are computed on every request. Reuse identical URLs and cache on your side wherever you can.",
    },
    ArabicOnly: {
      Title: "Arabic-only corpora (ao)",
      Description:
        "The hadith and jarh wa ta'dil data come from Arabic sources and live under an ao (Arabic only) suffix: /api/islam/hadith/ao and /api/islam/jarh-tadil/ao. Translated corpora will be added next to them under their own prefixes, so the ao routes stay stable.",
    },
    Enums: {
      Title: "Enum codes",
      Description:
        "Grades, types, ranks and book categories are returned as numbers. Query filters accept either the number or the member name, so grade=0 and grade=Sahih are equivalent.",
      UsedBy: "Used by",
      Value: "Value",
      Name: "Name",
    },
    Offsets: {
      Title: "Text offsets",
      Description:
        "matnStart/matnEnd, narrator mentions (start/end) and search highlights are half-open [start, end) character ranges. They count UTF-16 code units, exactly like JavaScript strings, so they can be passed straight to String.prototype.slice. Hadith offsets index into text; search highlights index into each item's matn.",
    },
    Pagination: {
      Title: "Pagination",
      Description:
        "Paged endpoints take page (starting at 1) and pageSize (clamped to 1–100) and return items, page, pageSize and totalCount. Search counts stop at 10,000, in which case totalIsLowerBound is true.",
    },
  },
  Endpoints: {
    Title: "Endpoints",
    Description: "Every endpoint answers GET requests and returns JSON. Path parameters are highlighted in each route.",
    Count: "{count, plural, one {# endpoint} other {# endpoints}}",
  },
  Endpoint: {
    Parameters: "Parameters",
    NoParameters: "This endpoint takes no parameters.",
    Name: "Name",
    Location: "In",
    Type: "Type",
    Description: "Description",
    Required: "required",
    Optional: "optional",
    Default: "Default: {value}",
    Path: "path",
    Query: "query",
    Request: "Example request",
    Response: "Example response",
    ResponseNote: "Real response, trimmed to a few items.",
    Copy: "Copy",
    Copied: "Copied",
    CopyFailed: "Could not copy to the clipboard.",
    Curl: "cURL",
    Fetch: "fetch (TypeScript)",
    CachedDays: "Cached {count, plural, one {# day} other {# days}}",
    CachedHours: "Cached {count, plural, one {# hour} other {# hours}}",
    Live: "Computed live",
    Notes: "Notes",
  },
  Groups: {
    Chapters: {
      Title: "Qur'an · Chapters",
      Description: "The 114 chapters (surahs), alone or with all of their verses.",
    },
    Verses: {
      Title: "Qur'an · Verses",
      Description: "Single verses with every script variant, translations, transliterations and word-by-word data.",
    },
    Roots: {
      Title: "Qur'an · Roots",
      Description: "Arabic roots and every Qur'anic word derived from them.",
    },
    Translations: {
      Title: "Qur'an · Translations",
      Description: "The translations available in the library.",
    },
    Search: {
      Title: "Qur'an · Search",
      Description: "Find verses through their translations, by words or by meaning.",
    },
    Hadith: {
      Title: "Hadith (Arabic only)",
      Description:
        "Books, hadiths, chains of narration, meaning groups, subjects and full-text search over the Arabic hadith corpus.",
    },
    JarhTadil: {
      Title: "Jarh wa ta'dil (Arabic only)",
      Description: "Narrators, their teachers and students, and what the critics said about them.",
    },
    Statistics: {
      Title: "Statistics",
      Description: "Library-wide figures and anonymous, aggregate reading activity.",
    },
  },
  FairUse: {
    Title: "Fair use & attribution",
    Description: "The API is free to use and needs no key. Please help keep it that way:",
    Rules: {
      Cache: "Cache responses on your side and avoid re-fetching data that rarely changes.",
      Pace: "Keep request rates modest, back off on 429 and 5xx responses, and do not crawl the corpora in bulk.",
      Contact: "Planning heavy or commercial use? Get in touch first.",
    },
    Limits:
      "Requests may be rate-limited without notice to protect the service. Limits can change while Scriptium is in beta.",
    Attribution: {
      Title: "Attribution",
      Description:
        "When you show data from the API, credit Scriptium with a link to scriptium.net, and credit the original sources the data comes from:",
    },
    Sources: {
      Tanzil: {
        Name: "Tanzil.net",
        Description: "Qur'an text and translations",
      },
      AcikKuran: {
        Name: "AçıkKuran",
        Description: "Qur'anic data and translations",
      },
      HadithCorpus: {
        Name: "Arabic hadith corpus",
        Description: "Hadith texts, chains, grades and narrator criticism",
      },
    },
    Disclaimer:
      "Grades and narrator ranks are reported as recorded in the source works; they are not rulings by Scriptium.",
  },
  Source: {
    Title: "Open source",
    Description: "Scriptium is MIT-licensed. Issues and pull requests are welcome.",
    Backend: "Backend · .NET API",
    Frontend: "Frontend · Next.js",
    Scalar:
      "Running the backend locally in Development mode also serves an interactive Scalar API reference at /scalar/v1.",
  },
};
