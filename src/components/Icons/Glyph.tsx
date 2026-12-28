import React from "react";

export type GlyphProps = { size?: number; className?: string };

export const TONE = { fill: "currentColor", fillOpacity: 0.2, stroke: "none" } as const;
export const SOLID = { fill: "currentColor", stroke: "none" } as const;

const point = (cx: number, cy: number, radius: number, degrees: number) => {
  const angle = ((degrees - 90) * Math.PI) / 180;
  return `${(cx + radius * Math.cos(angle)).toFixed(2)},${(cy + radius * Math.sin(angle)).toFixed(2)}`;
};

export const eightPointStar = (cx: number, cy: number, radius: number) =>
  Array.from({ length: 16 }, (_, i) =>
    point(cx, cy, i % 2 === 0 ? radius : radius * 0.7654, i * 22.5),
  ).join(" ");

const Glyph: React.FC<GlyphProps & { children: React.ReactNode }> = ({ size = 28, className, children }) => (
  <svg
    aria-hidden
    viewBox="0 0 32 32"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {children}
  </svg>
);

export default Glyph;
