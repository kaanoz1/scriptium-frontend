export interface PreferenceStore {
  readonly storageKey: string;
  restore(saved: unknown): void;
  snapshot(): unknown;
}
