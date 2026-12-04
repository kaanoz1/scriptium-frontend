"use client";

import React from "react";
import { RootWithWordCount } from "@/classes/Islam/Quran/Root/WithWordCount";
import Breadcrumbs from "@/app/[locale]/i/q/root/components/Breadcrumbs";
import Header from "@/app/[locale]/i/q/root/components/Header";
import RootContainer from "@/app/[locale]/i/q/root/components/RootContainer";
import RootToolbar from "@/app/[locale]/i/q/root/components/RootToolbar";
import { useRootList } from "@/app/[locale]/i/q/root/logic/useRootList";
import PageShell from "@/components/Page/PageShell";

type Props = {
  roots: RootWithWordCount[];
};

const Main: React.FC<Props> = ({ roots }) => {
  const list = useRootList(roots);

  return (
    <PageShell size="xl">
      <Breadcrumbs />
      <Header count={roots.length} />
      <RootToolbar list={list} />
      <RootContainer roots={list.roots} />
    </PageShell>
  );
};

export default Main;
