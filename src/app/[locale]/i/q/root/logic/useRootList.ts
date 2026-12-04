"use client";

import { useMemo, useState } from "react";
import { RootWithWordCount } from "@/classes/Islam/Quran/Root/WithWordCount";
import { RootListArranger } from "@/app/[locale]/i/q/root/logic/RootListArranger";
import {
  RootSortField,
  RootSortOrder,
} from "@/app/[locale]/i/q/root/logic/RootSortOrder";

export type RootList = {
  roots: RootWithWordCount[];
  query: string;
  order: RootSortOrder;
  setQuery: (query: string) => void;
  selectField: (field: RootSortField) => void;
  toggleDirection: () => void;
};

export const useRootList = (allRoots: RootWithWordCount[]): RootList => {
  const [query, setQuery] = useState("");
  const [order, setOrder] = useState(RootSortOrder.DEFAULT);

  const arranger = useMemo(() => new RootListArranger(allRoots), [allRoots]);
  const roots = useMemo(
    () => arranger.arrange(query, order),
    [arranger, query, order],
  );

  return {
    roots,
    query,
    order,
    setQuery,
    selectField: (field) => setOrder((current) => current.withField(field)),
    toggleDirection: () => setOrder((current) => current.withToggledDirection()),
  };
};
