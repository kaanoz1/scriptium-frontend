import { useQuery } from "@tanstack/react-query";
import { VisitTarget } from "@/app/[locale]/statistics/logic/VisitTarget";
import { BackendApi } from "@/tool/Fetchers/BackendApi";

const fetchVisits = async ({ chapter, verse }: VisitTarget) => {
  const controller = BackendApi.StatisticsController;
  const response = await (verse === null
    ? controller.chapterUsage(chapter)
    : controller.verseUsage(chapter, verse));
  if (!response.ok) throw new Error(`Visits request failed with status ${response.status}`);
  return response.data;
};

export const useVisits = (target: VisitTarget) =>
  useQuery({
    queryKey: ["statistics-visits", target.chapter, target.verse],
    queryFn: () => fetchVisits(target),
    retry: 1,
  });
