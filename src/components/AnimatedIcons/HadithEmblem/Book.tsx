import React from "react";
import { BookPose } from "./scene";

const Book: React.FC<BookPose> = ({ x, y, scale, pages, closed }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {closed < 1 ? (
      <g transform={`scale(${1 - closed * 0.6} 1)`}>
        {Array.from({ length: pages }, (_, i) => (
          <path
            key={i}
            d="M-11 4.5Q-5 2.5 0 5.5Q5 2.5 11 4.5"
            strokeWidth={1.2}
            transform={`translate(0 ${(i + 1) * 0.9})`}
          />
        ))}
        <path
          d="M0 -5C-3 -7 -7.5 -7 -11 -5.5V4.5C-7.5 3 -3 3 0 5.5C3 3 7.5 3 11 4.5V-5.5C7.5 -7 3 -7 0 -5ZV5.5"
          strokeWidth={2}
          className="fill-white dark:fill-amber-950"
        />
        {pages > 0 && (
          <path
            d="M8.5 -3.6H3M8.5 -0.8H3M-3 -3.6H-8.5M-3 -0.8H-8.5"
            strokeWidth={1.2}
            className="stroke-amber-700 dark:stroke-amber-300"
          />
        )}
      </g>
    ) : (
      <>
        <rect x={-9} y={-11.5} width={18} height={23} rx={2} fill="currentColor" stroke="none" />
        <path
          d="M-5 -7.5H5M-5 7.5H5M0 -4L3 0L0 4L-3 0Z"
          strokeWidth={1.6}
          className="stroke-amber-300 dark:stroke-amber-700"
        />
      </>
    )}
  </g>
);

export default Book;
