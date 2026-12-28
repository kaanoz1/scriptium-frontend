"use client";

import React, {useRef, useState} from "react";
import {observer} from "mobx-react-lite";
import {useTranslations} from "next-intl";
import {usePreferences} from "@/context/PreferencesContext";
import {cn} from "@/lib/utils";
import {LuCopy} from "react-icons/lu";
import {FaLink, FaThreads, FaWhatsapp, FaXTwitter} from "react-icons/fa6";
import {Button} from "@/components/ui/button";
import {
    Dialog, DialogClose, DialogContent, DialogDescription,
    DialogFooter, DialogHeader, DialogTitle
} from "@/components/ui/dialog";
import {GoShareAndroid} from "react-icons/go";
import {toast} from "sonner";

type Props = { getShareText: () => string; shareUrl: string; arabicLines?: string[]; }

type ContentProps = { shareText: string; shareUrl: string; arabicLines: string[]; }

const ShareDialogBody: React.FC<ContentProps> = observer(({shareText, shareUrl, arabicLines}) => {
    const arabicFont = usePreferences().arabicFont.font;
    const t = useTranslations("Pages.Islam.Quran.Chapter.Components.VerseContainer.VerseContainerHeader.UtilToolButtons.ShareButton");

    const copy = async (content: string, successMessage: string) => {
        try {
            await navigator.clipboard.writeText(content);
            toast.success(successMessage, {position: "bottom-right"});
        } catch {
            toast.error(t("CopyFailed"), {position: "bottom-right"});
        }
    };

    return (
        <>
                <DialogHeader>
                    <DialogTitle>{t("Title")}</DialogTitle>
                    <DialogDescription>{t("Description")}</DialogDescription>
                </DialogHeader>

                <div className="min-w-0 space-y-4 py-4">
                    <p className="whitespace-pre-wrap wrap-anywhere rounded-lg border border-input bg-muted/50 px-3 py-2.5 leading-relaxed [unicode-bidi:plaintext]">
                        {shareText.split("\n").map((line, i) => (
                            <React.Fragment key={i}>
                                {i > 0 && "\n"}
                                {arabicLines.includes(line) ? (
                                    <span lang="ar" className={cn("text-2xl leading-loose", arabicFont.className)}>{line}</span>
                                ) : line}
                            </React.Fragment>
                        ))}
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
                        <Button
                          variant="outline"
                          className="col-span-1 md:col-span-2 gap-2 w-full"
                          onClick={() => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`, '_blank')}
                        >
                          <FaXTwitter size={16} /> X
                        </Button>
                        <Button
                          variant="outline"
                          className="col-span-1 md:col-span-2 gap-2 w-full"
                          onClick={() => window.open(`https://threads.net/intent/post?text=${encodeURIComponent(shareText)}`, '_blank')}
                        >
                          <FaThreads size={16} /> Threads
                        </Button>
                        <Button
                          variant="outline"
                          className="col-span-2 md:col-span-2 gap-2 w-full"
                          onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, '_blank')}
                        >
                          <FaWhatsapp size={16} /> WhatsApp
                        </Button>
                        <Button
                          variant="default"
                          className="col-span-1 md:col-span-3 gap-2 w-full"
                          onClick={() => copy(shareUrl, t("LinkCopied"))}
                        >
                          <FaLink size={16} /> {t("CopyLink")}
                        </Button>
                        <Button
                          variant="default"
                          className="col-span-1 md:col-span-3 gap-2 w-full"
                          onClick={() => copy(shareText, t("CopySuccessful"))}
                        >
                          <LuCopy size={16} /> {t("Copy")}
                        </Button>
                    </div>
                </div>

                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="ghost">{t("Close")}</Button>
                    </DialogClose>
                </DialogFooter>
        </>
    );
});

const ShareButton: React.FC<Props> = ({getShareText, shareUrl, arabicLines = []}) => {
    const lt = useTranslations("Terms.Labels");
    const triggerRef = useRef<HTMLButtonElement>(null);
    const [shareText, setShareText] = useState<string | null>(null);
    const [isOpen, setIsOpen] = useState(false);

    const open = () => {
        setShareText(getShareText());
        setIsOpen(true);
    };

    return (
        <>
            <Button
                ref={triggerRef}
                variant="ghost"
                size="icon"
                aria-label={lt("Share")}
                aria-haspopup="dialog"
                aria-expanded={isOpen}
                onClick={open}
            >
                <GoShareAndroid size={18}/>
            </Button>
            {shareText !== null && (
                <Dialog open={isOpen} onOpenChange={setIsOpen}>
                    <DialogContent
                        className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-xl"
                        onCloseAutoFocus={(e) => {
                            e.preventDefault();
                            triggerRef.current?.focus();
                        }}
                    >
                        <ShareDialogBody shareText={shareText} shareUrl={shareUrl} arabicLines={arabicLines}/>
                    </DialogContent>
                </Dialog>
            )}
        </>
    );
}

export default ShareButton;
