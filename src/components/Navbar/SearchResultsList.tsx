"use client";

import React from "react";
import { observer } from "mobx-react-lite";
import { useLocale, useTranslations } from "next-intl";
import { RankBadge } from "@/app/[locale]/i/h/ao/components/Badges";
import { AnySearchGroup, SearchBarState } from "@/components/Navbar/classes/SearchBarState";
import { QuickNavigationResult } from "@/components/Navbar/classes/QuickNavigationResult";
import { ErrorResult } from "@/components/Navbar/classes/ErrorResult";
import ArabicOnlyHint from "@/components/Navbar/results/ArabicOnlyHint";
import ChapterResults from "@/components/Navbar/results/ChapterResults";
import HadithResult from "@/components/Navbar/results/HadithResult";
import PersonResult from "@/components/Navbar/results/PersonResult";
import ResultGroup, { Spinner } from "@/components/Navbar/results/ResultGroup";
import RootResult from "@/components/Navbar/results/RootResult";
import VerseResult from "@/components/Navbar/results/VerseResult";
import { useLoadingRouter } from "@/context/LoadingContext";

type Props = {
  state: SearchBarState;
  onNavigate: () => void;
  onOpenKeyboard: () => void;
};

type GoTo = (path: string) => void;

const renderItems = (group: AnySearchGroup, goTo: GoTo): React.ReactNode => {
  switch (group.key) {
    case "Verses":
      return group.items.map((match) => (
        <VerseResult
          key={`${match.chapter.sequence}:${match.sequence}`}
          match={match}
          onSelect={goTo}
        />
      ));
    case "Roots":
      return group.items.map((root) => <RootResult key={root.latin} root={root} onSelect={goTo} />);
    case "Hadiths":
      return group.items.map((hadith) => (
        <HadithResult key={hadith.id} hadith={hadith} onSelect={goTo} />
      ));
    case "Narrators":
      return group.items.map((narrator) => (
        <PersonResult
          key={narrator.id}
          value={`narrator-${narrator.id}`}
          shortName={narrator.nickname}
          fullName={narrator.name}
          deathYear={narrator.deathYear}
          badge={<RankBadge rankNo={narrator.rankNo} rank={narrator.rank} className="text-xs" />}
          onSelect={() => goTo(`i/jt/ao/narrator/${narrator.id}`)}
        />
      ));
    case "Critics":
      return group.items.map((critic) => (
        <PersonResult
          key={critic.id}
          value={`critic-${critic.id}`}
          shortName={critic.knownAs}
          fullName={critic.name}
          deathYear={critic.deathYear}
          onSelect={() => goTo(`i/jt/ao/scholar/${critic.id}`)}
        />
      ));
  }
};

const upToFirstLoading = (groups: AnySearchGroup[]): AnySearchGroup[] => {
  const loading = groups.findIndex((group) => group.status === "loading");
  return loading < 0 ? groups : groups.slice(0, loading + 1);
};

const SearchResultsList: React.FC<Props> = observer(({ state, onNavigate, onOpenKeyboard }) => {
  const router = useLoadingRouter();
  const locale = useLocale();
  const t = useTranslations("Navbar.QuickNavigation.MobileSearchModal");
  const { navigation, chapters } = state;

  const goTo: GoTo = (path) => {
    state.query = "";
    router.push(`/${locale}/${path}`);
    onNavigate();
  };

  if (state.isPending) return <Spinner className="py-16" />;

  if (navigation instanceof QuickNavigationResult)
    return <ChapterResults targets={[navigation]} onSelect={goTo} />;

  if (navigation instanceof ErrorResult)
    return (
      <div className="flex flex-col items-center gap-1 px-6 py-10 text-center">
        <span className="text-sm font-medium">{t(`Errors.${navigation.kind}`)}</span>
        <p className="text-xs text-muted-foreground">{t("TryAdjustingYourSearch")}</p>
      </div>
    );

  const searched = state.groups.filter((group) => group.status !== "needsArabic");
  const isArabicNeeded = searched.length < state.groups.length;

  return (
    <>
      {chapters.length > 0 && <ChapterResults targets={chapters} onSelect={goTo} />}
      {upToFirstLoading(searched).map((group) => (
        <ResultGroup key={group.key} group={group}>
          {renderItems(group, goTo)}
        </ResultGroup>
      ))}
      {isArabicNeeded && <ArabicOnlyHint onOpenKeyboard={onOpenKeyboard} />}
    </>
  );
});

export default SearchResultsList;
