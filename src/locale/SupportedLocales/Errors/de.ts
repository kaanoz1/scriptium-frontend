import { ErrorMessages } from "@/locale/SupportedLocales/Errors/types";

export const deErrors: ErrorMessages = {
  Actions: {
    Retry: "Erneut versuchen",
    Home: "Startseite",
    Back: "Zurück",
    Report: "Fehler melden",
  },
  Details: "Technische Details",
  Screens: {
    NotFound: {
      Title: "Nicht gefunden",
      Description:
        "Die Handschrift oder der Eintrag, den Sie suchen, ist in unserer Bibliothek nicht vorhanden.",
    },
    RateLimit: {
      Title: "Nicht so schnell!",
      Description:
        "Sie senden zu schnell Anfragen. Bitte warten Sie einen Moment, bevor Sie es erneut versuchen.",
    },
    ServerError: {
      Title: "Interner Serverfehler",
      Description:
        "Bei uns ist etwas schiefgelaufen. Unsere Schreiber sind bereits informiert und arbeiten an einer Lösung.",
    },
    Unknown: {
      Title: "Ein unbekannter Fehler ist aufgetreten",
      Description:
        "Ihre Anfrage wurde unerwartet unterbrochen. Bitte laden Sie die Seite neu oder gehen Sie zurück.",
    },
    BadRequest: {
      Title: "Ungültige Anfrage",
      Description:
        "Diese Anfrage scheint nicht zu stimmen. Prüfen Sie die Adresse und versuchen Sie es erneut.",
    },
    Forbidden: {
      Title: "Zugriff eingeschränkt",
      Description:
        "Diese Ressource existiert, aber Sie haben keine Berechtigung, sie anzusehen. Wenn Sie das für einen Fehler halten, schreiben Sie uns an {email}.",
    },
    Maintenance: {
      Title: "Wartungsarbeiten",
      Description:
        "Wir aktualisieren gerade die Bibliothek und sind in Kürze zurück. Ihre gespeicherten Einstellungen bleiben erhalten.",
      Status: "Bald wieder da",
    },
    Timeout: {
      Title: "Das dauert zu lange",
      Description:
        "Unser Server hat nicht rechtzeitig geantwortet. Sehr große Anfragen, etwa Wurzeln mit Tausenden Vorkommen, können gelegentlich eine Zeitüberschreitung auslösen.",
    },
    Offline: {
      Title: "Sie sind offline",
      Description:
        "Wir konnten Scriptium nicht erreichen. Bitte prüfen Sie Ihre Internetverbindung; die Seite lädt neu, sobald Sie wieder online sind.",
    },
    Crash: {
      Title: "Etwas ist kaputtgegangen",
      Description:
        "Beim Laden dieser Seite ist etwas schiefgelaufen. Ein erneuter Versuch behebt das meistens.",
    },
    ContentDisabled: {
      Title: "Dieser Inhalt wurde deaktiviert",
      Description:
        "Wir haben diesen Inhalt offline genommen; er ist auf Scriptium nicht mehr verfügbar.",
      Status: "Dauerhaft nicht verfügbar",
    },
    ContentTemporarilyDisabled: {
      Title: "Vorübergehend nicht verfügbar",
      Description:
        "Wir haben diesen Inhalt pausiert, während wir ein Problem damit beheben. Er ist zurück, sobald die Korrektur abgeschlossen ist.",
      Status: "Bald wieder verfügbar",
    },
    ContentUnderReview: {
      Title: "Wird auf Richtigkeit geprüft",
      Description:
        "Wir haben diesen Inhalt zurückgezogen, während wir prüfen, ob er korrekt und quellengetreu ist. Lieber zeigen wir nichts als etwas Falsches.",
      Status: "Prüfung läuft",
    },
    ContentLicensing: {
      Title: "Aus lizenzrechtlichen Gründen nicht verfügbar",
      Description:
        "Wir können diesen Inhalt nicht anzeigen, weil wir derzeit nicht die Rechte haben, ihn zu veröffentlichen.",
      Status: "Genehmigung ausstehend",
    },
  },
  Section: {
    Title: "Dieser Abschnitt konnte nicht geladen werden",
    Description:
      "Der Rest der Seite wurde geladen, dieser Teil jedoch nicht. Sie können weiterlesen oder es erneut versuchen.",
  },
  Notices: {
    Disabled: {
      Title: "Deaktiviert",
      Description: "Dieser Inhalt wurde von Scriptium entfernt.",
    },
    TemporarilyDisabled: {
      Title: "Vorübergehend nicht verfügbar",
      Description:
        "Wir haben diesen Inhalt pausiert, während wir ein Problem damit beheben. Er ist bald zurück.",
    },
    UnderReview: {
      Title: "In Prüfung",
      Description: "Dieser Inhalt ist ausgeblendet, während wir ihn mit der Quelle abgleichen.",
    },
    Unverified: {
      Title: "Noch nicht geprüft",
      Description:
        "Dieser Inhalt wurde noch nicht mit seiner Quelle abgeglichen und kann Fehler enthalten. Lesen Sie ihn mit Vorsicht.",
      Badge: "Ungeprüft",
    },
    Licensing: {
      Title: "Aus lizenzrechtlichen Gründen nicht verfügbar",
      Description: "Wir haben derzeit nicht die Rechte, diesen Inhalt zu veröffentlichen.",
    },
  },
  Toasts: {
    Network: {
      Title: "Server nicht erreichbar",
      Description: "Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.",
    },
    RateLimit: {
      Title: "Etwas langsamer, bitte",
      Description: "Sie senden zu schnell Anfragen. Bitte warten Sie ein paar Sekunden.",
    },
    Failed: {
      Title: "Etwas ist schiefgelaufen",
      Description: "Die Anfrage ist fehlgeschlagen. Bitte versuchen Sie es erneut.",
    },
  },
};
