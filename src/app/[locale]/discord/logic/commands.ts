import { SystemLanguage } from "@/locale/SystemLanguage";

type DiscordCommands = SystemLanguage["Pages"]["Discord"]["Commands"];

export type BotCommand = {
  id: keyof DiscordCommands["Items"];
  name: string;
  options?: string[];
  example?: string;
};

export type BotCommandGroup = {
  id: keyof DiscordCommands["Groups"];
  commands: BotCommand[];
};

export const BOT_COMMAND_GROUPS: BotCommandGroup[] = [
  {
    id: "Quran",
    commands: [
      {
        id: "Verse",
        name: "/quran verse",
        options: ["chapter", "verse", "translation?"],
        example: "/quran verse chapter:2 verse:255",
      },
      { id: "Random", name: "/quran random", options: ["translation?"] },
      {
        id: "Chapter",
        name: "/quran chapter",
        options: ["number"],
        example: "/quran chapter number:16",
      },
      {
        id: "Search",
        name: "/quran search",
        options: ["query"],
        example: "/quran search query:mercy",
      },
      {
        id: "Root",
        name: "/quran root",
        options: ["root"],
        example: "/quran root root:ktb",
      },
      { id: "Translations", name: "/quran translations" },
    ],
  },
  {
    id: "General",
    commands: [
      { id: "Help", name: "/help" },
      { id: "About", name: "/about" },
      { id: "Ping", name: "/ping" },
      { id: "Invite", name: "/invite" },
    ],
  },
];
