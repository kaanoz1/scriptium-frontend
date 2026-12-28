"use client";

import React from "react";
import { observer } from "mobx-react-lite";
import HighlightedText from "@/app/[locale]/i/h/ao/components/HighlightedText";
import { cutBeforeMatch } from "@/components/Navbar/results/cutBeforeMatch";
import { usePreferences } from "@/context/PreferencesContext";
import { TTextRange } from "@/dto/Islam/Hadith/ArabicOnly";

type Props = {
  text: string;
  ranges: TTextRange[];
  maxLength: number;
};

const Excerpt: React.FC<Props> = observer(({ text, ranges, maxLength }) => {
  const { search } = usePreferences();
  const cut = cutBeforeMatch(text, ranges, maxLength);
  return <HighlightedText text={cut.text} ranges={search.emphasize ? cut.ranges : []} />;
});

export default Excerpt;
