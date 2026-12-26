export const PREFERENCES_COOKIE = "scriptium_prefs";

export type PreferencesSnapshot = Record<string, unknown>;

export const parsePreferencesSnapshot = (
  raw: string | undefined,
): PreferencesSnapshot => {
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    return typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)
      ? (parsed as PreferencesSnapshot)
      : {};
  } catch {
    return {};
  }
};
