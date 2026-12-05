import { IconType } from "react-icons";
import { FiAlertOctagon } from "react-icons/fi";
import {
  LuBan,
  LuBug,
  LuCircleSlash,
  LuConstruction,
  LuEyeOff,
  LuFileQuestion,
  LuHourglass,
  LuPause,
  LuScale,
  LuServerCrash,
  LuShieldQuestion,
  LuTimer,
  LuWifiOff,
} from "react-icons/lu";
import { ErrorMessages } from "@/locale/SupportedLocales/Errors/types";
import { ErrorTone } from "@/util/components/Error/errorTones";

export type ErrorAction = "retry" | "home" | "back";

type ScreenMessages = ErrorMessages["Screens"];

type ScreenWithStatus = {
  [K in keyof ScreenMessages]: ScreenMessages[K] extends { Status: string }
    ? K
    : never;
}[keyof ScreenMessages];

type ScreenStatus =
  | { messages: ScreenWithStatus; status: "static" | "pulse" }
  | { messages: keyof ScreenMessages; status?: never };

export type ErrorScreenDefinition = ScreenStatus & {
  icon: IconType;
  tone: ErrorTone;
  actions: readonly ErrorAction[];
  reloadWhenOnline?: boolean;
};

export const ERROR_SCREENS = {
  notFound: {
    messages: "NotFound",
    icon: LuFileQuestion,
    tone: "blue",
    actions: ["home"],
  },
  rateLimit: {
    messages: "RateLimit",
    icon: LuTimer,
    tone: "amber",
    actions: ["retry"],
  },
  serverError: {
    messages: "ServerError",
    icon: LuServerCrash,
    tone: "destructive",
    actions: ["retry", "home"],
  },
  unknown: {
    messages: "Unknown",
    icon: FiAlertOctagon,
    tone: "purple",
    actions: ["retry", "home"],
  },
  badRequest: {
    messages: "BadRequest",
    icon: LuCircleSlash,
    tone: "orange",
    actions: ["back", "home"],
  },
  forbidden: {
    messages: "Forbidden",
    icon: LuBan,
    tone: "rose",
    actions: ["home"],
  },
  maintenance: {
    messages: "Maintenance",
    status: "pulse",
    icon: LuConstruction,
    tone: "sky",
    actions: ["retry"],
  },
  timeout: {
    messages: "Timeout",
    icon: LuHourglass,
    tone: "yellow",
    actions: ["retry", "home"],
  },
  offline: {
    messages: "Offline",
    icon: LuWifiOff,
    tone: "slate",
    actions: ["retry"],
    reloadWhenOnline: true,
  },
  crash: {
    messages: "Crash",
    icon: LuBug,
    tone: "red",
    actions: ["retry", "home"],
  },
  contentDisabled: {
    messages: "ContentDisabled",
    status: "static",
    icon: LuEyeOff,
    tone: "zinc",
    actions: ["back"],
  },
  contentTemporarilyDisabled: {
    messages: "ContentTemporarilyDisabled",
    status: "pulse",
    icon: LuPause,
    tone: "sky",
    actions: ["back"],
  },
  contentUnderReview: {
    messages: "ContentUnderReview",
    status: "pulse",
    icon: LuShieldQuestion,
    tone: "amber",
    actions: ["back"],
  },
  contentLicensing: {
    messages: "ContentLicensing",
    status: "static",
    icon: LuScale,
    tone: "violet",
    actions: ["back"],
  },
} as const satisfies Record<string, ErrorScreenDefinition>;

export type ErrorKind = keyof typeof ERROR_SCREENS;

export const ERROR_KINDS = Object.keys(ERROR_SCREENS) as ErrorKind[];
