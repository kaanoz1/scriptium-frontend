"use client";

import React from "react";
import { TCorpusOverview } from "@/dto/Islam/Hadith/ArabicOnly";
import Main from "@/app/[locale]/i/h/ao/main";

type Props = { overview: TCorpusOverview };

const Client: React.FC<Props> = ({ overview }) => {
  return <Main overview={overview} />;
};

export default Client;
