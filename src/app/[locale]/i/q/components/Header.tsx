"use client";

import { useTranslations } from "next-intl";
import PageHeader from "@/components/Page/PageHeader";

const Header = () => {
  const t = useTranslations("Pages.Islam.Quran.Components.Header");
  const it = useTranslations("Terms.Islam");

  return (
    <PageHeader
      eyebrow={it("this")}
      title={t("Header")}
      native="القرآن الكريم"
      nativeClassName="font-arabic"
      description={t("Description")}
    />
  );
};

export default Header;
