export const positiveInt = (
  value: string | string[] | undefined,
): number | null => {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw || !/^\d{1,9}$/.test(raw)) return null;
  const n = Number.parseInt(raw, 10);
  return n >= 1 ? n : null;
};

export const intInRange = (
  value: string | string[] | undefined,
  min: number,
  max: number,
): number | null => {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw || !/^-?\d{1,3}$/.test(raw)) return null;
  const n = Number.parseInt(raw, 10);
  return n >= min && n <= max ? n : null;
};

export type SearchParams = Promise<
  Record<string, string | string[] | undefined>
>;
