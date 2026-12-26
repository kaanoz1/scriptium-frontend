import { enHadith } from "@/locale/SupportedLocales/Hadith/en";

type Stringify<T> = { readonly [K in keyof T]: T[K] extends string ? string : Stringify<T[K]> };

export type HadithMessages = Stringify<typeof enHadith>;
