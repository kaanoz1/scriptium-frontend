import { MetadataMessages } from "@/locale/SupportedLocales/Metadata/types";

export const deMetadata: MetadataMessages = {
  Site: {
    Description:
      "Theologische Bibliothek – Scriptium ist eine Plattform, die die bedeutendsten theologischen und philosophischen Quellen der Welt sammelt, ordnet und in einer modernen, zugänglichen Form präsentiert.",
    ShortDescription: "Scriptium ist eine offene Bibliothek heiliger Schriften und theologischer Quellen.",
    Keywords: "Theologie, Religion, Philosophie, Koran, heilige Schriften, religiöse Texte, Islam, Hadith, Koranübersetzung",
  },
  Crumbs: {
    Home: "Startseite",
    Islam: "Islam",
    Quran: "Koran",
    Roots: "Wurzeln",
    Hadith: "Hadith",
    HadithCorpus: "Arabisches Hadith-Korpus",
    HadithTopics: "Themen",
    JarhTadil: "Jarh wa Ta'dil",
    JarhTadilCorpus: "Arabisches Jarh-wa-Ta'dil-Korpus",
    Narrators: "Überlieferer",
    Scholars: "Kritiker",
    About: "Über uns",
    Discord: "Discord",
    Christianity: "Christentum",
    Judaism: "Judentum",
    Verse: "Vers {number}",
  },
  Errors: {
    Error: "Fehler",
    NotFound: "Nicht gefunden",
    ChapterNotFound: "Sure nicht gefunden",
    VerseNotFound: "Vers nicht gefunden",
    RootNotFound: "Wurzel nicht gefunden",
    HadithNotFound: "Hadith nicht gefunden",
    BookNotFound: "Buch nicht gefunden",
    SubjectNotFound: "Thema nicht gefunden",
    NarratorNotFound: "Überlieferer nicht gefunden",
    ScholarNotFound: "Gelehrter nicht gefunden",
  },
  Home: {
    Title: "Scriptium",
    Description: "Theologische Bibliothek.",
  },
  About: {
    Title: "Über",
    Description: "Über Scriptium. Datenquellen, Kontakt.",
  },
  Discord: {
    Title: "Discord-Bot",
    Description: "Der Discord-Bot von Scriptium, seine Befehle und Beispielantworten.",
  },
  Developers: {
    Title: "Für Entwickler",
    Description: "Die Scriptium-API und weitere Informationen für Entwickler.",
  },
  Statistics: {
    Title: "Statistik",
    Description: "Statistiken zu den Texten und Inhalten der Scriptium-Bibliothek.",
  },
  Christianity: {
    Title: "Christentum",
    Description: "Bibel, Evangelium, Tora, apokryphe Texte, Exegese, Kirchenväter, Konzilien und Bekenntnisse, Dogmatik und Kirchenrecht. Demnächst.",
  },
  Judaism: {
    Title: "Judentum",
    Description: "Judentum. Tora, Mischna, Talmud, Midrasch, Targum, Halacha, Responsen und Kabbala. Demnächst.",
  },
  Islam: {
    Title: "Islam",
    Description: "Der edle Koran, seine Übersetzungen und Wurzelanalysen sowie Texte zu Tafsir, Hadith, Jarh wa Ta'dil, Fiqh, Usul al-Fiqh, Kalam, Sira und Tasawwuf.",
  },
  Quran: {
    Title: "Suren des Korans",
    Description: "Alle 114 Suren des Korans. Arabischer Text, Übersetzungen, Umschrift und Wort-für-Wort-Wurzelanalyse jeder Sure.",
  },
  Chapter: {
    Title: "Sure {number}. {surah} – Koran",
    Description: "Lesen Sie Sure {number} des Korans, {meaning} ({name}): alle {count} Verse auf Arabisch mit Übersetzungen und Umschrift.",
    Crumb: "{number}. {reading}",
  },
  Verse: {
    Title: "Koran {chapter}:{verse} – Sure {surah}, Vers {verse}",
    Description: "Sure {chapter}. {surah}, Vers {verse}.",
    Translation: "{name}: „{text}“",
  },
  Roots: {
    Title: "Arabische Wurzeln im Koran",
    Description:
      "Alle arabischen Wurzeln des Korans mit der Zahl ihrer Vorkommen. Öffnen Sie eine Wurzel, um alle davon abgeleiteten Wörter und die Verse zu sehen, in denen sie vorkommen.",
  },
  Root: {
    Title: "Wurzel {text} ({latin})",
    Description:
      "Die arabische Wurzel {text} ({latin}) kommt im Koran {count}-mal vor. Sehen Sie alle davon abgeleiteten Wörter und die Verse, in denen sie stehen, mit Übersetzungen.",
    Occurrence: "{chapter}. {name}, Vers {verse}",
  },
  Hadith: {
    Title: "Hadith",
    Description:
      "Lesen Sie Hadith-Sammlungen im arabischen Original mit allen Überlieferungsketten, Biografien der Überlieferer, Urteilen des Jarh wa Ta'dil und dem Themenverzeichnis.",
  },
  HadithCorpus: {
    Title: "Arabisches Hadith-Korpus – 425 Bücher, Ketten und Überlieferer",
    Description:
      "Über 700.000 Hadith-Überlieferungen aus 425 klassischen Werken auf Arabisch durchsuchen und lesen: Sahih al-Buchari, Sahih Muslim, die Sunan, der Musnad Ahmad und mehr, mit Überlieferungsketten und Rängen der Überlieferer.",
  },
  HadithSearch: {
    Title: "Hadithe auf Arabisch durchsuchen",
    Description: "Volltextsuche in 715.000 Hadith-Überlieferungen auf Arabisch, mit Filtern nach Bewertung und Buch.",
  },
  HadithTopics: {
    Title: "Hadithe nach Themen – Themenverzeichnis",
    Description:
      "Hadithe nach Themen durchsuchen: Glaube, Wissen, Gottesdienst, Rechtsgeschäfte, Ethik, die Sira (Prophetenbiografie) und mehr, bis hin zu einzelnen Berichten.",
  },
  HadithTopic: {
    Title: "{name} – Hadithe zu diesem Thema",
    Description: "Hadithe zum Thema: {path}. {count, plural, one {# Untereintrag} other {# Untereinträge}}.",
  },
  HadithBook: {
    Title: "{name} – {author}",
    Description:
      "{name} von {author}: {count, number} Hadithe auf Arabisch mit ihren Überlieferungsketten und Bewertungen.",
    AuthorDied: "{author} (gest. {year} n. H.)",
  },
  HadithEntry: {
    Title: "{book} {number}",
    TitleWithGrade: "{book} {number} ({grade})",
  },
  HadithGroup: {
    Title: "{text} – alle Überlieferungen",
    Description:
      "{count, number} Überlieferungen dieses Hadith in {books, number} Büchern, mit {chains, number} Ketten und dem zusammengeführten Isnad-Baum.",
  },
  HadithQuran: {
    Title: "Hadithe, die Koran {ref} zitieren",
    Description: "Hadith-Überlieferungen, die Vers {ref} des Korans zitieren, auf Arabisch mit ihren Bewertungen.",
  },
  JarhTadil: {
    Title: "Jarh wa Ta'dil",
    Description:
      "Biografien der Hadith-Überlieferer mit ihren Lehrern und Schülern und die Urteile der Kritiker des Jarh wa Ta'dil über ihre Zuverlässigkeit.",
  },
  JarhTadilCorpus: {
    Title: "Arabisches Jarh-wa-Ta'dil-Korpus – 50.000 Überlieferer und ihre Kritiker",
    Description:
      "Rund 50.000 Hadith-Überlieferer mit Rang, Lehrern und Schülern und über 127.000 Urteile von mehr als 1.000 Kritikern des Jarh wa Ta'dil, auf Arabisch.",
  },
  Narrators: {
    Title: "Hadith-Überlieferer (Ridschal) – Ränge, Lehrer und Schüler",
    Description:
      "Rund 50.000 Hadith-Überlieferer mit ihrem Zuverlässigkeitsrang, Lebensdaten, Lehrern, Schülern, Urteilen des Jarh wa Ta'dil und allen von ihnen überlieferten Hadithen.",
  },
  Narrator: {
    Title: "{name} – Hadith-Überlieferer",
    Description:
      "{subject}: Überlieferer in {hadiths, number} Hadithen, {teachers, number} Lehrer, {students, number} Schüler und {statements, number} Urteile von Kritikern.",
    WithRank: "{name} ({rank})",
    WithDeath: "{subject}, gest. {year} n. H.",
  },
  Scholars: {
    Title: "Gelehrte des Jarh wa Ta'dil – Kritiker der Hadith-Überlieferer",
    Description:
      "Die Gelehrten der Überliefererkritik und alles, was sie über Hadith-Überlieferer sagten: über 1.000 Kritiker und 127.000 Urteile.",
  },
  Scholar: {
    Title: "{name} – Urteile über Hadith-Überlieferer",
    Description: "{subject}: {count, number} Urteile des Jarh wa Ta'dil über Hadith-Überlieferer.",
    WithDeath: "{name} (gest. {year} n. H.)",
  },
};
