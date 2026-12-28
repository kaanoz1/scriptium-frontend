import React from "react";
import { easeOut } from "../easing";
import { TICK_PATH } from "./Critic";
import { Fade, FLOOR_Y, NARRATOR_SCALE, STOP_X } from "./scene";
import { KADHDHAB_PATH } from "./verdict";

const HEAD_Y = FLOOR_Y - 35 * NARRATOR_SCALE;
const CORNER_PATH = "M2 -8.5Q2.2 -2.2 8.5 -2";

export const Tick: React.FC<Fade> = ({ progress, opacity }) => {
  const rise = easeOut(progress);
  return (
    <path
      d={TICK_PATH}
      strokeWidth={3}
      opacity={opacity}
      transform={`translate(${47 + rise * 3} ${62 - rise * 44}) scale(${1 + rise})`}
    />
  );
};

export const Verdict: React.FC<Fade> = ({ progress, opacity }) => {
  const rise = easeOut(progress);
  return (
    <path
      d={KADHDHAB_PATH}
      fill="currentColor"
      stroke="none"
      opacity={Math.min(opacity, progress * 12)}
      transform={`translate(67 ${18 - rise * 6}) scale(0.85)`}
    />
  );
};

export const Anger: React.FC<Fade> = ({ progress, opacity }) => {
  const pop = Math.min(1, progress * 12);
  const pulse = 1 + 0.12 * Math.sin(progress * 38);
  return (
    <g opacity={opacity}>
      <g
        transform={`translate(12 27) scale(${pop * pulse})`}
        strokeWidth={2.8}
        className="stroke-red-500 dark:stroke-red-400"
      >
        {[0, 90, 180, 270].map((angle) => (
          <path key={angle} d={CORNER_PATH} transform={`rotate(${angle})`} />
        ))}
      </g>
      <path d="M0 -8V1M0 7V7.1" strokeWidth={4} transform={`translate(28 27) rotate(10) scale(${pop})`} />
    </g>
  );
};

export const Sweat: React.FC<Fade> = ({ progress, opacity }) => (
  <g opacity={opacity} strokeWidth={2.2} className="stroke-red-400 dark:stroke-red-300">
    {[-80, -52, 52, 80].map((angle) => (
      <path key={angle} d="M0 -10V-13" transform={`translate(${STOP_X} ${HEAD_Y}) scale(1.1) rotate(${angle}) translate(0 ${-progress * 5})`} />
    ))}
  </g>
);

export const Dust: React.FC<Fade> = ({ progress, opacity }) => (
  <g opacity={opacity} strokeWidth={2.4} className="stroke-red-400 dark:stroke-red-300">
    <path d={`M${72 + progress * 6} ${FLOOR_Y - 20}H${80 + progress * 14}`} />
    <path d={`M${66 + progress * 8} ${FLOOR_Y - 12}H${76 + progress * 16}`} />
    <path d={`M${70 + progress * 6} ${FLOOR_Y - 4}H${78 + progress * 14}`} />
  </g>
);
