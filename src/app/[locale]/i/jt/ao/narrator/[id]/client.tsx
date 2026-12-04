"use client";

import React from "react";
import { THadithListItem, TNarratorComplete, TPaged } from "@/dto/Islam/Hadith/ArabicOnly";
import Main from "@/app/[locale]/i/jt/ao/narrator/[id]/main";

type Props = { narrator: TNarratorComplete; hadiths: TPaged<THadithListItem>; activeBook: number | null };

const Client: React.FC<Props> = (props) => {
  return <Main {...props} />;
};

export default Client;
