"use client";

import React from "react";
import { RootUpToQuran } from "@/classes/Islam/Quran/Root/UpToQuran";
import RootContainer from "@/app/[locale]/i/q/root/[latin]/components/RootContainer";
import Header from "@/app/[locale]/i/q/root/[latin]/components/Header";
import UtilToolButtons from "@/app/[locale]/i/q/root/[latin]/components/UtilToolButtons";
import Breadcrumbs from "@/app/[locale]/i/q/root/components/Breadcrumbs";
import PageShell from "@/components/Page/PageShell";

type Props = {
  root: RootUpToQuran;
};

const Main: React.FC<Props> = ({ root }) => {
  return (
    <PageShell size="lg">
      <Breadcrumbs current={root.latin} />
      <Header root={root} actions={<UtilToolButtons root={root} />} />
      <RootContainer root={root} />
    </PageShell>
  );
};

export default Main;
