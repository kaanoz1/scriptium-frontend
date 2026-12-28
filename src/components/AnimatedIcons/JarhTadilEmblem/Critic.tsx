import React from "react";
import { elbowBetween, PAGE_TRANSFORM, Point } from "./scene";

type Props = { position: Point; hand: Point & { pen: number }; written: number };

export const TICK_PATH = "M-5 0.5L-1.5 4L5 -5";

const PAGE_PATH = "M-7 -10H7V10H-7Z";
const RIGHT_SHOULDER: Point = { x: 25, y: 68.5 };
const UPPER_ARM = 14;
const FOREARM = 14;

const Critic: React.FC<Props> = ({ position, hand, written }) => {
  const elbow = elbowBetween(RIGHT_SHOULDER, hand, UPPER_ARM, FOREARM);

  return (
    <g transform={`translate(${position.x} ${position.y})`} strokeWidth={5}>
      <path d="M15 63.5L19 78L36 77" />
      <g strokeWidth={3.6}>
        <path d={PAGE_PATH} transform={`translate(0 2.5) ${PAGE_TRANSFORM}`} fill="currentColor" />
        <path
          d={PAGE_PATH}
          transform={PAGE_TRANSFORM}
          strokeWidth={2.4}
          className="fill-white dark:fill-red-950"
        />
      </g>
      <path
        d={TICK_PATH}
        transform={PAGE_TRANSFORM}
        pathLength={1}
        strokeDasharray="1 2"
        strokeDashoffset={1 - written}
        opacity={written > 0 ? 1 : 0}
        strokeWidth={2.6}
      />
      <path d="M15 63.5L25 68.5M20 66Q13 84 13 114" />
      <circle cx={26} cy={53} r={10} fill="currentColor" stroke="none" />
      <path d={`M${RIGHT_SHOULDER.x} ${RIGHT_SHOULDER.y}L${elbow.x} ${elbow.y}L${hand.x} ${hand.y}`} />
      <path
        d="M-2 0H8"
        strokeWidth={2.8}
        transform={`translate(${hand.x} ${hand.y}) rotate(${hand.pen})`}
        className="stroke-red-500"
      />
    </g>
  );
};

export default Critic;
