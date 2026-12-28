import { useTranslations } from "next-intl";
import { gradeInfo, rankInfo, Tone, typeInfo } from "@/util/Islam/Hadith/Codes";

export type CodeKind = "grade" | "type" | "rank";

export type CodeLabel = { label: string; arabic: string; tone: Tone };

export const useCodeLabel = (kind: CodeKind): ((code: number) => CodeLabel) => {
  const t = useTranslations("Pages.Islam.Hadith");

  return (code) => {
    if (kind === "grade") {
      const { key, arabic, tone } = gradeInfo(code);
      return { label: t(`Grades.${key}`), arabic, tone };
    }
    if (kind === "type") {
      const { key, arabic, tone } = typeInfo(code);
      return { label: t(`Types.${key}`), arabic, tone };
    }
    const { key, arabic, tone } = rankInfo(code);
    return { label: t(`Ranks.${key}`), arabic, tone };
  };
};
