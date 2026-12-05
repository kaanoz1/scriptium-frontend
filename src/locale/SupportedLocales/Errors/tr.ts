import { ErrorMessages } from "@/locale/SupportedLocales/Errors/types";

export const trErrors: ErrorMessages = {
  Actions: {
    Retry: "Tekrar dene",
    Home: "Ana sayfa",
    Back: "Geri dön",
    Report: "Hata bildir",
  },
  Details: "Teknik ayrıntılar",
  Screens: {
    NotFound: {
      Title: "Bulunamadı",
      Description: "Aradığınız yazıt veya kayıt kütüphanemizde mevcut değil.",
    },
    RateLimit: {
      Title: "Hop, biraz yavaşla!",
      Description: "Çok hızlı istek gönderiyorsunuz. Lütfen tekrar denemeden önce bir süre bekleyin.",
    },
    ServerError: {
      Title: "Sunucu Hatası",
      Description:
        "Bizim tarafımızda bir sorun oluştu. Katiplerimiz bilgilendirildi ve bir çözüm üzerinde çalışıyorlar.",
    },
    Unknown: {
      Title: "Bilinmeyen Bir Hata Oluştu",
      Description:
        "Beklenmedik bir anomali isteğinizi kesintiye uğrattı. Lütfen sayfayı yenilemeyi veya geri dönmeyi deneyin.",
    },
    BadRequest: {
      Title: "Geçersiz istek",
      Description: "Bu istek doğru görünmüyor. Adresi kontrol edip tekrar deneyin.",
    },
    Forbidden: {
      Title: "Erişim kısıtlı",
      Description:
        "Bu kaynak mevcut, ancak görüntüleme izniniz yok. Bir hata olduğunu düşünüyorsanız {email} adresinden bize ulaşın.",
    },
    Maintenance: {
      Title: "Bakımdayız",
      Description:
        "Kütüphaneyi güncelliyoruz, kısa süre içinde geri döneceğiz. Kaydettiğiniz tercihler etkilenmez.",
      Status: "Yakında dönüyoruz",
    },
    Timeout: {
      Title: "Bu biraz uzun sürdü",
      Description:
        "Sunucumuz zamanında yanıt vermedi. Binlerce kez geçen kökler gibi çok büyük istekler zaman zaman zaman aşımına uğrayabilir.",
    },
    Offline: {
      Title: "Çevrimdışısınız",
      Description:
        "Scriptium'a ulaşamadık. Lütfen internet bağlantınızı kontrol edin; bağlantı geri geldiğinde sayfa kendiliğinden yenilenecek.",
    },
    Crash: {
      Title: "Bir şeyler bozuldu",
      Description: "Bu sayfa yüklenirken bir sorun oluştu. Tekrar denemek genellikle sorunu çözer.",
    },
    ContentDisabled: {
      Title: "Bu içerik devre dışı bırakıldı",
      Description: "Bu içeriği yayından kaldırdık; artık Scriptium'da bulunmuyor.",
      Status: "Kalıcı olarak kaldırıldı",
    },
    ContentTemporarilyDisabled: {
      Title: "Geçici olarak kullanılamıyor",
      Description:
        "Bu içerikteki bir sorunu düzeltirken yayını durdurduk. Düzeltme tamamlanır tamamlanmaz geri gelecek.",
      Status: "Yakında geri gelecek",
    },
    ContentUnderReview: {
      Title: "Doğruluk incelemesinde",
      Description:
        "Bu içeriğin doğru ve kaynağına sadık olduğunu kontrol ederken yayından kaldırdık. Yanlış bir şey göstermektense hiçbir şey göstermemeyi tercih ederiz.",
      Status: "İnceleniyor",
    },
    ContentLicensing: {
      Title: "Lisans nedeniyle kullanılamıyor",
      Description: "Bu içeriği yayımlama hakkına şu anda sahip olmadığımız için gösteremiyoruz.",
      Status: "İzin bekleniyor",
    },
  },
  Section: {
    Title: "Bu bölüm yüklenemedi",
    Description:
      "Sayfanın geri kalanı yüklendi, ancak bu kısım yüklenemedi. Okumaya devam edebilir ya da tekrar deneyebilirsiniz.",
  },
  Notices: {
    Disabled: {
      Title: "Devre dışı",
      Description: "Bu içerik Scriptium'dan kaldırıldı.",
    },
    TemporarilyDisabled: {
      Title: "Geçici olarak kullanılamıyor",
      Description: "Bu içerikteki bir sorunu düzeltirken yayını durdurduk. Yakında geri gelecek.",
    },
    UnderReview: {
      Title: "İnceleniyor",
      Description: "Bu içerik, kaynağına göre doğruluğu kontrol edilirken gizlendi.",
    },
    Unverified: {
      Title: "Henüz doğrulanmadı",
      Description:
        "Bu içerik henüz kaynağıyla karşılaştırılmadı, bu yüzden hatalar içerebilir. Dikkatle okuyun.",
      Badge: "Doğrulanmadı",
    },
    Licensing: {
      Title: "Lisans nedeniyle kullanılamıyor",
      Description: "Bu içeriği yayımlama hakkına şu anda sahip değiliz.",
    },
  },
  Toasts: {
    Network: {
      Title: "Sunucuya ulaşılamadı",
      Description: "Bağlantınızı kontrol edip tekrar deneyin.",
    },
    RateLimit: {
      Title: "Biraz yavaşlayın",
      Description: "Çok hızlı istek gönderiyorsunuz. Lütfen birkaç saniye bekleyin.",
    },
    Failed: {
      Title: "Bir şeyler ters gitti",
      Description: "İstek başarısız oldu. Lütfen tekrar deneyin.",
    },
  },
};
