"use client";

import { devanagariSerif, greekSerif, hebrewSerif } from "@/fonts/Watermark";

const AR = "font-arabic";
const HE = hebrewSerif.className;
const GR = greekSerif.className;
const DV = devanagariSerif.className;

const GLYPHS: { char: string; font: string }[] = [
  { char: "ق", font: AR },
  { char: "א", font: HE },
  { char: "Ω", font: GR },
  { char: "ॐ", font: DV },
  { char: "ر", font: AR },
  { char: "ב", font: HE },
  { char: "Λ", font: GR },
  { char: "ك", font: AR },
  { char: "ש", font: HE },
  { char: "Σ", font: GR },
  { char: "ب", font: AR },
  { char: "ת", font: HE },
];

const HeroOrbit = () => {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-144 -translate-x-1/2 -translate-y-1/2 animate-[spin_180s_linear_infinite] motion-reduce:animate-none md:size-184"
    >
      <div className="absolute inset-0 rounded-full border border-dashed border-foreground/[0.07]" />
      {GLYPHS.map((glyph, i) => {
        const angle = (i / GLYPHS.length) * Math.PI * 2;
        return (
          <span
            key={i}
            className={`absolute select-none text-2xl text-foreground/12 md:text-3xl ${glyph.font}`}
            style={{
              left: `${(50 + 50 * Math.cos(angle)).toFixed(3)}%`,
              top: `${(50 + 50 * Math.sin(angle)).toFixed(3)}%`,
              transform: "translate(-50%, -50%)",
            }}
          >
            {glyph.char}
          </span>
        );
      })}
    </div>
  );
};

export default HeroOrbit;
