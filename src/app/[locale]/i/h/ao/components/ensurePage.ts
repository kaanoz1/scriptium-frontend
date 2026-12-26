import { notFound } from "next/navigation";
import { TPaged } from "@/dto/Islam/Hadith/ArabicOnly";

export function ensurePage(page: number, list: TPaged<unknown>): void {
  if (page > 1 && list.items.length === 0) notFound();
}
