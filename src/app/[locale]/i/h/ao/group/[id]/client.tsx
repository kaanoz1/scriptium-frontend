"use client";

import React from "react";
import { THadithListItem, TIsnadGraph, TMeaningGroupComplete, TPaged } from "@/dto/Islam/Hadith/ArabicOnly";
import Main from "@/app/[locale]/i/h/ao/group/[id]/main";

type Props = {
  group: TMeaningGroupComplete;
  hadiths: TPaged<THadithListItem>;
  isnad: TIsnadGraph | null;
  activeBook: number | null;
};

const Client: React.FC<Props> = (props) => {
  return <Main {...props} />;
};

export default Client;
