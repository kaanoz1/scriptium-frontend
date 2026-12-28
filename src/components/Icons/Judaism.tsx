import React from "react";
import Glyph, { GlyphProps, SOLID, TONE } from "@/components/Icons/Glyph";

export const TorahScrollGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <path d="M9.5 7.5h13v17h-13Z" {...TONE} />
    <path d="M9.5 7.5h13M9.5 24.5h13" />
    <rect x="4.5" y="6" width="5" height="20" rx="1.2" />
    <rect x="22.5" y="6" width="5" height="20" rx="1.2" />
    <path d="M7 6V3.5M25 6V3.5M7 26v2.5M25 26v2.5" />
    <circle cx="7" cy="2.7" r="1.2" {...SOLID} />
    <circle cx="25" cy="2.7" r="1.2" {...SOLID} />
    <circle cx="7" cy="29.3" r="1.2" {...SOLID} />
    <circle cx="25" cy="29.3" r="1.2" {...SOLID} />
    <path d="M12.5 11.5h7M14.5 14.5h5M12.5 17.5h7M15.5 20.5h4" />
  </Glyph>
);

export const SixOrdersGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <path d="M3 8h4.3v19H3ZM11.6 5h4.3v22h-4.3ZM20.2 9h4.3v18h-4.3Z" {...TONE} />
    <path d="M3 8h4.3v19H3ZM7.3 11h4.3v16H7.3ZM11.6 5h4.3v22h-4.3ZM15.9 10h4.3v17h-4.3ZM20.2 9h4.3v18h-4.3ZM24.5 6.5h4.3V27h-4.3Z" />
    <path d="M3 12h4.3M7.3 23h4.3M11.6 9h4.3M11.6 23h4.3M15.9 14h4.3M20.2 23h4.3M24.5 10.5h4.3" />
    <path d="M2 29.5h28" />
  </Glyph>
);

export const DafGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <rect x="3.5" y="2.5" width="25" height="27" rx="1.5" />
    <path d="M12.3 12h7.2M12.3 14.7h7.2M12.3 17.4h7.2M12.3 20.1h7.2" />
    <path d="M6.5 5.5h9v3.5h-6.2v14.5h4v3H6.5Z" {...TONE} />
    <path d="M6.5 5.5h9v3.5h-6.2v14.5h4v3H6.5ZM18 5.5h7.5v21H16v-3h7V9h-5Z" />
  </Glyph>
);

export const PomegranateGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <path d="M16 8.5c7 0 11.5 4 11.5 10s-5 10.5-11.5 10.5S4.5 24.5 4.5 18.5s4.5-10 11.5-10Z" {...TONE} />
    <path d="M13 8.7c-5.3.8-8.5 4.5-8.5 9.8C4.5 24.5 9.5 29 16 29s11.5-4.5 11.5-10.5c0-5.3-3.2-9-8.5-9.8" />
    <path d="M13 8.7L11.5 3l3 1.8L16 2.5l1.5 2.3l3-1.8L19 8.7" />
    <path d="M16 12c3.8 1.5 5.5 4 5.5 7s-2 5.2-5.5 6.5c-3.5-1.3-5.5-3.5-5.5-6.5s1.7-5.5 5.5-7Z" />
    <circle cx="16" cy="15.5" r="1.2" {...SOLID} />
    <circle cx="13.6" cy="18.2" r="1.2" {...SOLID} />
    <circle cx="18.4" cy="18.2" r="1.2" {...SOLID} />
    <circle cx="16" cy="19.8" r="1.2" {...SOLID} />
    <circle cx="14.3" cy="22.2" r="1.2" {...SOLID} />
    <circle cx="17.7" cy="22.2" r="1.2" {...SOLID} />
  </Glyph>
);

export const TargumGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <path d="M4.5 4.5h12A1.5 1.5 0 0 1 18 6v7h-3.5A1.5 1.5 0 0 0 13 14.5v5H4.5A1.5 1.5 0 0 1 3 18V6A1.5 1.5 0 0 1 4.5 4.5Z" {...TONE} />
    <path d="M18 9V6a1.5 1.5 0 0 0-1.5-1.5h-12A1.5 1.5 0 0 0 3 6v12a1.5 1.5 0 0 0 1.5 1.5H9" />
    <path d="M6.3 7.5l7.5 7.5M13.3 7.5c.4 2-.4 2.8-1.8 3.8M6.8 15.5c-.5-2 .2-3.5 2-4.7" />
    <path d="M13 13h14.5a1.5 1.5 0 0 1 1.5 1.5v12a1.5 1.5 0 0 1-1.5 1.5h-13a1.5 1.5 0 0 1-1.5-1.5V19" />
    <path d="M18.5 18h7M18.5 21.5h7M21.5 25h4" />
    <path d="M22 5c3 0 4.5 1.5 4.5 4.5M24.8 8l1.7 1.7L28.2 8" />
  </Glyph>
);

export const TabletsGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <path d="M3.5 28V10a6.25 6.25 0 0 1 12.5 0v18ZM16 28V10a6.25 6.25 0 0 1 12.5 0v18Z" {...TONE} />
    <path d="M3.5 28V10a6.25 6.25 0 0 1 12.5 0v18ZM16 28V10a6.25 6.25 0 0 1 12.5 0v18Z" />
    <path d="M7 10.5h5.5M7 14h4M7 17.5h5.5M7 21h4M7 24.5h5.5M19.5 10.5H25M21 14h4M19.5 17.5H25M21 21h4M19.5 24.5H25" />
  </Glyph>
);

export const ResponsaGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <path d="M4.5 13.5h11L18 16l5 2v8.5a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 3 26.5V15a1.5 1.5 0 0 1 1.5-1.5Z" {...TONE} />
    <path d="M23 18v8.5a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 3 26.5V15a1.5 1.5 0 0 1 1.5-1.5H15.5" />
    <path d="M3.5 14.5l9.5 7.5l4-3.2M3.5 27.5l6.5-7.5M22.5 27.5l-6-7" />
    <path d="M18 16c1-6.5 4.5-11.5 11-13.5c.3 6.5-3 11-9 12.5M18 16c1.8-3.5 4-6.5 7-9" />
    <circle cx="13" cy="22" r="2" {...SOLID} />
  </Glyph>
);

export const OilLampGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <path d="M25.5 3c3.2 3.5 3.2 7.5 0 8.3c-3.2-.8-3.2-4.8 0-8.3Z" {...SOLID} />
    <path d="M7 16.5h11c2.5 0 4-3 7.5-3c2 0 3.5 1 3.5 2c-3 .5-4.5 8.5-12 8.5h-4c-4 0-6-3.5-6-7.5Z" {...TONE} />
    <path d="M7 16.5h11c2.5 0 4-3 7.5-3c2 0 3.5 1 3.5 2c-3 .5-4.5 8.5-12 8.5h-4c-4 0-6-3.5-6-7.5Z" />
    <path d="M7.3 18.5c-6 .5-6-6-1.3-5.5c1.5.2 2 1.5 1.5 3.5M11 24l-1.5 4.5h11L19 24M10.5 16.5c0-2 1.2-3 3-3s3 1 3 3M13.5 13.5v-2" />
  </Glyph>
);

const SEFIROT: ReadonlyArray<[number, number]> = [
  [16, 3.5], [24.5, 8], [7.5, 8], [24.5, 15], [7.5, 15], [16, 13], [24.5, 22], [7.5, 22], [16, 21], [16, 28.5],
];

export const SefirotGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <path d="M16 3.5L24.5 8v14L16 28.5L7.5 22V8Z" {...TONE} />
    <path
      d="M16 3.5L24.5 8v14L16 28.5L7.5 22V8ZM7.5 8h17M7.5 15L16 13l8.5 2M7.5 8l8.5 5l8.5-5M7.5 15l8.5 6l8.5-6M7.5 22L16 21l8.5 1M16 3.5v25"
      strokeWidth={1}
    />
    {SEFIROT.map(([cx, cy]) => (
      <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2" {...SOLID} />
    ))}
  </Glyph>
);
