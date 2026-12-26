import { RootPlain } from "@/classes/Islam/Quran/Root/Plain";

export const createRootShareText = (
  root: RootPlain,
  url: string,
  quranLabel: string,
  rootLabel: string,
) => `${quranLabel}, ${rootLabel}: ${root.text} - ${root.latin}\n\n${url}`;
