export interface PreferenceStore {
  readonly storageKey: string;
  readonly savesDefaults: boolean;
  restore(saved: unknown): void;
  snapshot(): unknown;
}
