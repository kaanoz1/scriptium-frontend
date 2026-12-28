import { TPaged } from "@/dto/Islam/Hadith/ArabicOnly";
import { SEARCH_PAGE_SIZE } from "@/components/Navbar/classes/groups/SearchGroup";
import { TSerializedResponse } from "@/util/types/SerializedResponse";

export const paginate = <T>(
  response: TSerializedResponse<unknown>,
  items: T[],
  page: number,
): TSerializedResponse<TPaged<T>> => ({
  ok: response.ok,
  status: response.status,
  data: {
    items: items.slice((page - 1) * SEARCH_PAGE_SIZE, page * SEARCH_PAGE_SIZE),
    page,
    pageSize: SEARCH_PAGE_SIZE,
    totalCount: items.length,
    totalIsLowerBound: false,
  },
});
