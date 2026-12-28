"use client";

import React, { useId } from "react";
import { observer } from "mobx-react-lite";
import { useTranslations } from "next-intl";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { keepEnter } from "@/components/Navbar/keepEnter";
import { SearchMethodology } from "@/configuration/UserPreferences/Search/SearchPreferences";
import { usePreferences } from "@/context/PreferencesContext";

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section>
    <h4 className="px-1 pb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground/70">
      {title}
    </h4>
    <div className="divide-y divide-border/60 overflow-hidden rounded-xl border border-border/60 bg-card/40">
      {children}
    </div>
  </section>
);

type RowProps = {
  title: string;
  description: string;
  control: (id: string) => React.ReactNode;
};

const Row: React.FC<RowProps> = ({ title, description, control }) => {
  const id = useId();
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-center justify-between gap-4 px-4 py-3.5 transition-colors active:bg-muted/60"
    >
      <span className="min-w-0 space-y-0.5">
        <span className="block text-sm font-medium">{title}</span>
        <span className="block text-xs leading-snug text-muted-foreground">{description}</span>
      </span>
      {control(id)}
    </label>
  );
};

const SearchSettings: React.FC = observer(() => {
  const t = useTranslations("Navbar.Configuration");
  const { search } = usePreferences();

  return (
    <div onKeyDown={keepEnter} className="space-y-7">
      <Section title={t("Methodology.Header")}>
        <RadioGroup
          value={search.methodology}
          onValueChange={(value) => (search.methodology = value as SearchMethodology)}
          className="gap-0 divide-y divide-border/60"
        >
          <Row
            title={t("Methodology.Text.Header")}
            description={t("Methodology.Text.Description")}
            control={(id) => <RadioGroupItem id={id} value="text" />}
          />
          <Row
            title={t("Methodology.Semantic.Header")}
            description={t("Methodology.Semantic.Description")}
            control={(id) => <RadioGroupItem id={id} value="semantic" />}
          />
        </RadioGroup>
      </Section>

      <Section title={t("Results.Header")}>
        <Row
          title={t("Results.Emphasize.Header")}
          description={t("Results.Emphasize.Description")}
          control={(id) => (
            <Switch
              id={id}
              checked={search.emphasize}
              onCheckedChange={(checked) => (search.emphasize = checked)}
            />
          )}
        />
      </Section>
    </div>
  );
});

export default SearchSettings;
