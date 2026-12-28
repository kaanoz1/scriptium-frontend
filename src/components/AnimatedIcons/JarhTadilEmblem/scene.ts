import { arc, between, easeIn, easeInOut, easeOut, mix } from "../easing";

export type Point = { x: number; y: number };

type HandPose = Point & { pen: number };

export type Fade = { progress: number; opacity: number };

export type NarratorPose = {
  x: number;
  lift: number;
  lean: number;
  opacity: number;
  fright: number;
  stride: number | null;
};

export type Scene = {
  narrator: NarratorPose | null;
  critic: Point;
  hand: HandPose;
  written: number;
  tick: Fade | null;
  verdict: Fade | null;
  anger: Fade | null;
  sweat: Fade | null;
  dust: Fade | null;
};

const APPROVED_COUNT = 3;
const CRITIC_IN_TO = 700;
const FIRST_ENTER_FROM = 650;
const FIRST_ENTER_TO = 1180;
const START_MS = 1250;
const STEP_MS = 1750;
const WRITE_FROM = 150;
const WRITE_TO = 500;
const RISE_TO = 1350;
const LEAVE_FROM = 700;
const LEAVE_TO = 1100;
const ENTER_FROM = 1120;
const ENTER_TO = 1650;

const REJECT_MS = START_MS + APPROVED_COUNT * STEP_MS;
const WINDUP_MS = REJECT_MS + 300;
const THRUST_MS = WINDUP_MS + 160;
const EXTENDED_MS = THRUST_MS + 90;
const HOP_MS = 260;
const PEAK_MS = THRUST_MS + HOP_MS / 2;
const ANGER_TO = PEAK_MS + 1500;
const VERDICT_TO = PEAK_MS + 1900;
const FRIGHT_FROM = PEAK_MS + 40;
const SCRAMBLE_FROM = FRIGHT_FROM + 380;
const DASH_FROM = SCRAMBLE_FROM + 320;
const DASH_TO = DASH_FROM + 520;
const LOWER_FROM = DASH_TO;
const LOWER_TO = DASH_TO + 350;
const CRITIC_OUT_FROM = LOWER_TO + 200;
const CRITIC_OUT_TO = CRITIC_OUT_FROM + 650;

export const SCENE_DURATION_MS = CRITIC_OUT_TO;
export const POSTER_MS = START_MS + 690;

export const STOP_X = 78;
export const FLOOR_Y = 74;
export const NARRATOR_SCALE = 0.97;
const EXIT_X = 63;
const OFFSTAGE_X = 112;
const HOP_HEIGHT = 5;
const JUMP_HEIGHT = 5;
const CRITIC_TRAVEL: Point = { x: 68, y: 66 };
const STRIDE_MS = 170;

const PEN_ANGLE = -125;
const PEN_REACH = 8;
const PAGE_X_AXIS: Point = { x: 0.8, y: 0.42 };
const PAGE_Y_AXIS: Point = { x: -0.62, y: 0.6 };
const PAGE_CENTER: Point = { x: 46, y: 74 };

export const PAGE_TRANSFORM = `matrix(${PAGE_X_AXIS.x} ${PAGE_X_AXIS.y} ${PAGE_Y_AXIS.x} ${PAGE_Y_AXIS.y} ${PAGE_CENTER.x} ${PAGE_CENTER.y})`;

const writingAt = (x: number, y: number): HandPose => {
  const angle = (PEN_ANGLE * Math.PI) / 180;
  return {
    x: PAGE_CENTER.x + PAGE_X_AXIS.x * x + PAGE_Y_AXIS.x * y - Math.cos(angle) * PEN_REACH,
    y: PAGE_CENTER.y + PAGE_X_AXIS.y * x + PAGE_Y_AXIS.y * y - Math.sin(angle) * PEN_REACH,
    pen: PEN_ANGLE,
  };
};

const REST = writingAt(2, 5);
const DRAWN_BACK: HandPose = { x: 38, y: 79, pen: -60 };
const POINTING: HandPose = { x: 52, y: 56, pen: -26 };

const handKeyframes: (HandPose & { at: number })[] = [
  { at: 0, ...REST },
  ...Array.from({ length: APPROVED_COUNT }, (_, i) => START_MS + i * STEP_MS).flatMap((t) => [
    { at: t, ...REST },
    { at: t + WRITE_FROM, ...writingAt(-5, 0.5) },
    { at: t + WRITE_FROM + 120, ...writingAt(-1.5, 4) },
    { at: t + WRITE_TO, ...writingAt(5, -5) },
    { at: t + WRITE_TO + 250, ...REST },
  ]),
  { at: WINDUP_MS, ...REST },
  { at: THRUST_MS, ...DRAWN_BACK },
  { at: EXTENDED_MS, ...POINTING },
  { at: LOWER_FROM, ...POINTING },
  { at: LOWER_TO, ...REST },
];

const handAt = (time: number): HandPose => {
  const next = handKeyframes.findIndex((frame) => time < frame.at);
  if (next === -1) return REST;
  const from = handKeyframes[next - 1];
  const to = handKeyframes[next];
  const progress = easeInOut(between(time, from.at, to.at));
  return {
    x: mix(from.x, to.x, progress),
    y: mix(from.y, to.y, progress),
    pen: mix(from.pen, to.pen, progress),
  };
};

const standingAt = (x: number, opacity = 1): NarratorPose => ({
  x,
  opacity,
  lift: 0,
  lean: 0,
  fright: 0,
  stride: null,
});

const arrivingAt = (progress: number) =>
  progress > 0 ? standingAt(mix(OFFSTAGE_X, STOP_X, easeOut(progress))) : null;

const approvedNarratorAt = (stepTime: number) => {
  const left = between(stepTime, LEAVE_FROM, LEAVE_TO);
  if (left < 1) return standingAt(mix(STOP_X, EXIT_X, easeInOut(left)), 1 - easeInOut(left));
  return arrivingAt(between(stepTime, ENTER_FROM, ENTER_TO));
};

const rejectedNarratorAt = (time: number): NarratorPose | null => {
  if (time >= DASH_TO) return null;
  if (time < FRIGHT_FROM) return standingAt(STOP_X);

  const jump = between(time, FRIGHT_FROM, FRIGHT_FROM + 220);
  const tremble = time < SCRAMBLE_FROM ? Math.sin(time / 9) * 0.9 : 0;
  const dash = between(time, DASH_FROM, DASH_TO);

  return {
    x: STOP_X + tremble + (OFFSTAGE_X - STOP_X) * dash ** 1.6,
    lift: arc(jump) * JUMP_HEIGHT,
    lean: 14 * between(time, SCRAMBLE_FROM, DASH_FROM),
    opacity: 1,
    fright: between(time, FRIGHT_FROM, FRIGHT_FROM + 90),
    stride: time < SCRAMBLE_FROM ? null : ((time - SCRAMBLE_FROM) / STRIDE_MS) * 2 * Math.PI,
  };
};

const criticAt = (time: number): Point => {
  const hop = between(time, THRUST_MS, THRUST_MS + HOP_MS);
  const incoming = 1 - easeOut(between(time, 0, CRITIC_IN_TO));
  const outgoing = easeIn(between(time, CRITIC_OUT_FROM, CRITIC_OUT_TO));
  const away = incoming + outgoing;
  return {
    x: -away * CRITIC_TRAVEL.x,
    y: away * CRITIC_TRAVEL.y - arc(hop) * HOP_HEIGHT,
  };
};

const fadeAt = (time: number, from: number, to: number, fadeStart: number): Fade | null => {
  const progress = between(time, from, to);
  if (progress <= 0 || progress >= 1) return null;
  return { progress, opacity: 1 - between(progress, fadeStart, 1) };
};

export const sceneAt = (time: number): Scene => {
  const step = Math.floor((time - START_MS) / STEP_MS);
  const stepTime = time - START_MS - step * STEP_MS;
  const isApproving = step >= 0 && step < APPROVED_COUNT;
  return {
    narrator: isApproving
      ? approvedNarratorAt(stepTime)
      : time < START_MS
        ? arrivingAt(between(time, FIRST_ENTER_FROM, FIRST_ENTER_TO))
        : rejectedNarratorAt(time),
    critic: criticAt(time),
    hand: handAt(time),
    written: isApproving
      ? between(stepTime, WRITE_FROM, WRITE_TO) * (1 - between(stepTime, ENTER_FROM, ENTER_TO))
      : 0,
    tick: isApproving ? fadeAt(stepTime, WRITE_TO, RISE_TO, 0.45) : null,
    verdict: fadeAt(time, PEAK_MS, VERDICT_TO, 0.65),
    anger: fadeAt(time, PEAK_MS, ANGER_TO, 0.75),
    sweat: fadeAt(time, FRIGHT_FROM, SCRAMBLE_FROM + 100, 0.5),
    dust: fadeAt(time, DASH_FROM - 60, DASH_TO + 250, 0.3),
  };
};

export const elbowBetween = (shoulder: Point, hand: Point, upper: number, fore: number): Point => {
  const dx = hand.x - shoulder.x;
  const dy = hand.y - shoulder.y;
  const reach = Math.min(Math.hypot(dx, dy), upper + fore - 0.01);
  const along = (upper ** 2 - fore ** 2 + reach ** 2) / (2 * reach);
  const height = Math.sqrt(Math.max(0, upper ** 2 - along ** 2));
  const angle = Math.atan2(dy, dx);
  return {
    x: shoulder.x + Math.cos(angle) * along - Math.sin(angle) * height,
    y: shoulder.y + Math.sin(angle) * along + Math.cos(angle) * height,
  };
};
