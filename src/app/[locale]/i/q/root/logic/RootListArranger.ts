import { RootWithWordCount } from "@/classes/Islam/Quran/Root/WithWordCount";
import { normalizeSearch } from "@/util/normalizeSearch";
import {
  RootSortField,
  RootSortOrder,
} from "@/app/[locale]/i/q/root/logic/RootSortOrder";

type RootComparator = (a: RootWithWordCount, b: RootWithWordCount) => number;

const ARABIC_COLLATOR = new Intl.Collator("ar");

const byArabicText: RootComparator = (a, b) =>
  ARABIC_COLLATOR.compare(a.text, b.text);

const byOccurrences: RootComparator = (a, b) =>
  a.occurrences - b.occurrences || byArabicText(a, b);

const COMPARATORS: Record<RootSortField, RootComparator> = {
  [RootSortField.Occurrences]: byOccurrences,
  [RootSortField.Alphabetical]: byArabicText,
};

export class RootListArranger {
  public constructor(private readonly roots: ReadonlyArray<RootWithWordCount>) {}

  public arrange(query: string, order: RootSortOrder): RootWithWordCount[] {
    return this.sort(this.filter(query), order);
  }

  private filter(query: string): RootWithWordCount[] {
    const normalizedQuery = normalizeSearch(query);

    if (!normalizedQuery) return [...this.roots];

    return this.roots.filter(
      (root) =>
        root.latin.toLowerCase().includes(query.trim().toLowerCase()) ||
        normalizeSearch(root.text).includes(normalizedQuery),
    );
  }

  private sort(
    roots: RootWithWordCount[],
    order: RootSortOrder,
  ): RootWithWordCount[] {
    const comparator = COMPARATORS[order.field];
    const sign = order.isAscending ? 1 : -1;

    return roots.sort((a, b) => sign * comparator(a, b));
  }
}
