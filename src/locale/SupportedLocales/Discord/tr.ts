import { DiscordMessages } from "@/locale/SupportedLocales/Discord/types";

export const trDiscord: DiscordMessages = {
  Header: {
    Eyebrow: "Sohbet botu",
    Title: "Discord'da Scriptium",
    Description:
      "Sunucunuzdan çıkmadan ayet okuyun, surelere ve köklere bakın, meallerde arama yapın. Her yanıtta Scriptium'daki sayfanın bağlantısı da bulunur.",
    AddToServer: "Sunucuna ekle",
    InviteSoon: "Herkese açık davet bağlantısı yakında.",
  },
  Example: {
    Title: "Örnek yanıt",
    Caption: "Bot bu komuta şöyle yanıt verir:",
    Chapter: "{name} Suresi",
    Translation: "Gerçekten, güçlükle beraber bir kolaylık vardır.",
    Source: "Diyanet İşleri",
  },
  Commands: {
    Title: "Komutlar",
    Description: "Herhangi bir kanala / yazıp komutu seçin. Soru işaretli alanlar isteğe bağlıdır.",
    Try: "Örnek",
    Groups: {
      Quran: "Kur'an",
      General: "Genel",
    },
    Items: {
      Verse: "Bir ayeti Arapçası ve mealiyle gösterir.",
      Random: "Rastgele bir ayet getirir.",
      Chapter: "Surenin adını ve ayet sayısını, okuma bağlantısıyla birlikte gösterir.",
      Search: "Meallerde geçen kelimelere göre ayet bulur. Şimdilik yalnızca İngiliz alfabesindeki harfleri kabul eder.",
      Root: "Arapça bir kökün Kur'an'da kaç kez geçtiğini gösterir. Kökü Latin ya da Arap harfleriyle yazabilirsiniz.",
      Translations: "Kullanılabilen mealleri dillerine göre listeler.",
      Help: "Bütün komutları listeler. Yanıtı yalnızca siz görürsünüz.",
      About: "Scriptium'u bağlantılarıyla birlikte tanıtır.",
      Ping: "Botun yanıt verip vermediğini gösterir.",
      Invite: "Botu bir sunucuya ekleme bağlantısını verir. Yanıtı yalnızca siz görürsünüz.",
    },
  },
  Tips: {
    Title: "Bilmekte fayda var",
    Autocomplete: {
      Title: "Yazarken öneri sunar",
      Description: "Sure, meal ve kök alanları siz yazdıkça eşleşmeleri gösterir. Numaraları ezbere bilmeniz gerekmez.",
    },
    Language: {
      Title: "Discord dilinize uyar",
      Description: "Meal seçmezseniz Discord dilinizdeki bir meali, yoksa İngilizcesini kullanır. Botun kendi mesajları İngilizcedir.",
    },
    Permissions: {
      Title: "Az izin ister",
      Description: "Yalnızca mesaj gönderme ve bağlantı yerleştirme izni ister. Sunucunuzdaki mesajları okumaz.",
    },
  },
};
