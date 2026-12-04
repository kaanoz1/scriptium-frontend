export enum RootSortField {
  Occurrences = "Occurrences",
  Alphabetical = "Alphabetical",
}

export enum SortDirection {
  Ascending = "Ascending",
  Descending = "Descending",
}

export class RootSortOrder {
  public static readonly DEFAULT = new RootSortOrder(
    RootSortField.Occurrences,
    SortDirection.Descending,
  );

  public constructor(
    public readonly field: RootSortField,
    public readonly direction: SortDirection,
  ) {}

  public withField(field: RootSortField): RootSortOrder {
    if (field === this.field) return this;

    return new RootSortOrder(field, RootSortOrder.naturalDirectionOf(field));
  }

  public withToggledDirection(): RootSortOrder {
    const direction =
      this.direction === SortDirection.Ascending
        ? SortDirection.Descending
        : SortDirection.Ascending;

    return new RootSortOrder(this.field, direction);
  }

  public get isAscending(): boolean {
    return this.direction === SortDirection.Ascending;
  }

  private static naturalDirectionOf(field: RootSortField): SortDirection {
    return field === RootSortField.Occurrences
      ? SortDirection.Descending
      : SortDirection.Ascending;
  }
}
