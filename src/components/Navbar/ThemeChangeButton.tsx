"use client"

import * as React from "react"
import {useTranslations} from "next-intl"
import {Moon, Sun} from "lucide-react"
import {Theme, useTheme} from "@/hooks/useTheme";
import { cn } from "@/lib/utils";

const ThemeChangeButton = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(
    ({ className, onClick, ...props }, ref) => {
        const t = useTranslations("Terms.Labels");
        const [theme, setTheme] = useTheme();

        return (
            <button
                ref={ref}
                {...props}
                className={cn(
                    "relative flex items-center justify-center outline-none cursor-pointer transition-colors",
                    className
                )}
                onClick={(e) => {
                    setTheme(theme === Theme.LIGHT ? Theme.DARK : Theme.LIGHT);
                    if (onClick) onClick(e);
                }}
            >
                <Sun className="h-5 w-5 text-amber-500 animate-in fade-in spin-in-45 duration-200 dark:hidden"/>
                <Moon className="hidden h-5 w-5 text-blue-400 animate-in fade-in spin-in-45 duration-200 dark:block"/>
                <span className="sr-only">{t("ToggleTheme")}</span>
            </button>
        )
    }
)

ThemeChangeButton.displayName = "ThemeChangeButton"
export default ThemeChangeButton;