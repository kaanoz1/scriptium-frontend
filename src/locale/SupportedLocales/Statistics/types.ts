import { enStatistics } from "@/locale/SupportedLocales/Statistics/en";

type Stringify<T> = { readonly [K in keyof T]: T[K] extends string ? string : Stringify<T[K]> };

export type StatisticsMessages = Stringify<typeof enStatistics>;
