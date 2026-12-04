"use client";

import React from "react";
import { TBookCategoryWithBooks, THadithListItem, THadithSearchMode, TPaged } from "@/dto/Islam/Hadith/ArabicOnly";
import Main from "@/app/[locale]/i/h/ao/search/main";

type Props = {
  query: string;
  mode: THadithSearchMode;
  results: TPaged<THadithListItem> | null;
  categories: TBookCategoryWithBooks[];
  category: number | null;
  book: number | null;
};

const Client: React.FC<Props> = (props) => {
  return <Main {...props} />;
};

export default Client;
