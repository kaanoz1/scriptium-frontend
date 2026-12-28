import { arc, between, easeIn, easeInOut, easeOut, mix, overshoot } from "../easing";
import { PAGE_SPOTS, Point } from "./tree";

export type PagePose = Point & {
  key: number;
  angle: number;
  scale: number;
  ink: number;
};

export type BookPose = Point & {
  scale: number;
  pages: number;
  closed: number;
};

export type Scene = {
  growth: number[];
  told: number[];
  nodeBump: number[];
  leafGrowth: number[];
  sway: number;
  treeScale: number;
  pages: PagePose[];
  book: BookPose | null;
  title: (Point & { opacity: number }) | null;
};

const LEVELS = [0, 1, 2, 3];
const GROW_STEP = 480;
const GROW_MS = 520;
const PAGES_FROM = 4 * GROW_STEP;
const PAGE_STAGGER = 90;

const TELL_FROM = PAGES_FROM + 950;
const TELL_STEP = 400;
const TELL_MS = 420;
const INK_FROM = TELL_FROM + 4 * TELL_STEP;
const INK_MS = 550;

const BOOK_IN_FROM = INK_FROM + INK_MS + PAGE_SPOTS.length * 60;
const BOOK_IN_TO = BOOK_IN_FROM + 420;
const FALL_FROM = BOOK_IN_TO + 150;
const FALL_STEP = 250;
const FALL_MS = 780;
const COLLECTED_MS = FALL_FROM + (PAGE_SPOTS.length - 1) * FALL_STEP + FALL_MS;

const WITHER_TO = COLLECTED_MS + 700;
const CENTER_TO = WITHER_TO + 350;
const CLOSE_TO = CENTER_TO + 250;
const TITLE_FROM = CLOSE_TO - 80;
const TITLE_TO = TITLE_FROM + 1700;
const LEAVE_FROM = TITLE_TO - 200;
const LEAVE_TO = LEAVE_FROM + 600;

export const SCENE_DURATION_MS = LEAVE_TO;
export const POSTER_MS = BOOK_IN_FROM;

const BOOK_SPOT: Point = { x: 50, y: 87 };
const BOOK_CENTER: Point = { x: 50, y: 65 };

const landingAt = (index: number) => FALL_FROM + index * FALL_STEP + FALL_MS;

const pageAt = (time: number, spot: Point, index: number): PagePose | null => {
  const grown = overshoot(between(time, PAGES_FROM + index * PAGE_STAGGER, PAGES_FROM + index * PAGE_STAGGER + 320));
  const fall = between(time, landingAt(index) - FALL_MS, landingAt(index));
  if (grown <= 0 || fall >= 1) return null;

  const flutter = Math.sin(fall * 3 * Math.PI) * (1 - fall);
  const inkFrom = INK_FROM + index * 60;
  return {
    key: index,
    x: mix(spot.x, BOOK_SPOT.x, easeInOut(fall)) + flutter * 5,
    y: mix(spot.y, BOOK_SPOT.y - 3, easeIn(fall)),
    angle: flutter * 38 + Math.sin(time / 320 + index) * 3 * (1 - fall),
    scale: grown * (1 + 0.18 * arc(between(time, inkFrom, inkFrom + 260))) * mix(1, 0.65, easeIn(fall)),
    ink: between(time, inkFrom, inkFrom + INK_MS),
  };
};

const bookAt = (time: number): BookPose | null => {
  if (time <= BOOK_IN_FROM) return null;
  const arrived = easeOut(between(time, BOOK_IN_FROM, BOOK_IN_TO));
  const centered = easeInOut(between(time, WITHER_TO - 150, CENTER_TO));
  const leaving = easeIn(between(time, LEAVE_FROM, LEAVE_TO));
  const bump = PAGE_SPOTS.reduce(
    (sum, _, i) => sum + arc(between(time, landingAt(i) - 40, landingAt(i) + 170)),
    0,
  );
  return {
    x: BOOK_SPOT.x,
    y: mix(mix(116, BOOK_SPOT.y, arrived), BOOK_CENTER.y, centered) + leaving * 65,
    scale: mix(1.2, 1.75, centered) * (1 + bump * 0.08),
    pages: PAGE_SPOTS.filter((_, i) => time >= landingAt(i)).length,
    closed: easeInOut(between(time, CENTER_TO, CLOSE_TO)),
  };
};

export const sceneAt = (time: number): Scene => {
  const title = between(time, TITLE_FROM, TITLE_TO);

  return {
    growth: LEVELS.map((level) =>
      easeInOut(between(time, level * GROW_STEP, level * GROW_STEP + GROW_MS)),
    ),
    told: LEVELS.map((level) =>
      between(time, TELL_FROM + level * TELL_STEP, TELL_FROM + level * TELL_STEP + TELL_MS),
    ),
    nodeBump: LEVELS.map((level) =>
      arc(between(time, TELL_FROM + level * TELL_STEP + 340, TELL_FROM + level * TELL_STEP + 640)),
    ),
    leafGrowth: LEVELS.map((level) =>
      overshoot(between(time, level * GROW_STEP + 380, level * GROW_STEP + 760)),
    ),
    sway: Math.sin(time / 520) * 0.9,
    treeScale: 1 - easeIn(between(time, COLLECTED_MS, WITHER_TO)),
    pages: PAGE_SPOTS.map((spot, i) => pageAt(time, spot, i)).filter((page) => page !== null),
    book: bookAt(time),
    title:
      title > 0 && title < 1
        ? {
            x: 50,
            y: 33 - easeOut(title) * 11,
            opacity: Math.min(title * 9, 1 - between(title, 0.82, 1)),
          }
        : null,
  };
};
