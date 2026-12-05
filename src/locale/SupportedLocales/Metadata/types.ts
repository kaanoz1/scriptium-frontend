import { enMetadata } from "@/locale/SupportedLocales/Metadata/en";

type Stringify<T> = { readonly [K in keyof T]: T[K] extends string ? string : Stringify<T[K]> };

export type MetadataMessages = Stringify<typeof enMetadata>;
