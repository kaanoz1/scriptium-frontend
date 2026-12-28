"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { LuSearch } from "react-icons/lu";
import { Button } from "@/components/ui/button";

const SearchButton: React.FC = () => {
  const t = useTranslations("Pages.Islam.Hadith.Search");

  return (
    <Button
      type="submit"
      size="lg"
      variant="ghost"
      className="shrink-0 rounded-lg px-3"
      aria-label={t("Submit")}
    >
      <LuSearch />
    </Button>
  );
};

export default SearchButton;
