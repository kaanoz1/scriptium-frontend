import { DiscordMessages } from "@/locale/SupportedLocales/Discord/types";

export const deDiscord: DiscordMessages = {
  Header: {
    Eyebrow: "Discord-Bot",
    Title: "Scriptium auf Discord",
    Description:
      "Lesen Sie Verse, schlagen Sie Suren und Wurzeln nach und durchsuchen Sie Übersetzungen, ohne Ihren Server zu verlassen. Jede Antwort verlinkt auf die passende Seite bei Scriptium.",
    AddToServer: "Zum Server hinzufügen",
    InviteSoon: "Der öffentliche Einladungslink folgt in Kürze.",
  },
  Example: {
    Title: "Beispielantwort",
    Caption: "So antwortet der Bot auf diesen Befehl:",
    Chapter: "Sure {name}",
    Translation: "gewiß, mit der Erschwernis ist Erleichterung.",
    Source: "Bubenheim & Elyas",
  },
  Commands: {
    Title: "Befehle",
    Description: "Geben Sie in einem beliebigen Kanal / ein und wählen Sie einen Befehl. Felder mit Fragezeichen sind optional.",
    Try: "Beispiel",
    Groups: {
      Quran: "Koran",
      General: "Allgemein",
    },
    Items: {
      Verse: "Zeigt einen Vers auf Arabisch mit einer Übersetzung.",
      Random: "Zeigt einen zufälligen Vers.",
      Chapter: "Zeigt Namen und Verszahl einer Sure mit einem Link zum Lesen.",
      Search: "Findet Verse anhand von Wörtern in den Übersetzungen. Derzeit sind nur Buchstaben des englischen Alphabets möglich.",
      Root: "Zeigt, wie oft eine arabische Wurzel im Koran vorkommt. Eingabe in lateinischer oder arabischer Schrift.",
      Translations: "Listet die verfügbaren Übersetzungen nach Sprache auf.",
      Help: "Listet alle Befehle auf. Nur Sie sehen die Antwort.",
      About: "Stellt Scriptium mit Links vor.",
      Ping: "Prüft, ob der Bot antwortet.",
      Invite: "Gibt den Link aus, mit dem Sie den Bot zu einem Server hinzufügen. Nur Sie sehen die Antwort.",
    },
  },
};
