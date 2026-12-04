import { DevelopersMessages } from "@/locale/SupportedLocales/Developers/types";

export const trDevelopers: DevelopersMessages = {
  Breadcrumb: "Geliştiriciler İçin",
  Hero: {
    Eyebrow: "Herkese açık REST API",
    Title: "Geliştiriciler İçin",
    Description:
      "Scriptium kütüphanesinin üzerine inşa edin. Kur'an'ı kelimeleri, kökleri ve mealleriyle; yüzlerce Arapça hadis eserini ve ricâl tenkidi literatürünü sade, salt okunur bir JSON API ile okuyun.",
    BaseUrl: "Temel URL",
    QuickStart: "Hızlı başlangıç",
    QuickStartDescription: "Fâtiha'nın ilk ayetini çekin. Anahtar ya da kayıt gerekmez:",
    BrowseEndpoints: "Uç noktalara göz atın",
    ViewSource: "Kaynak kodu",
    Facts: {
      NoKey: "API anahtarı yok",
      ReadOnly: "Salt okunur GET",
      Json: "JSON yanıtlar",
      Endpoints: "{count} uç nokta",
    },
  },
  Navigation: {
    Title: "Bu sayfada",
    Introduction: "Hızlı başlangıç",
    Concepts: "Temel kavramlar",
    Endpoints: "Uç noktalar",
    FairUse: "Adil kullanım ve atıf",
    Source: "Kaynak kodu",
  },
  Concepts: {
    Title: "Temel kavramlar",
    Description: "Tüm uç noktalarda geçerli birkaç kural.",
    Envelope: {
      Title: "Yanıt zarfı",
      Description:
        "Başarılı her yanıt, tek bir data alanı içeren bir JSON nesnesidir. Hatalar sarmalanmaz: doğrulama hataları geçersiz alanları listeleyen bir RFC 9110 problem belgesi, diğer hatalar kısa bir düz metin mesajı döndürür.",
      Success: "200 OK",
      ValidationError: "400 Bad Request",
    },
    StatusCodes: {
      Title: "Durum kodları",
      Description: "API yalnızca birkaç durum kodu kullanır.",
      Ok: "İstek başarılı; içerik data alanındadır.",
      BadRequest: "Bir yol ya da sorgu parametresi doğrulamadan geçemedi. Gövde, hatalı alanları errors altında listeler.",
      NotFound: "Kaynak mevcut değil; örneğin suredeki son ayetten sonraki bir ayet ya da bulunmayan bir hadis numarası.",
      TooManyRequests: "Kısa sürede çok fazla istek. Bekleyin ve üstel geri çekilmeyle yeniden deneyin.",
      ServerError: "Bizim tarafımızda bir sorun oluştu. Daha sonra yeniden deneyin; sürerse bize bildirin.",
    },
    Caching: {
      Title: "Önbellek",
      Description:
        "Tekil kaynaklar ve sabit listeler sunucuda birebir URL'ye (yol ve sorgu dizesi) göre önbelleğe alınır: varsayılan olarak 10 gün, Kur'an aramasında 30 gün, istatistiklerde bir gün, kullanım verilerinde bir saat. Sayfalı ve filtreli listeler her istekte yeniden hesaplanır. Aynı URL'leri yeniden kullanın ve mümkün olduğunca kendi tarafınızda önbelleğe alın.",
    },
    ArabicOnly: {
      Title: "Yalnızca Arapça külliyatlar (ao)",
      Description:
        "Hadis ve cerh ve ta'dil verileri Arapça kaynaklardan gelir ve ao (Arabic only) ekiyle sunulur: /api/islam/hadith/ao ve /api/islam/jarh-tadil/ao. Tercümeli külliyatlar kendi önekleriyle bunların yanına eklenecek; böylece ao yolları sabit kalır.",
    },
    Enums: {
      Title: "Enum kodları",
      Description:
        "Dereceler, türler, ravi mertebeleri ve kitap kategorileri sayı olarak döner. Sorgu filtreleri sayıyı ya da üye adını kabul eder; grade=0 ile grade=Sahih aynıdır.",
      UsedBy: "Kullanıldığı yer",
      Value: "Değer",
      Name: "Ad",
    },
    Offsets: {
      Title: "Metin konumları",
      Description:
        "matnStart/matnEnd, ravi anmaları (start/end) ve arama vurguları yarı açık [start, end) karakter aralıklarıdır. JavaScript dizeleri gibi UTF-16 kod birimleriyle sayılır; doğrudan String.prototype.slice'a verilebilir. Hadis konumları text alanına, arama vurguları ise her öğenin matn alanına göredir.",
    },
    Pagination: {
      Title: "Sayfalama",
      Description:
        "Sayfalı uç noktalar page (1'den başlar) ve pageSize (1–100 aralığına sıkıştırılır) alır; items, page, pageSize ve totalCount döndürür. Arama sayımları 10.000'de durur; bu durumda totalIsLowerBound true olur.",
    },
  },
  Endpoints: {
    Title: "Uç noktalar",
    Description: "Tüm uç noktalar GET isteklerine JSON ile yanıt verir. Yol parametreleri her rotada vurgulanmıştır.",
    Count: "{count} uç nokta",
  },
  Endpoint: {
    Parameters: "Parametreler",
    NoParameters: "Bu uç nokta parametre almaz.",
    Name: "Ad",
    Location: "Yer",
    Type: "Tür",
    Description: "Açıklama",
    Required: "zorunlu",
    Optional: "isteğe bağlı",
    Default: "Varsayılan: {value}",
    Path: "yol",
    Query: "sorgu",
    Request: "Örnek istek",
    Response: "Örnek yanıt",
    ResponseNote: "Gerçek yanıt, birkaç öğeye kısaltılmış.",
    Copy: "Kopyala",
    Copied: "Kopyalandı",
    CopyFailed: "Panoya kopyalanamadı.",
    Curl: "cURL",
    Fetch: "fetch (TypeScript)",
    CachedDays: "{count} gün önbellekte",
    CachedHours: "{count} saat önbellekte",
    Live: "Anlık hesaplanır",
    Notes: "Notlar",
  },
  Groups: {
    Chapters: {
      Title: "Kur'an · Sureler",
      Description: "114 sure; tek başına ya da tüm ayetleriyle birlikte.",
    },
    Verses: {
      Title: "Kur'an · Ayetler",
      Description: "Tüm yazım biçimleri, mealler, transliterasyonlar ve kelime kelime verilerle tekil ayetler.",
    },
    Roots: {
      Title: "Kur'an · Kökler",
      Description: "Arapça kökler ve bunlardan türeyen tüm Kur'an kelimeleri.",
    },
    Translations: {
      Title: "Kur'an · Mealler",
      Description: "Kütüphanede bulunan mealler.",
    },
    Search: {
      Title: "Kur'an · Arama",
      Description: "Ayetleri meallerinden, kelimeye ya da anlama göre bulun.",
    },
    Hadith: {
      Title: "Hadis (yalnızca Arapça)",
      Description: "Arapça hadis külliyatında kitaplar, hadisler, isnadlar, anlam grupları, konular ve tam metin arama.",
    },
    JarhTadil: {
      Title: "Cerh ve ta'dil (yalnızca Arapça)",
      Description: "Raviler, hocaları ve talebeleri ile münekkitlerin onlar hakkındaki sözleri.",
    },
    Statistics: {
      Title: "İstatistikler",
      Description: "Kütüphane geneli rakamlar ile anonim, toplu okuma etkinliği.",
    },
  },
  FairUse: {
    Title: "Adil kullanım ve atıf",
    Description: "API ücretsizdir ve anahtar gerektirmez. Böyle kalmasına yardım edin:",
    Rules: {
      Cache: "Yanıtları kendi tarafınızda önbelleğe alın; nadiren değişen verileri tekrar tekrar çekmeyin.",
      Pace: "İstek hızını makul tutun, 429 ve 5xx yanıtlarında geri çekilin ve külliyatları toplu olarak taramayın.",
      Contact: "Yoğun ya da ticari bir kullanım mı planlıyorsunuz? Önce bizimle iletişime geçin.",
    },
    Limits:
      "Hizmeti korumak için istekler önceden haber verilmeksizin sınırlandırılabilir. Scriptium beta aşamasındayken sınırlar değişebilir.",
    Attribution: {
      Title: "Atıf",
      Description:
        "API'den gelen verileri gösterdiğinizde scriptium.net bağlantısıyla Scriptium'u ve verinin geldiği asıl kaynakları anın:",
    },
    Sources: {
      Tanzil: {
        Name: "Tanzil.net",
        Description: "Kur'an metni ve mealler",
      },
      AcikKuran: {
        Name: "AçıkKuran",
        Description: "Kur'an verileri ve mealler",
      },
      HadithCorpus: {
        Name: "Arapça hadis külliyatı",
        Description: "Hadis metinleri, isnadlar, dereceler ve ricâl tenkidi",
      },
    },
    Disclaimer:
      "Dereceler ve ravi mertebeleri kaynak eserlerde kayıtlı olduğu şekliyle aktarılır; Scriptium'un hükmü değildir.",
  },
  Source: {
    Title: "Açık kaynak",
    Description: "Scriptium MIT lisanslıdır. Issue ve pull request'ler memnuniyetle karşılanır.",
    Backend: "Backend · .NET API",
    Frontend: "Frontend · Next.js",
    Scalar:
      "Backend'i yerelde Development modunda çalıştırdığınızda /scalar/v1 adresinde etkileşimli bir Scalar API referansı da sunulur.",
  },
};
