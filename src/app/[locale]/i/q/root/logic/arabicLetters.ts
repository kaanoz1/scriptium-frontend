import { Locale } from "@/locale/config";

export type ArabicLetter = { letter: string; code: string; name: Record<Locale, string> };

export const ARABIC_LETTERS: readonly ArabicLetter[] = [
  { letter: "ا", code: "A", name: { en: "alif", tr: "elif", de: "alif", zh: "alif" } },
  { letter: "ب", code: "b", name: { en: "ba", tr: "be", de: "ba", zh: "ba" } },
  { letter: "ت", code: "t", name: { en: "ta", tr: "te", de: "ta", zh: "ta" } },
  { letter: "ث", code: "v", name: { en: "tha", tr: "se", de: "tha", zh: "tha" } },
  { letter: "ج", code: "j", name: { en: "jim", tr: "cim", de: "dschim", zh: "jim" } },
  { letter: "ح", code: "H", name: { en: "ḥa", tr: "ha", de: "ḥa", zh: "ḥa" } },
  { letter: "خ", code: "x", name: { en: "kha", tr: "hı", de: "cha", zh: "kha" } },
  { letter: "د", code: "d", name: { en: "dal", tr: "dal", de: "dal", zh: "dal" } },
  { letter: "ذ", code: "p", name: { en: "dhal", tr: "zel", de: "dhal", zh: "dhal" } },
  { letter: "ر", code: "r", name: { en: "ra", tr: "ra", de: "ra", zh: "ra" } },
  { letter: "ز", code: "z", name: { en: "zay", tr: "ze", de: "zay", zh: "zay" } },
  { letter: "س", code: "s", name: { en: "sin", tr: "sin", de: "sin", zh: "sin" } },
  { letter: "ش", code: "$", name: { en: "shin", tr: "şın", de: "schin", zh: "shin" } },
  { letter: "ص", code: "S", name: { en: "ṣad", tr: "sad", de: "ṣad", zh: "ṣad" } },
  { letter: "ض", code: "D", name: { en: "ḍad", tr: "dad", de: "ḍad", zh: "ḍad" } },
  { letter: "ط", code: "T", name: { en: "ṭa", tr: "tı", de: "ṭa", zh: "ṭa" } },
  { letter: "ظ", code: "Z", name: { en: "ẓa", tr: "zı", de: "ẓa", zh: "ẓa" } },
  { letter: "ع", code: "E", name: { en: "ʿayn", tr: "ayn", de: "ʿain", zh: "ʿayn" } },
  { letter: "غ", code: "g", name: { en: "ghayn", tr: "gayn", de: "ghain", zh: "ghayn" } },
  { letter: "ف", code: "f", name: { en: "fa", tr: "fe", de: "fa", zh: "fa" } },
  { letter: "ق", code: "q", name: { en: "qaf", tr: "kaf", de: "qaf", zh: "qaf" } },
  { letter: "ك", code: "k", name: { en: "kaf", tr: "kef", de: "kaf", zh: "kaf" } },
  { letter: "ل", code: "l", name: { en: "lam", tr: "lam", de: "lam", zh: "lam" } },
  { letter: "م", code: "m", name: { en: "mim", tr: "mim", de: "mim", zh: "mim" } },
  { letter: "ن", code: "n", name: { en: "nun", tr: "nun", de: "nun", zh: "nun" } },
  { letter: "ه", code: "h", name: { en: "ha", tr: "he", de: "ha", zh: "ha" } },
  { letter: "و", code: "w", name: { en: "waw", tr: "vav", de: "waw", zh: "waw" } },
  { letter: "ي", code: "y", name: { en: "ya", tr: "ye", de: "ya", zh: "ya" } },
];
