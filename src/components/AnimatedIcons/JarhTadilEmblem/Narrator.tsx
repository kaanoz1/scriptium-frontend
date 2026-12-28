import React from "react";
import { FLOOR_Y, NARRATOR_SCALE, NarratorPose } from "./scene";

const STRIDE_LENGTH = 8;
const STEP_HEIGHT = 6;

const footAt = (phase: number) =>
  `${Math.cos(phase) * STRIDE_LENGTH} ${-Math.max(0, Math.sin(phase)) * STEP_HEIGHT}`;

const Narrator: React.FC<NarratorPose> = ({ x, lift, lean, opacity, fright, stride }) => {
  const handX = 7 + fright * 1.5;
  const handY = -16 - fright * 18;
  const feet = stride === null ? ["-5.5 0", "5.5 0"] : [footAt(stride), footAt(stride + Math.PI)];

  return (
    <g
      transform={`translate(${x} ${FLOOR_Y - lift}) rotate(${lean}) scale(${NARRATOR_SCALE})`}
      opacity={opacity}
      strokeWidth={3.6}
      className="text-red-500 dark:text-red-400"
    >
      <circle cy={-35} r={5.8} fill="currentColor" stroke="none" />
      <path d={`M0 -28V-14M${-handX} ${handY}L0 -25L${handX} ${handY}`} />
      <path d={`M${feet[0]}L0 -14L${feet[1]}`} />
    </g>
  );
};

export default Narrator;
