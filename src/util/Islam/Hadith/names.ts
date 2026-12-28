import { TBookPlain } from "@/dto/Islam/Hadith/ArabicOnly";

type NamedPerson = { name: string; nickname?: string | null };

export const shortName = ({ name, nickname }: NamedPerson): string => nickname || name;

export const fullNameIfDifferent = ({ name, nickname }: NamedPerson): string | undefined =>
  nickname && nickname !== name ? name : undefined;

export const authorWithDeathYear = ({
  authorName,
  authorDeathYear,
}: Pick<TBookPlain, "authorName" | "authorDeathYear">): string =>
  authorDeathYear ? `${authorName} (ت ${authorDeathYear}هـ)` : authorName;
