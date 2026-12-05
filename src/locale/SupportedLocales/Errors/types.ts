import { enErrors } from "@/locale/SupportedLocales/Errors/en";

type Stringify<T> = { readonly [K in keyof T]: T[K] extends string ? string : Stringify<T[K]> };

export type ErrorMessages = Stringify<typeof enErrors>;
