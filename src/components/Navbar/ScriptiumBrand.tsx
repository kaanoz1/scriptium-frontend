"use client";

import React from "react";
import Image from "next/image";
import { useLocale } from "next-intl";
import { usePathname } from "@/navigation";
import ScriptiumText from "@/components/Navbar/ScriptiumText";
import { ClientUtils } from "@/util/ClientUtils";
import LoadingLink from "../LoadingLink";

type Props = {
  showText?: boolean;
};

const ScriptiumBrand: React.FC<Props> = ({ showText = true }) => {
  const pathname = usePathname();

  const locale = useLocale();
  const isHomePage = pathname === "/" && showText;

  return (
    <LoadingLink
      href={`/${locale}`}
      aria-label="Scriptium"
      className="flex items-center gap-2 sm:gap-3 group">
      <div className="relative w-10 h-10 sm:w-16 sm:h-16 shrink-0">
        <Image
          src={ClientUtils.AssetManager.ScriptiumIconLightSvg}
          alt=""
          width={96}
          height={96}
          className="dark:hidden"
        />

        <Image
          src={ClientUtils.AssetManager.ScriptiumIconDarkSvg}
          alt=""
          width={96}
          height={96}
          className="hidden dark:block"
        />
      </div>

      {isHomePage && <ScriptiumText className="hidden sm:block" />}
    </LoadingLink>
  );
};

export default ScriptiumBrand;
