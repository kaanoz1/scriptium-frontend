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
    Title: "Scriptium — Kutsal Metinler ve İlahiyat Kütüphanesi",
    Description:
      "Dünyanın kutsal metinlerini, ilahiyat ve felsefe kaynaklarını bir araya getirip modern ve erişilebilir bir biçimde sunan açık bir ilahiyat kütüphanesi.",
  },
  About: {
    Title: "Scriptium Hakkında — Kutsal Metinlerin Açık Kütüphanesi",
    Description:
      "Scriptium'u tanıyın: Kur'an'dan başlayarak dünyanın ilahiyat ve felsefe kaynaklarını toplayan, düzenleyen ve modern, erişilebilir bir biçimde sunan bir platform.",
  },
  Discord: {
    Title: "Discord",
    Description: "Discord'daki Scriptium topluluğuna katılın.",
  },
  Developers: {
    Title: "Geliştiriciler İçin",
    Description: "Scriptium API'si ve geliştirici belgeleri.",
  },
  Statistics: {
    Title: "İstatistikler",
    Description: "Scriptium kütüphanesindeki metinler, mealler ve kökler hakkında istatistikler.",
  },
  Christianity: {
    Title: "Hristiyanlık — Kitab-ı Mukaddes, Kilise Babaları ve İlahiyat",
    Description:
      "Scriptium'da Hristiyan kutsal metinleri ve ilmi: Kitab-ı Mukaddes, apokrif metinler, tefsir, Kilise Babaları, konsiller ve amentüler, dogmatik ve kilise hukuku. Yakında.",
  },
  Judaism: {
    Title: "Yahudilik — Tanah, Talmud ve Rabbani Literatür",
    Description:
      "Scriptium'da Yahudi kutsal metinleri ve ilmi: Tanah, Mişna, Talmud, Midraş, Targum, Halaha, responsa ve Kabala. Yakında.",
  },
  Islam: {
    Title: "İslam — Kur'an ve İslami İlimler",
    Description:
      "Kur'an'ı mealleri ve kelime kelime tahliliyle okuyun; tefsir, hadis, cerh ve ta'dil, fıkıh, kelam gibi klasik İslami ilimleri keşfedin.",
  },
  Quran: {
    Title: "Kur'an-ı Kerim — 114 Sure, Mealleriyle",
    Description:
      "Kur'an'ın 114 suresinin tamamı. Her sureyi Arapçası, mealleri, transliterasyonu ve kelime kelime tahliliyle okuyun.",
  },
  Chapter: {
    Title: "{meaning} Suresi — Kur'an'ın {number}. Suresi",
    Description:
      "Kur'an'ın {number}. suresi olan {meaning} Suresi'ni ({name}) okuyun: {count} ayetin tamamı Arapçası, mealleri, transliterasyonu ve kelime kelime tahliliyle.",
    DescriptionWithoutName:
      "Kur'an'ın {number}. suresi olan {meaning} Suresi'ni okuyun: {count} ayetin tamamı Arapçası, mealleri, transliterasyonu ve kelime kelime tahliliyle.",
    Crumb: "{number}. {meaning}",
  },
  Verse: {
    Title: "Kur'an {chapter}:{verse} — {meaning} Suresi {verse}. Ayet",
    Description:
      "{meaning} Suresi'nin {verse}. ayetini (Kur'an {chapter}:{verse}) Arapçası, mealleri, transliterasyonu ve kelime kelime kök tahliliyle okuyun.",
  },
  Roots: {
    Title: "Kur'an'daki Arapça Kökler — Tam Kök Dizini",
    Description:
      "Kur'an'daki bütün Arapça kökleri geçiş sayılarıyla inceleyin. Bir kökü açarak ondan türeyen bütün kelimeleri ve geçtikleri ayetleri görün.",
  },
  Root: {
    Title: "{text} ({latin}) Kökü — Kur'an'da Arapça Kök",
    Description:
      "Arapça {text} ({latin}) kökü Kur'an'da {count} kez geçer. Bu kökten türeyen bütün kelimeleri ve geçtikleri ayetleri mealleriyle görün.",
  },
  Hadith: {
    Title: "Hadis — Rivayetler ve Senedleri",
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
    Title: "Cerh ve Ta'dil — Hadis Ravileri ve Münekkitleri",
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
