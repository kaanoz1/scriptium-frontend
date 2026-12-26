"use client";

import React from "react";
import { observer } from "mobx-react-lite";
import { ClientUtils } from "@/util/ClientUtils";
import { RootPlain } from "@/classes/Islam/Quran/Root/Plain";

import AudioPlayButton from "@/app/[locale]/i/q/root/[latin]/components/UtilToolButtons/AudioPlayButton";
import ShareButton from "@/app/[locale]/i/q/[chapterNumber]/components/UtilToolButtons/ShareButton";
import { useLocale, useTranslations } from "next-intl";
import { SITE_URL } from "@/configuration";
import QuranTranslationChangeButton from "@/app/[locale]/i/q/components/QuranTranslationChangeButton";
import QuranConfigurationButton from "@/app/[locale]/i/q/root/[latin]/components/UtilToolButtons/QuranConfigurationButton";

type Props = {
    root: RootPlain;
}

const UtilToolButtons: React.FC<Props> = observer(({ root }) => {
    const locale = useLocale();
    const t = useTranslations("Terms.Islam.Quran");
    const shareUrl = `${SITE_URL}/${locale}/i/q/root/${encodeURIComponent(root.latin)}`;
    const getShareText = () =>
        ClientUtils.Islam.Quran.Root.createRootShareText(
            root,
            shareUrl,
            t("this"),
            t("Root.this"),
        );

    return (
        <aside className="flex flex-wrap items-center gap-1 rounded-2xl border border-border/60 bg-background/70 p-1 backdrop-blur">
            <AudioPlayButton />
            <ShareButton getShareText={getShareText} shareUrl={shareUrl} />
            <div className="mx-1 hidden h-4 w-px bg-border sm:block" />
            <QuranTranslationChangeButton />
            <QuranConfigurationButton />
        </aside>
    );
});

export default UtilToolButtons;