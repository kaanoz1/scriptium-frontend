import { enDiscord } from "@/locale/SupportedLocales/Discord/en";

type Stringify<T> = { readonly [K in keyof T]: T[K] extends string ? string : Stringify<T[K]> };

export type DiscordMessages = Stringify<typeof enDiscord>;
