import { IconType } from "react-icons";
import { LuEyeOff, LuPause, LuScale, LuShieldQuestion } from "react-icons/lu";
import { ErrorMessages } from "@/locale/SupportedLocales/Errors/types";
import { ErrorTone } from "@/util/components/Error/errorTones";

export type ContentNoticeDefinition = {
  messages: Exclude<keyof ErrorMessages["Notices"], "Unverified">;
  icon: IconType;
  tone: ErrorTone;
};

export const CONTENT_NOTICES = {
  disabled: { messages: "Disabled", icon: LuEyeOff, tone: "zinc" },
  temporarilyDisabled: {
    messages: "TemporarilyDisabled",
    icon: LuPause,
    tone: "sky",
  },
  underReview: {
    messages: "UnderReview",
    icon: LuShieldQuestion,
    tone: "amber",
  },
  licensing: { messages: "Licensing", icon: LuScale, tone: "violet" },
} as const satisfies Record<string, ContentNoticeDefinition>;

export type ContentNoticeKind = keyof typeof CONTENT_NOTICES;

export const CONTENT_NOTICE_KINDS = Object.keys(
  CONTENT_NOTICES,
) as ContentNoticeKind[];
