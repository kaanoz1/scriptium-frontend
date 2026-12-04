import { enDevelopers } from "@/locale/SupportedLocales/Developers/en";

type Stringify<T> = { readonly [K in keyof T]: T[K] extends string ? string : Stringify<T[K]> };

export type DevelopersMessages = Stringify<typeof enDevelopers>;
