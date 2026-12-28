import { between, easeInOut, mix } from "../easing";
import { ICON_VIEW_SIZE as CELL } from "../IconWindow";

const EMBLEM_HOLD_MS = 550;
const WORD_HOLD_MS = 420;
const SLIDE_MS = 330;
const NEW_LINE_MS = 620;

type Stop = { x: number; y: number; arrival: number; departure: number };

export type Cell = { path: string; x: number; y: number };

export type Timeline = {
  cells: Cell[];
  finalEmblem: { x: number; y: number };
  stops: Stop[];
};

export const buildTimeline = (verses: string[][]): Timeline => {
  const cells: Cell[] = [];
  const stops: Stop[] = [{ x: 0, y: 0, arrival: 0, departure: EMBLEM_HOLD_MS }];

  const moveTo = (x: number, y: number, travel: number) => {
    const arrival = stops[stops.length - 1].departure + travel;
    stops.push({ x, y, arrival, departure: arrival + WORD_HOLD_MS });
  };

  verses.forEach((words, row) => {
    const offset = row === 0 ? 1 : 0;
    words.forEach((path, i) => {
      const x = -(i + offset) * CELL;
      const y = row * CELL;
      cells.push({ path, x, y });
      moveTo(x, y, row > 0 && i === 0 ? NEW_LINE_MS : SLIDE_MS);
    });
  });

  const finalEmblem = { x: 0, y: verses.length * CELL };
  moveTo(finalEmblem.x, finalEmblem.y, NEW_LINE_MS);

  return { cells, finalEmblem, stops };
};

export const positionAt = (stops: Stop[], time: number) => {
  const next = stops.findIndex((stop) => time < stop.arrival);
  if (next === -1) return { ...stops[stops.length - 1], isDone: true };

  const from = stops[next - 1];
  const to = stops[next];
  const progress = easeInOut(between(time, from.departure, to.arrival));
  return {
    x: mix(from.x, to.x, progress),
    y: mix(from.y, to.y, progress),
    isDone: false,
  };
};
