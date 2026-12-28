import React from "react";
import { clamp } from "../easing";
import { PagePose } from "./scene";

const LINES = [-3, 0, 3];

const Page: React.FC<Omit<PagePose, "key">> = ({ x, y, angle, scale, ink }) => (
  <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
    <rect
      x={-5.5}
      y={-7}
      width={11}
      height={14}
      rx={1.6}
      strokeWidth={2}
      className={
        ink > 0
          ? "fill-white dark:fill-amber-950"
          : "fill-white stroke-amber-600 dark:fill-amber-950 dark:stroke-amber-500"
      }
    />
    {LINES.map((line, i) => {
      const drawn = clamp(ink * 3 - i);
      return drawn > 0 ? (
        <path
          key={line}
          d={`M2.7 ${line}H${2.7 - 5.4 * drawn}`}
          strokeWidth={1.5}
          className="stroke-amber-700 dark:stroke-amber-300"
        />
      ) : null;
    })}
  </g>
);

export default Page;
