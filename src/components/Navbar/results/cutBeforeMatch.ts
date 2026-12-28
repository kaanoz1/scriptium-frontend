import { TTextRange } from "@/dto/Islam/Hadith/ArabicOnly";

type Cut = { text: string; ranges: TTextRange[] };

const ELLIPSIS = "… ";
const CONTEXT_BEFORE_MATCH = 40;

export const cutBeforeMatch = (text: string, ranges: TTextRange[], maxLength: number): Cut => {
  const first = ranges[0]?.start ?? 0;
  if (text.length <= maxLength || first <= maxLength / 2) return { text, ranges };

  const space = text.lastIndexOf(" ", first - CONTEXT_BEFORE_MATCH);
  const start = space < 0 ? Math.max(0, first - CONTEXT_BEFORE_MATCH) : space + 1;
  if (start === 0) return { text, ranges };

  const shift = ELLIPSIS.length - start;
  return {
    text: ELLIPSIS + text.slice(start),
    ranges: ranges.map((range) => ({ start: range.start + shift, end: range.end + shift })),
  };
};
