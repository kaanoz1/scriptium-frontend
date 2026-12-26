"use client";

import React, {useRef, useState} from "react";
import {useTranslations} from "next-intl";
import {LuCopy} from "react-icons/lu";
import {FaLink, FaThreads, FaWhatsapp, FaXTwitter} from "react-icons/fa6";
import {Button} from "@/components/ui/button";
import {Textarea} from "@/components/ui/textarea";
import {
    Dialog, DialogClose, DialogContent, DialogDescription,
    DialogFooter, DialogHeader, DialogTitle
} from "@/components/ui/dialog";
import {GoShareAndroid} from "react-icons/go";
import {toast} from "sonner";

type Props = { getShareText: () => string; shareUrl: string; }

type ContentProps = { shareText: string; shareUrl: string; }

const ShareDialogBody: React.FC<ContentProps> = ({shareText, shareUrl}) => {
    const t = useTranslations("Pages.Islam.Quran.Chapter.Components.VerseContainer.VerseContainerHeader.UtilToolButtons.ShareButton");

    const copyToClipboard = () => {
        const successfulMessage = t("CopySuccessful");
        const failMessage = t("CopyFailed");

        navigator.clipboard.writeText(shareText).then(() => toast.success(successfulMessage, {
            position: "bottom-right",
        }), () => toast.error(failMessage, {
            position: "bottom-right",
        }));
    };

    const copyUrlToClipboard = () => {
        const successfulMessage = t("CopySuccessful");
        const failMessage = t("CopyFailed");

        navigator.clipboard.writeText(shareUrl).then(() => toast.success(successfulMessage, {
            position: "bottom-right",
        }), () => toast.error(failMessage, {
            position: "bottom-right",
        }));
    };

    return (
        <>
                <DialogHeader>
                    <DialogTitle>{t("Title")}</DialogTitle>
                    <DialogDescription>{t("Description")}</DialogDescription>
                </DialogHeader>

                <div className="space-y-4 py-4">
                    <Textarea
                        readOnly
                        value={shareText}
                        className="resize-none h-24 bg-muted/50 focus-visible:ring-0"
                    />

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
                          onClick={copyUrlToClipboard}
                        >
                          <FaLink size={16} /> {t("Copy")}
                        </Button>
                        <Button
                          variant="default"
                          className="col-span-1 md:col-span-3 gap-2 w-full"
                          onClick={copyToClipboard}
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
}

const ShareButton: React.FC<Props> = ({getShareText, shareUrl}) => {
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
                aria-haspopup="dialog"
                aria-expanded={isOpen}
                onClick={open}
            >
                <GoShareAndroid size={18}/>
            </Button>
            {shareText !== null && (
                <Dialog open={isOpen} onOpenChange={setIsOpen}>
                    <DialogContent
                        className="sm:max-w-md"
                        onCloseAutoFocus={(e) => {
                            e.preventDefault();
                            triggerRef.current?.focus();
                        }}
                    >
                        <ShareDialogBody shareText={shareText} shareUrl={shareUrl}/>
                    </DialogContent>
                </Dialog>
            )}
        </>
    );
}

export default ShareButton;
