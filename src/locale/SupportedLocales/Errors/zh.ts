import { ErrorMessages } from "@/locale/SupportedLocales/Errors/types";

export const zhErrors: ErrorMessages = {
  Actions: {
    Retry: "重试",
    Home: "首页",
    Back: "返回",
    Report: "报告错误",
  },
  Details: "技术详情",
  Screens: {
    NotFound: {
      Title: "未找到",
      Description: "您要找的抄本或条目不在我们的图书馆中。",
    },
    RateLimit: {
      Title: "请慢一点！",
      Description: "您的请求过于频繁，请稍候再试。",
    },
    ServerError: {
      Title: "服务器内部错误",
      Description: "我们这边出了点问题，已经通知相关人员，正在修复。",
    },
    Unknown: {
      Title: "发生未知错误",
      Description: "您的请求意外中断。请刷新页面或返回上一页。",
    },
    BadRequest: {
      Title: "无效的请求",
      Description: "此请求似乎有误。请检查网址后重试。",
    },
    Forbidden: {
      Title: "访问受限",
      Description: "该资源存在，但您没有查看权限。如果您认为这是个错误，请通过 {email} 联系我们。",
    },
    Maintenance: {
      Title: "维护中",
      Description: "我们正在更新图书馆，很快就会恢复。您保存的偏好设置不会受到影响。",
      Status: "即将恢复",
    },
    Timeout: {
      Title: "响应时间过长",
      Description: "我们的服务器未能及时响应。非常大的请求（例如出现数千次的词根）偶尔会超时。",
    },
    Offline: {
      Title: "您已离线",
      Description: "我们无法连接到 Scriptium。请检查您的网络连接；恢复联网后页面会自动重新加载。",
    },
    Crash: {
      Title: "出了点问题",
      Description: "加载此页面时出错。重试通常可以解决问题。",
    },
    ContentDisabled: {
      Title: "此内容已被停用",
      Description: "我们已将此内容下线，Scriptium 上不再提供。",
      Status: "永久不可用",
    },
    ContentTemporarilyDisabled: {
      Title: "暂时不可用",
      Description: "我们在修复此内容的问题期间暂停了它的展示。修复完成后会立即恢复。",
      Status: "即将恢复",
    },
    ContentUnderReview: {
      Title: "正在核查准确性",
      Description:
        "我们已暂时撤下此内容，以核实其准确性以及是否忠实于原文。我们宁可不显示，也不愿显示错误的内容。",
      Status: "核查中",
    },
    ContentLicensing: {
      Title: "因授权原因不可用",
      Description: "由于我们目前没有发布此内容的权利，因此无法显示。",
      Status: "等待授权",
    },
  },
  Section: {
    Title: "此部分加载失败",
    Description: "页面的其余部分已加载，但这一部分未能加载。您可以继续阅读或重试。",
  },
  Notices: {
    Disabled: {
      Title: "已停用",
      Description: "此内容已从 Scriptium 移除。",
    },
    TemporarilyDisabled: {
      Title: "暂时不可用",
      Description: "我们在修复此内容的问题期间暂停了它的展示，很快就会恢复。",
    },
    UnderReview: {
      Title: "核查中",
      Description: "在根据原文核实其准确性期间，此内容已被隐藏。",
    },
    Unverified: {
      Title: "尚未核实",
      Description: "此内容尚未与原文核对，可能存在错误，请谨慎阅读。",
      Badge: "未核实",
    },
    Licensing: {
      Title: "因授权原因不可用",
      Description: "我们目前没有发布此内容的权利。",
    },
  },
  Toasts: {
    Network: {
      Title: "无法连接服务器",
      Description: "请检查您的网络连接后重试。",
    },
    RateLimit: {
      Title: "请慢一点",
      Description: "您的请求过于频繁，请稍等几秒。",
    },
    Failed: {
      Title: "出了点问题",
      Description: "请求失败，请重试。",
    },
  },
};
