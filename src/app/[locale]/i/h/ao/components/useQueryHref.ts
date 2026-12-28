import { usePathname, useSearchParams } from "next/navigation";

type Edit = Record<string, string | number | null>;

export const useQueryHref = (anchor?: string) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  return (edit: Edit): string => {
    const params = new URLSearchParams(searchParams.toString());
    if (!("page" in edit)) params.delete("page");
    for (const [key, value] of Object.entries(edit)) {
      if (value === null) params.delete(key);
      else params.set(key, String(value));
    }
    const query = params.toString();
    return `${pathname}${query ? `?${query}` : ""}${anchor ? `#${anchor}` : ""}`;
  };
};
