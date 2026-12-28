"use client";

import React from "react";
import { observer } from "mobx-react-lite";
import { useTranslations } from "next-intl";
import { LuSettings2 } from "react-icons/lu";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { HadithViewPreferences } from "@/configuration/UserPreferences/Islam/Hadith/HadithViewPreferences";
import { usePreferences } from "@/context/PreferencesContext";
import { ARABIC_FONT_INSTANCES } from "@/fonts/Arabic/_index";
import { cn } from "@/lib/utils";

const TOGGLES = [
  { key: "ShowIsnad", preference: "showIsnad" },
  { key: "HighlightNarrators", preference: "highlightNarrators" },
  { key: "HighlightQuran", preference: "highlightQuran" },
] as const;

const FontPicker: React.FC = observer(() => {
  const t = useTranslations("Pages.Islam.Hadith.Settings");
  const { arabicFont } = usePreferences();

  return (
    <div className="flex flex-col gap-2">
      <Label>{t("Font")}</Label>
      <div className="grid grid-cols-2 gap-1.5">
        {Object.values(ARABIC_FONT_INSTANCES).map((font) => (
          <button
            key={font.name}
            type="button"
            onClick={() => (arabicFont.font = font)}
            className={cn(
              "rounded-lg border px-2 py-1.5 text-lg transition-colors",
              font.className,
              arabicFont.font.name === font.name
                ? "border-foreground/40 bg-muted"
                : "border-border/60 hover:bg-muted/60",
            )}
          >
            <span dir="rtl">حدثنا</span>
            <span className="ml-2 font-sans text-[10px] text-muted-foreground">{font.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
});

const FontSizeSlider: React.FC = observer(() => {
  const t = useTranslations("Pages.Islam.Hadith.Settings");
  const { hadithView } = usePreferences();

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <Label>{t("FontSize")}</Label>
        <span className="text-xs tabular-nums text-muted-foreground">{hadithView.fontSize}px</span>
      </div>
      <Slider
        min={HadithViewPreferences.MIN_FONT_SIZE}
        max={HadithViewPreferences.MAX_FONT_SIZE}
        step={1}
        value={[hadithView.fontSize]}
        onValueChange={([size]) => (hadithView.fontSize = size)}
      />
    </div>
  );
});

const TextToggles: React.FC = observer(() => {
  const t = useTranslations("Pages.Islam.Hadith.Settings");
  const { hadithView } = usePreferences();

  return TOGGLES.map(({ key, preference }) => (
    <div key={key} className="flex items-center justify-between gap-3">
      <Label htmlFor={`hadith-${key}`} className="flex flex-col items-start gap-0.5">
        <span>{t(`${key}.Title`)}</span>
        <span className="text-xs font-normal text-muted-foreground">{t(`${key}.Description`)}</span>
      </Label>
      <Switch
        id={`hadith-${key}`}
        checked={hadithView[preference]}
        onCheckedChange={(checked) => (hadithView[preference] = checked)}
      />
    </div>
  ));
});

const SettingsButton: React.FC<{ showToggles?: boolean }> = ({ showToggles = true }) => {
  const t = useTranslations("Pages.Islam.Hadith.Settings");

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon-lg" aria-label={t("Title")} title={t("Title")}>
          <LuSettings2 />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="flex w-80 flex-col gap-5">
        <FontPicker />
        <FontSizeSlider />
        {showToggles && <TextToggles />}
      </PopoverContent>
    </Popover>
  );
};

export default SettingsButton;
