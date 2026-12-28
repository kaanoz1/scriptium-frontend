import { MetadataMessages } from "@/locale/SupportedLocales/Metadata/types";

export const trMetadata: MetadataMessages = {
  Site: {
    Description:
      "İlahiyat Kütüphanesi - Scriptium, dünyanın en köklü ilahiyat ve felsefe kaynaklarını toplayıp düzenleyen ve modern, erişilebilir bir biçimde sunan bir platformdur.",
    ShortDescription: "Scriptium, kutsal metinlerin ve ilahiyat kaynaklarının açık kütüphanesidir.",
    Keywords: "ilahiyat, din, felsefe, Kur'an, kutsal metinler, dini metinler, İslam, hadis, meal",
  },
  Crumbs: {
    Home: "Ana Sayfa",
    Islam: "İslam",
    Quran: "Kur'an",
    Roots: "Kökler",
    Hadith: "Hadis",
    HadithCorpus: "Arapça Hadis Külliyatı",
    HadithTopics: "Konular",
    JarhTadil: "Cerh ve Ta'dil",
    JarhTadilCorpus: "Arapça Cerh ve Ta'dil Külliyatı",
    Narrators: "Raviler",
    Scholars: "Münekkitler",
    About: "Hakkında",
    Discord: "Discord",
    Christianity: "Hristiyanlık",
    Judaism: "Yahudilik",
    Verse: "{number}. Ayet",
  },
  Errors: {
    Error: "Hata",
    NotFound: "Bulunamadı",
    ChapterNotFound: "Sure bulunamadı",
    VerseNotFound: "Ayet bulunamadı",
    RootNotFound: "Kök bulunamadı",
    HadithNotFound: "Hadis bulunamadı",
    BookNotFound: "Kitap bulunamadı",
    SubjectNotFound: "Konu bulunamadı",
    NarratorNotFound: "Ravi bulunamadı",
    ScholarNotFound: "Münekkit bulunamadı",
  },
  Home: {
    Title: "Scriptium",
    Description: "Teoloji kütüphanesi.",
  },
  About: {
    Title: "Hakkında",
    Description: "Scriptium hakkında. Veri kaynakları, iletişim bilgileri.",
  },
  Discord: {
    Title: "Discord Botu",
    Description: "Scriptium'un Discord botu, komutları ve örnek cevapları.",
  },
  Developers: {
    Title: "Geliştiriciler İçin",
    Description: "Scriptium API'si ve geliştiriciler için daha fazla bilgi.",
  },
  Statistics: {
    Title: "İstatistikler",
    Description: "Scriptium kütüphanesindeki metinler ve içerik hakkında istatistikler.",
  },
  Christianity: {
    Title: "Hristiyanlık",
    Description: "Kutsal Kitap, İncil, Tevrat, apokrif metinler, tefsir, Kilise Babaları, konsiller ve amentüler, dogmatik ve kilise hukuku. Yakında.",
  },
  Judaism: {
    Title: "Yahudilik",
    Description: "Yahudilik. Tevrat, Mişna, Talmud, Midraş, Targum, Halaha, responsa ve Kabala. Yakında.",
  },
  Islam: {
    Title: "İslam",
    Description: "Kur'an-ı Kerim, mealleri, kök analizleri, tefsir, hadis, cerh ve ta'dil, fıkıh, fıkıh usulü, kelam, siyer ve tasavvuf metinleri.",
  },
  Quran: {
    Title: "Kur'an Sureleri",
    Description: "Kur'an'ın 114 suresinin tamamı. Her surenin Arapçası, mealleri, okunuşu ve kelime kelime kök analizi.",
  },
  Chapter: {
    Title: "{number}. {surah} Suresi — Kur'an",
    Description: "Kur'an'ın {number}. suresi olan {meaning} Suresi'ni ({name}) okuyun: {count} ayetin tamamı, Arapçası, mealleri, okunuşu.",
    Crumb: "{number}. {reading}",
  },
  Verse: {
    Title: "Kur'an {chapter}:{verse} — {surah} Suresi {verse}. Ayet",
    Description: "{chapter}. {surah} Suresi {verse}. ayet.",
    Translation: "{name}: “{text}”",
  },
  Roots: {
    Title: "Kur'an'daki Arapça Kökler",
    Description:
      "Kur'an'daki bütün Arapça kökleri geçiş sayılarıyla inceleyin. Bir kökü açarak ondan türeyen bütün kelimeleri ve geçtikleri ayetleri görün.",
  },
  Root: {
    Title: "{text} ({latin}) Kökü",
    Description:
      "Arapça {text} ({latin}) kökü Kur'an'da {count} kez geçer. Bu kökten türeyen bütün kelimeleri ve geçtikleri ayetleri mealleriyle görün.",
    Occurrence: "{chapter}. {name} {verse}. Ayet",
  },
  Hadith: {
    Title: "Hadis",
    Description:
      "Hadis külliyatını Arapça aslıyla, bütün senedleri, ravi biyografileri, cerh ve ta'dil sözleri ve konu dizinleriyle okuyun.",
  },
  HadithCorpus: {
    Title: "Arapça Hadis Külliyatı — 425 Kitap, Senedler ve Raviler",
    Description:
      "425 klasik eserdeki 700.000'i aşkın hadis rivayetini Arapça olarak arayın ve okuyun: Sahih-i Buhari, Sahih-i Müslim, Sünenler, Müsned ve daha fazlası; senedleri ve ravi mertebeleriyle.",
  },
  HadithSearch: {
    Title: "Arapça Hadis Arama",
    Description: "715.000 Arapça hadis rivayetinde, sıhhat derecesi ve kitap filtreleriyle tam metin arama.",
  },
  HadithTopics: {
    Title: "Konularına Göre Hadisler — Konu Dizini",
    Description:
      "Hadislere konularına göre göz atın: iman, ilim, ibadet, muamelat, ahlak, siyer ve daha fazlası, tek tek rivayetlere kadar.",
  },
  HadithTopic: {
    Title: "{name} — Bu Konudaki Hadisler",
    Description: "Konu: {path}. {count} alt başlık.",
  },
  HadithBook: {
    Title: "{name} — {author}",
    Description: "{author} tarafından derlenen {name}: Arapça {count, number} hadis, senedleri ve sıhhat dereceleriyle.",
    AuthorDied: "{author} (ö. {year} H)",
  },
  HadithEntry: {
    Title: "{book} {number}",
    TitleWithGrade: "{book} {number} ({grade})",
  },
  HadithGroup: {
    Title: "{text} — Bütün Rivayetleri",
    Description:
      "Bu hadisin {books, number} kitaptaki {count, number} rivayeti; {chains, number} sened ve birleştirilmiş isnad ağacıyla.",
  },
  HadithQuran: {
    Title: "Kur'an {ref} Ayetini Zikreden Hadisler",
    Description: "Kur'an'ın {ref} ayetini zikreden hadis rivayetleri, Arapça olarak ve sıhhat dereceleriyle.",
  },
  JarhTadil: {
    Title: "Cerh ve Ta'dil",
    Description:
      "Hadis ravilerinin hocaları ve talebeleriyle biyografileri ve cerh ve ta'dil münekkitlerinin güvenilirlikleri hakkındaki sözleri.",
  },
  JarhTadilCorpus: {
    Title: "Arapça Cerh ve Ta'dil Külliyatı — 50.000 Ravi ve Münekkitleri",
    Description:
      "Yaklaşık 50.000 hadis ravisini mertebeleri, hocaları ve talebeleriyle; 1.000'i aşkın münekkidin 127.000'den fazla sözünü Arapça olarak inceleyin.",
  },
  Narrators: {
    Title: "Hadis Ravileri (Ricâl) — Mertebeler, Hocalar ve Talebeler",
    Description:
      "Yaklaşık 50.000 hadis ravisini güvenilirlik mertebeleri, tarihleri, hocaları, talebeleri, cerh ve ta'dil sözleri ve rivayet ettikleri bütün hadislerle inceleyin.",
  },
  Narrator: {
    Title: "{name} — Hadis Ravisi",
    Description:
      "{subject}: {hadiths, number} hadisin ravisi; {teachers, number} hoca, {students, number} talebe ve münekkitlerin {statements, number} sözü.",
    WithRank: "{name} ({rank})",
    WithDeath: "{subject}, ö. {year} H",
  },
  Scholars: {
    Title: "Cerh ve Ta'dil Âlimleri — Hadis Ravilerinin Münekkitleri",
    Description:
      "Ravi tenkidi âlimleri ve hadis ravileri hakkında söyledikleri her şey: 1.000'i aşkın münekkit ve 127.000 söz.",
  },
  Scholar: {
    Title: "{name} — Hadis Ravileri Hakkındaki Sözleri",
    Description: "{subject}: hadis ravileri hakkında {count, number} cerh ve ta'dil sözü.",
    WithDeath: "{name} (ö. {year} H)",
  },
};
