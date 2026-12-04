"use client";

import React from "react";
import { TBookComplete, THadithListItem, TPaged } from "@/dto/Islam/Hadith/ArabicOnly";
import Main from "@/app/[locale]/i/h/ao/[bookId]/main";

type Props = { book: TBookComplete; hadiths: TPaged<THadithListItem> };

const Client: React.FC<Props> = ({ book, hadiths }) => {
  return <Main book={book} hadiths={hadiths} />;
};

export default Client;
