"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { Link, usePathname } from "@/navigation";
import { Locale } from "@/locale/config";

type Props = Omit<
  React.ComponentProps<typeof Link>,
  "href" | "locale" | "replace" | "prefetch"
> & {
  locale: Locale;
};

const LanguageLink: React.FC<Props> = ({ locale, ...props }) => {
  const pathname = usePathname();
  const query = useSearchParams().toString();

  return (
    <Link
      {...props}
      href={query ? `${pathname}?${query}` : pathname}
      locale={locale}
      hrefLang={locale}
      prefetch={false}
      replace
    />
  );
};

export default LanguageLink;
