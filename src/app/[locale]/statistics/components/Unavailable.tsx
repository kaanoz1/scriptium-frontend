"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import SectionError from "@/util/components/Error/SectionError";

const Unavailable: React.FC = () => {
  const router = useRouter();
  const t = useTranslations("Pages.Statistics.Unavailable");

  return (
    <SectionError title={t("Title")} description={t("Description")} onRetry={() => router.refresh()} />
  );
};

export default Unavailable;
