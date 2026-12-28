export const enMetadata = {
  Site: {
    Description:
      "Theology Library - Scriptium is a dedicated platform built to collect, structure, and present the world's most profound theological and philosophical sources in a modern, accessible format.",
    ShortDescription: "Scriptium is an open library of sacred texts and theological sources.",
    Keywords: "theology, religion, philosophy, Quran, scripture, religious texts, Islam, hadith",
  },
  Crumbs: {
    Home: "Home",
    Islam: "Islam",
    Quran: "Qur'an",
    Roots: "Roots",
    Hadith: "Hadith",
    HadithCorpus: "Arabic Hadith Corpus",
    HadithTopics: "Subjects",
    JarhTadil: "Jarh wa Ta'dil",
    JarhTadilCorpus: "Arabic Jarh wa Ta'dil Corpus",
    Narrators: "Narrators",
    Scholars: "Critics",
    About: "About",
    Discord: "Discord",
    Christianity: "Christianity",
    Judaism: "Judaism",
    Verse: "Verse {number}",
  },
  Errors: {
    Error: "Error",
    NotFound: "Not found",
    ChapterNotFound: "Chapter not found",
    VerseNotFound: "Verse not found",
    RootNotFound: "Root not found",
    HadithNotFound: "Hadith not found",
    BookNotFound: "Book not found",
    SubjectNotFound: "Subject not found",
    NarratorNotFound: "Narrator not found",
    ScholarNotFound: "Scholar not found",
  },
  Home: {
    Title: "Scriptium",
    Description: "Theology library.",
  },
  About: {
    Title: "About",
    Description: "About Scriptium. Data sources, contact details.",
  },
  Discord: {
    Title: "Discord Bot",
    Description: "Scriptium's Discord bot, its commands and example answers.",
  },
  Developers: {
    Title: "For Developers",
    Description: "The Scriptium API and more information for developers.",
  },
  Statistics: {
    Title: "Statistics",
    Description: "Statistics about the texts and content in the Scriptium library.",
  },
  Christianity: {
    Title: "Christianity",
    Description: "The Bible, the Gospel, the Torah, apocryphal texts, exegesis, the Church Fathers, councils and creeds, dogmatics and canon law. Coming soon.",
  },
  Judaism: {
    Title: "Judaism",
    Description: "Judaism. The Torah, Mishnah, Talmud, Midrash, Targum, Halakha, responsa and Kabbalah. Coming soon.",
  },
  Islam: {
    Title: "Islam",
    Description: "The Noble Qur'an, its translations and root analysis, and texts on tafsir, hadith, jarh wa ta'dil, fiqh, usul al-fiqh, kalam, sirah and tasawwuf.",
  },
  Quran: {
    Title: "Surahs of the Qur'an",
    Description: "All 114 surahs of the Qur'an. The Arabic text, translations, transliteration and word-by-word root analysis of every surah.",
  },
  Chapter: {
    Title: "Surah {number}. {surah} — Qur'an",
    Description: "Read Surah {meaning}, chapter {number} of the Qur'an ({name}): all {count} verses in Arabic with translations and transliteration.",
    Crumb: "{number}. {reading}",
  },
  Verse: {
    Title: "Qur'an {chapter}:{verse} — Surah {surah}, Verse {verse}",
    Description: "Surah {chapter}. {surah}, Verse {verse}.",
    Translation: "{name}: “{text}”",
  },
  Roots: {
    Title: "Arabic Roots of the Qur'an",
    Description:
      "Browse every Arabic root in the Qur'an with its number of occurrences. Open a root to see all the words derived from it and the verses where they appear.",
  },
  Root: {
    Title: "Root {text} ({latin})",
    Description:
      "The Arabic root {text} ({latin}) occurs {count, plural, one {# time} other {# times}} in the Qur'an. See every word derived from it and the verses where it appears, with translations.",
    Occurrence: "{chapter}. {name}, Verse {verse}",
  },
  Hadith: {
    Title: "Hadith",
    Description:
      "Read hadith collections in the original Arabic with every chain of narration, narrator biographies, jarh wa ta'dil statements and the subject index.",
  },
  HadithCorpus: {
    Title: "Arabic Hadith Corpus — 425 Books, Chains and Narrators",
    Description:
      "Search and read over 700,000 hadith narrations from 425 classical books in Arabic: Sahih al-Bukhari, Sahih Muslim, the Sunan, Musnad Ahmad and more, with chains of narration and narrator grades.",
  },
  HadithSearch: {
    Title: "Search Hadith in Arabic",
    Description: "Full-text search across 715,000 hadith narrations in Arabic, with grade and book filters.",
  },
  HadithTopics: {
    Title: "Hadith by Subject — Topical Index",
    Description:
      "Browse hadith by subject: faith, knowledge, worship, transactions, ethics, the sira (biography) and more, down to individual reports.",
  },
  HadithTopic: {
    Title: "{name} — Hadith on this Subject",
    Description: "Hadith on: {path}. {count, plural, one {# sub-entry} other {# sub-entries}}.",
  },
  HadithBook: {
    Title: "{name} — {author}",
    Description: "{name} by {author}: {count, number} hadiths in Arabic with their chains of narration and grades.",
    AuthorDied: "{author} (d. {year} AH)",
  },
  HadithEntry: {
    Title: "{book} {number}",
    TitleWithGrade: "{book} {number} ({grade})",
  },
  HadithGroup: {
    Title: "{text} — All Narrations",
    Description:
      "{count, number} narrations of this hadith across {books, number} books, with {chains, number} chains and the merged isnad tree.",
  },
  HadithQuran: {
    Title: "Hadith Citing Qur'an {ref}",
    Description: "Hadith narrations that quote verse {ref} of the Qur'an, in Arabic with their grades.",
  },
  JarhTadil: {
    Title: "Jarh wa Ta'dil",
    Description:
      "Biographies of hadith narrators with their teachers and students, and the statements of the critics of jarh wa ta'dil on their reliability.",
  },
  JarhTadilCorpus: {
    Title: "Arabic Jarh wa Ta'dil Corpus — 50,000 Narrators and Their Critics",
    Description:
      "Browse about 50,000 hadith narrators with their grades, teachers and students, and over 127,000 statements by more than 1,000 critics of jarh wa ta'dil, in Arabic.",
  },
  Narrators: {
    Title: "Hadith Narrators (Rijal) — Grades, Teachers and Students",
    Description:
      "Browse about 50,000 hadith narrators with their reliability grades, dates, teachers, students, jarh wa ta'dil statements and every hadith they transmitted.",
  },
  Narrator: {
    Title: "{name} — Hadith Narrator",
    Description:
      "{subject}: narrator in {hadiths, number} hadiths, {teachers, number} teachers, {students, number} students and {statements, number} critics' statements.",
    WithRank: "{name} ({rank})",
    WithDeath: "{subject}, d. {year} AH",
  },
  Scholars: {
    Title: "Jarh wa Ta'dil Scholars — Critics of Hadith Narrators",
    Description:
      "The scholars of narrator criticism and everything they said about hadith transmitters: over 1,000 critics and 127,000 statements.",
  },
  Scholar: {
    Title: "{name} — Statements on Hadith Narrators",
    Description: "{subject}: {count, number} jarh wa ta'dil statements about hadith narrators.",
    WithDeath: "{name} (d. {year} AH)",
  },
};
