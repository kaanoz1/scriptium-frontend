import { DiscordMessages } from "@/locale/SupportedLocales/Discord/types";

export const zhDiscord: DiscordMessages = {
  Header: {
    Eyebrow: "Discord 机器人",
    Title: "在 Discord 上使用 Scriptium",
    Description: "无需离开服务器，即可阅读经文、查询章节与词根，并搜索译文。每条回复都附有 Scriptium 对应页面的链接。",
    AddToServer: "添加到服务器",
    InviteSoon: "公开邀请链接即将推出。",
  },
  Example: {
    Title: "回复示例",
    Caption: "机器人对这条命令的回复：",
    Chapter: "{name}章",
    Translation: "与艰难相伴的，确是容易，",
    Source: "Ma Jian",
  },
  Commands: {
    Title: "命令",
    Description: "在任意频道输入 / 并选择命令。带问号的字段为可选项。",
    Try: "示例",
    Groups: {
      Quran: "古兰经",
      General: "通用",
    },
    Items: {
      Verse: "显示一节经文的阿拉伯文及译文。",
      Random: "随机显示一节经文。",
      Chapter: "显示章节名称和节数，并附上阅读链接。",
      Search: "按译文中的词语查找经文。目前仅支持英文字母。",
      Root: "显示某个阿拉伯语词根在古兰经中出现的次数。可用拉丁字母或阿拉伯字母输入。",
      Translations: "按语言列出可用的译本。",
      Help: "列出所有命令。回复仅您可见。",
      About: "介绍 Scriptium 并附上链接。",
      Ping: "检查机器人是否正常响应。",
      Invite: "提供将机器人添加到服务器的链接。回复仅您可见。",
    },
  },
  Tips: {
    Title: "使用须知",
    Autocomplete: {
      Title: "输入时自动提示",
      Description: "章节、译本和词根字段会在输入时显示匹配项，无需记住编号。",
    },
    Language: {
      Title: "跟随您的 Discord 语言",
      Description: "未选择译本时，机器人会使用您的 Discord 语言对应的译本；如果没有，则使用英文译本。机器人自身的消息为英文。",
    },
    Permissions: {
      Title: "所需权限很少",
      Description: "仅需要发送消息和嵌入链接的权限，不会读取服务器中的消息。",
    },
  },
};
