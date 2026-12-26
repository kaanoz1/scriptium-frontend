import { enJarhTadil } from "@/locale/SupportedLocales/JarhTadil/en";

type Stringify<T> = { readonly [K in keyof T]: T[K] extends string ? string : Stringify<T[K]> };

export type JarhTadilMessages = Stringify<typeof enJarhTadil>;
