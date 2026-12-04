"use client";

import React, { useMemo } from "react";
import { THadithComplete } from "@/dto/Islam/Hadith/ArabicOnly";
import { HadithComplete } from "@/classes/Islam/Hadith/ArabicOnly/HadithComplete";
import Main from "@/app/[locale]/i/h/ao/[bookId]/[number]/main";

const Client: React.FC<{ hadith: THadithComplete }> = ({ hadith }) => {
  const instance = useMemo(() => HadithComplete.fromJson(hadith), [hadith]);
  return <Main hadith={instance} />;
};

export default Client;
