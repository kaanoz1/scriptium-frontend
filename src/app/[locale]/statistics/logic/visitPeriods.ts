import { TDayCount } from "@/dto/Statistics";

export const PERIODS = ["Month", "Quarter", "Year"] as const;
export type Period = (typeof PERIODS)[number];

type Shape = { buckets: number; days: number; tickInterval: number };

export const PERIOD_SHAPES: Record<Period, Shape> = {
  Month: { buckets: 30, days: 1, tickInterval: 7 },
  Quarter: { buckets: 90, days: 1, tickInterval: 14 },
  Year: { buckets: 52, days: 7, tickInterval: 8 },
};

export type VisitBucket = { from: string; to: string; count: number };

const DAY_MS = 86_400_000;

export const isTick = (index: number, length: number, interval: number): boolean =>
  (length - 1 - index) % interval === 0;

const dateOf = (time: number): string => new Date(time).toISOString().slice(0, 10);

export const visitBuckets = (
  daily: TDayCount[],
  generatedAt: string,
  period: Period,
): VisitBucket[] => {
  const { buckets, days } = PERIOD_SHAPES[period];
  const counts = new Map(daily.map(({ date, count }) => [date, count]));
  const today = Date.parse(`${generatedAt.slice(0, 10)}T00:00:00Z`);

  return Array.from({ length: buckets }, (_, i) => {
    const last = today - (buckets - 1 - i) * days * DAY_MS;
    const dates = Array.from({ length: days }, (_, d) => dateOf(last - (days - 1 - d) * DAY_MS));
    return {
      from: dates[0],
      to: dates[days - 1],
      count: dates.reduce((sum, date) => sum + (counts.get(date) ?? 0), 0),
    };
  });
};
