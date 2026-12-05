import {SUPPORTED_LOCAL_KEYS, SUPPORTED_LOCALES} from "@/locale/SupportedLocales/_index";
import {FiCheck} from "react-icons/fi";
import {Sparkles} from "lucide-react";
import {useTranslations} from "next-intl";
import {useLocale} from "use-intl";
import {usePathname, useRouter} from "@/navigation";

const ChangeLanguageMenuContent = () => {
    const t = useTranslations("Navbar.Buttons.LanguageChange")

    const locale = useLocale();
    const router = useRouter();
    const pathname = usePathname();
    const handleLanguageChange = (newLocale: string) => router.replace(pathname, {locale: newLocale})
    const languageName = (code: string, fallback: string) => {
        try {
            return new Intl.DisplayNames([locale], {type: "language"}).of(code) ?? fallback;
        } catch {
            return fallback;
        }
    }

    return <div className="w-80 max-w-[calc(100vw-1rem)] p-4">
        <div className="mb-4">
            <h4 className="text-xs font-semibold leading-none mb-1 text-foreground">
                {t("Header")}
            </h4>
            <p className="text-[11px] text-muted-foreground line-clamp-2">
                {t("Description")}
            </p>
        </div>

        <ul className="flex flex-col gap-1">
            {SUPPORTED_LOCAL_KEYS.map((localeKey) => {
                const localeInfo = SUPPORTED_LOCALES[localeKey];
                const isSelected = locale === localeKey;

                return (
                    <li key={localeKey}>
                        <button
                            onClick={() => handleLanguageChange(localeKey)}
                            aria-current={isSelected ? "true" : undefined}
                            className={`w-full flex items-center justify-between px-3 py-2 rounded-md transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 ${
                                isSelected ? "bg-slate-100 dark:bg-slate-800 font-medium" : "text-slate-600 dark:text-slate-300"
                            }`}
                        >
                            <div className="flex flex-col items-start text-left">
                                <span lang={localeKey} className="text-xs text-foreground font-semibold">
                                    {localeInfo.nameOwn}
                                </span>
                                <span className="text-[11px] text-muted-foreground">
                                    {languageName(localeKey, localeInfo.nameEnglish)}
                                </span>
                            </div>
                            {isSelected && <FiCheck className="w-4 h-4 text-primary shrink-0"/>}
                        </button>
                    </li>
                );
            })}
        </ul>

        <p className="mt-3 flex items-start gap-1.5 border-t pt-3 text-[11px] leading-snug text-muted-foreground">
            <Sparkles className="mt-px size-3 shrink-0" aria-hidden/>
            {t("AiNotice")}
        </p>
    </div>
}

export default ChangeLanguageMenuContent;