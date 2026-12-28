type Candidate = { id: number; language?: { code: string } | null };

const DEFAULT_TRANSLATION_ID = 1;

export const defaultTranslation = <T extends Candidate>(
  translations: ReadonlyArray<T>,
  locale: string,
): T | undefined =>
  translations.find((t) => t.language?.code === locale) ??
  translations.find((t) => t.id === DEFAULT_TRANSLATION_ID) ??
  translations[0];
