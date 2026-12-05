import { DevelopersMessages } from "@/locale/SupportedLocales/Developers/types";

export const deDevelopers: DevelopersMessages = {
  Breadcrumb: "Für Entwickler",
  Hero: {
    Eyebrow: "Öffentliche REST-API",
    Title: "Für Entwickler",
    Description:
      "Bauen Sie auf der Scriptium-Bibliothek auf: den Koran mit Wörtern, Wurzeln und Übersetzungen, Hunderte arabischer Hadith-Sammlungen und die Literatur der Überliefererkritik – über eine einfache JSON-API, die nur Lesezugriff bietet.",
    BaseUrl: "Basis-URL",
    QuickStart: "Schnellstart",
    QuickStartDescription:
      "Rufen Sie den ersten Vers der al-Fātiḥa ab – ohne Schlüssel, ohne Registrierung:",
    BrowseEndpoints: "Endpunkte ansehen",
    ViewSource: "Quellcode ansehen",
    Facts: {
      NoKey: "Kein API-Schlüssel",
      ReadOnly: "Nur lesende GET-Anfragen",
      Json: "Antworten in JSON",
      Endpoints: "{count} Endpunkte",
    },
  },
  Navigation: {
    Title: "Auf dieser Seite",
    Introduction: "Schnellstart",
    Concepts: "Grundbegriffe",
    Endpoints: "Endpunkte",
    FairUse: "Faire Nutzung & Quellenangabe",
    Source: "Quellcode",
  },
  Concepts: {
    Title: "Grundbegriffe",
    Description: "Einige Konventionen gelten für alle Endpunkte.",
    Envelope: {
      Title: "Antwortformat",
      Description:
        "Jede erfolgreiche Antwort ist ein JSON-Objekt mit einer einzigen Eigenschaft data. Fehler werden nicht eingebettet: Validierungsfehler liefern ein Problem-Dokument nach RFC 9110 mit den ungültigen Feldern, alle anderen Fehler eine kurze Klartextmeldung.",
      Success: "200 OK",
      ValidationError: "400 Bad Request",
    },
    StatusCodes: {
      Title: "Statuscodes",
      Description: "Die API verwendet nur wenige Statuscodes.",
      Ok: "Die Anfrage war erfolgreich; die Nutzdaten stehen in data.",
      BadRequest:
        "Ein Pfad- oder Query-Parameter ist ungültig. Die betroffenen Felder stehen im Antworttext unter errors.",
      NotFound:
        "Die Ressource existiert nicht, etwa ein Vers jenseits des Endes seiner Sure oder eine nicht vorhandene Hadith-Nummer.",
      TooManyRequests:
        "Zu viele Anfragen in kurzer Zeit. Warten Sie und versuchen Sie es dann mit exponentiell wachsenden Abständen erneut.",
      ServerError:
        "Bei uns ist etwas schiefgelaufen. Versuchen Sie es später erneut und melden Sie den Fehler, falls er bestehen bleibt.",
    },
    Caching: {
      Title: "Caching",
      Description:
        "Einzelne Ressourcen und feste Listen werden auf dem Server pro exakter URL (Pfad und Query-String) zwischengespeichert: standardmäßig 10 Tage, 30 Tage für die Koransuche, einen Tag für Statistiken und eine Stunde für Nutzungszahlen. Seitenweise und gefilterte Listen werden bei jeder Anfrage neu berechnet. Verwenden Sie identische URLs wieder und speichern Sie, wo immer möglich, auch auf Ihrer Seite zwischen.",
    },
    ArabicOnly: {
      Title: "Rein arabische Korpora (ao)",
      Description:
        "Die Daten zu Hadith und Jarh wa Ta'dil stammen aus arabischen Quellen und liegen unter dem Suffix ao (arabic only): /api/islam/hadith/ao und /api/islam/jarh-tadil/ao. Übersetzte Korpora kommen künftig mit eigenen Präfixen daneben hinzu, sodass die ao-Routen stabil bleiben.",
    },
    Enums: {
      Title: "Enum-Codes",
      Description:
        "Bewertungen, Typen, Ränge und Buchgattungen werden als Zahlen zurückgegeben. Query-Filter akzeptieren entweder die Zahl oder den Namen des Werts, grade=0 und grade=Sahih sind also gleichwertig.",
      UsedBy: "Verwendet von",
      Value: "Wert",
      Name: "Name",
    },
    Offsets: {
      Title: "Textpositionen",
      Description:
        "matnStart/matnEnd, Nennungen von Überlieferern (start/end) und Suchtreffer sind halboffene Zeichenbereiche [start, end). Gezählt werden UTF-16-Codeeinheiten, genau wie bei JavaScript-Strings, sodass sie direkt an String.prototype.slice übergeben werden können. Hadith-Positionen beziehen sich auf text, Suchtreffer auf den matn des jeweiligen Eintrags.",
    },
    Pagination: {
      Title: "Seitenweise Abfrage",
      Description:
        "Seitenweise Endpunkte nehmen page (ab 1) und pageSize (auf 1–100 begrenzt) entgegen und liefern items, page, pageSize und totalCount. Bei der Suche endet die Zählung bei 10.000; in diesem Fall ist totalIsLowerBound true.",
    },
  },
  Endpoints: {
    Title: "Endpunkte",
    Description:
      "Jeder Endpunkt beantwortet GET-Anfragen und liefert JSON. Pfadparameter sind in jeder Route hervorgehoben.",
    Count: "{count, plural, one {# Endpunkt} other {# Endpunkte}}",
  },
  Endpoint: {
    Parameters: "Parameter",
    NoParameters: "Dieser Endpunkt hat keine Parameter.",
    Name: "Name",
    Location: "Ort",
    Type: "Typ",
    Description: "Beschreibung",
    Required: "erforderlich",
    Optional: "optional",
    Default: "Standard: {value}",
    Path: "Pfad",
    Query: "Query",
    Request: "Beispielanfrage",
    Response: "Beispielantwort",
    ResponseNote: "Echte Antwort, auf wenige Einträge gekürzt.",
    Copy: "Kopieren",
    Copied: "Kopiert",
    CopyFailed: "Kopieren in die Zwischenablage fehlgeschlagen.",
    Curl: "cURL",
    Fetch: "fetch (TypeScript)",
    CachedDays: "{count, plural, one {# Tag} other {# Tage}} im Cache",
    CachedHours: "{count, plural, one {# Stunde} other {# Stunden}} im Cache",
    Live: "Live berechnet",
    Notes: "Hinweise",
  },
  Groups: {
    Chapters: {
      Title: "Koran · Suren",
      Description: "Die 114 Suren, einzeln oder mit allen ihren Versen.",
    },
    Verses: {
      Title: "Koran · Verse",
      Description:
        "Einzelne Verse mit allen Schriftvarianten, Übersetzungen, Transliterationen und Wort-für-Wort-Daten.",
    },
    Roots: {
      Title: "Koran · Wurzeln",
      Description: "Arabische Wurzeln und alle davon abgeleiteten Wörter des Korans.",
    },
    Translations: {
      Title: "Koran · Übersetzungen",
      Description: "Die in der Bibliothek verfügbaren Übersetzungen.",
    },
    Search: {
      Title: "Koran · Suche",
      Description: "Verse über ihre Übersetzungen finden – nach Wörtern oder nach Bedeutung.",
    },
    Hadith: {
      Title: "Hadith (nur Arabisch)",
      Description:
        "Bücher, Hadithe, Überlieferungsketten, Bedeutungsgruppen, Themen und Volltextsuche im arabischen Hadith-Korpus.",
    },
    JarhTadil: {
      Title: "Jarh wa Ta'dil (nur Arabisch)",
      Description: "Überlieferer, ihre Lehrer und Schüler und die Urteile der Kritiker über sie.",
    },
    Statistics: {
      Title: "Statistik",
      Description: "Kennzahlen der gesamten Bibliothek und anonyme, zusammengefasste Leseaktivität.",
    },
  },
  FairUse: {
    Title: "Faire Nutzung & Quellenangabe",
    Description:
      "Die API ist kostenlos und braucht keinen Schlüssel. Bitte helfen Sie mit, dass das so bleibt:",
    Rules: {
      Cache:
        "Speichern Sie Antworten auf Ihrer Seite zwischen und rufen Sie selten geänderte Daten nicht immer wieder ab.",
      Pace:
        "Halten Sie die Anfragerate maßvoll, warten Sie bei 429- und 5xx-Antworten ab und laden Sie die Korpora nicht massenhaft herunter.",
      Contact: "Sie planen eine intensive oder kommerzielle Nutzung? Sprechen Sie uns vorher an.",
    },
    Limits:
      "Anfragen können ohne Vorankündigung begrenzt werden, um den Dienst zu schützen. Solange Scriptium in der Beta-Phase ist, können sich die Grenzen ändern.",
    Attribution: {
      Title: "Quellenangabe",
      Description:
        "Wenn Sie Daten aus der API anzeigen, nennen Sie Scriptium mit einem Link auf scriptium.net sowie die ursprünglichen Quellen der Daten:",
    },
    Sources: {
      Tanzil: {
        Name: "Tanzil.net",
        Description: "Korantext und Übersetzungen",
      },
      AcikKuran: {
        Name: "AçıkKuran",
        Description: "Korandaten und Übersetzungen",
      },
      HadithCorpus: {
        Name: "Arabisches Hadith-Korpus",
        Description: "Hadith-Texte, Überlieferungsketten, Bewertungen und Überliefererkritik",
      },
    },
    Disclaimer:
      "Bewertungen und Ränge der Überlieferer werden so wiedergegeben, wie sie in den Quellwerken stehen; sie sind keine Urteile von Scriptium.",
  },
  Source: {
    Title: "Open Source",
    Description: "Scriptium steht unter der MIT-Lizenz. Issues und Pull Requests sind willkommen.",
    Backend: "Backend · .NET-API",
    Frontend: "Frontend · Next.js",
    Scalar:
      "Wenn Sie das Backend lokal im Development-Modus starten, steht unter /scalar/v1 zusätzlich eine interaktive Scalar-API-Referenz bereit.",
  },
};
