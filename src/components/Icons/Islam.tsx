import React from "react";
import Glyph, { eightPointStar, GlyphProps, SOLID, TONE } from "@/components/Icons/Glyph";

export const MushafGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <path d="M16 7.5C12.5 4.8 7.8 4.3 3 5.5v11.5c4.8-1.2 9.5-.7 13 2c3.5-2.7 8.2-3.2 13-2V5.5c-4.8-1.2-9.5-.7-13 2Z" {...TONE} />
    <path d="M16 7.5C12.5 4.8 7.8 4.3 3 5.5v11.5c4.8-1.2 9.5-.7 13 2c3.5-2.7 8.2-3.2 13-2V5.5c-4.8-1.2-9.5-.7-13 2ZM16 7.5V19" />
    <path d="M6.5 21L23 29M25.5 21L9 29" />
    <path d="M19.5 13.3c2-.8 4-1 6-.8" />
    <polygon points={eightPointStar(9.5, 11.2, 2.9)} {...SOLID} />
    <path d="M19.5 9.8c2-.8 4-1 6-.8" />
  </Glyph>
);

export const MarginaliaGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <rect x="4" y="3" width="24" height="26" rx="2" />
    <rect x="11" y="9.5" width="10" height="13" {...TONE} />
    <rect x="11" y="9.5" width="10" height="13" />
    <path d="M13.5 13h5M13.5 16h5M13.5 19h5" />
    <path d="M6.5 12l2.3-2.3M6.5 16.5l2.3-2.3M6.5 21l2.3-2.3M23.2 12l2.3-2.3M23.2 16.5l2.3-2.3M23.2 21l2.3-2.3M10 6.8h12M10 25.5h12" />
  </Glyph>
);

export const IsnadGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <polygon points={eightPointStar(16, 6, 4.2)} {...SOLID} />
    <path d="M16 10.5v3M16 13.5c0 2-6.5 1-6.5 3.5M16 13.5c0 2 6.5 1 6.5 3.5M9.5 21c0 2.5-4 1.3-4 3.7M9.5 21c0 2.5 6.5 1.3 6.5 3.7M22.5 21c0 2.5 4 1.3 4 3.7" />
    <circle cx="9.5" cy="18.7" r="2.2" {...TONE} />
    <circle cx="22.5" cy="18.7" r="2.2" {...TONE} />
    <circle cx="9.5" cy="18.7" r="2.2" />
    <circle cx="22.5" cy="18.7" r="2.2" />
    <circle cx="5.5" cy="26.7" r="2" />
    <circle cx="16" cy="26.7" r="2" />
    <circle cx="26.5" cy="26.7" r="2" />
  </Glyph>
);

export const NarratorGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <path d="M7 10.5C6 5.5 10 3 14 3s8 2.5 7 7.5c-4 1.5-10 1.5-14 0Z" {...TONE} />
    <path d="M7 10.5C6 5.5 10 3 14 3s8 2.5 7 7.5c-4 1.5-10 1.5-14 0ZM7.5 7.5c4.5.8 8.5-.4 11-3.3M11 11.5c3.5-.8 6.8-2.7 9.2-5.5" />
    <path d="M9 11.7v3c0 4 2.5 7.3 5 7.3s5-3.3 5-7.3v-3c-.3 2-.8 3.5-2 3.8c-1.8.4-4.2.4-6 0c-1.2-.3-1.7-1.8-2-3.8Z" {...SOLID} />
    <path d="M9 11.7v3c0 4 2.5 7.3 5 7.3" />
    <path d="M3 29c0-4.5 3-7.5 7.5-8.5M17.5 20.5l1 .3" />
    <circle cx="23" cy="24" r="5.5" />
    <path d="M20.5 24.2l1.8 1.8l3.2-3.6" />
  </Glyph>
);

export const MizanGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <polygon points={eightPointStar(16, 5, 3)} {...SOLID} />
    <path d="M16 8.5V27M10.5 28.5h11M12.5 26.5c1.5-1 5.5-1 7 0M5 11.5c4 1.5 7-1.5 11-.5s7 1 11-1" />
    <path d="M5 11.5L1.8 19.5h6.4ZM27 10l-3.2 8h6.4Z" />
    <path d="M1.8 19.5a3.2 3.6 0 0 0 6.4 0ZM23.8 18a3.2 3.6 0 0 0 6.4 0Z" {...SOLID} />
  </Glyph>
);

export const RootsGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <path d="M16 2.5c5 1.5 7.5 5 7.5 8.5c0 2.5-2.5 4.5-7.5 4.5s-7.5-2-7.5-4.5c0-3.5 2.5-7 7.5-8.5Z" {...TONE} />
    <path d="M16 2.5c5 1.5 7.5 5 7.5 8.5c0 2.5-2.5 4.5-7.5 4.5s-7.5-2-7.5-4.5c0-3.5 2.5-7 7.5-8.5ZM16 8v11M16 12l3-2.5M16 11l-2.5-2" />
    <path d="M3 19h7M22 19h7" />
    <path d="M16 19v10.5M16 19c0 4-3 3.5-5 5.5c-1.2 1.2-1.5 2.5-1.5 4.5M16 19c0 4 3 3.5 5 5.5c1.2 1.2 1.5 2.5 1.5 4.5M11 24.5c-2 0-4 .5-5.5 2M21 24.5c2 0 4 .5 5.5 2" />
  </Glyph>
);

export const KalamGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <path d="M16 2.5c1 3.5 11 4.5 11 13c0 5-3.5 8-8 8.5L13 29.5V24c-4.5-.5-8-3.5-8-8.5c0-8.5 10-9.5 11-13Z" {...TONE} />
    <path d="M16 2.5c1 3.5 11 4.5 11 13c0 5-3.5 8-8 8.5L13 29.5V24c-4.5-.5-8-3.5-8-8.5c0-8.5 10-9.5 11-13Z" />
    <polygon points={eightPointStar(16, 15.7, 4.8)} />
    <circle cx="16" cy="15.7" r="1.4" {...SOLID} />
  </Glyph>
);

export const HijraGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <path d="M2.5 27c4-5.5 8.5-7 13.5-4.5s9.5 1 13.5-2v9h-27Z" {...TONE} />
    <path d="M2.5 27c4-5.5 8.5-7 13.5-4.5s9.5 1 13.5-2" />
    <path d="M10.5 21.5c.8-4 .8-7.5-.5-11.5" />
    <path d="M10 10c-1-3-3.5-4-6.5-3M10 10c-3-1-5.5.5-6.5 3.5M10 10c.5-3.3 2.5-5 5.5-5M10 10c3-1.5 5.8-.5 7 2M10 10c2 .8 3.5 2.5 3.8 5" />
    <circle cx="24" cy="8" r="3" {...SOLID} />
    <path d="M13 29.5c2-1 3-1.7 5-1.7s3.5-.3 5.5-1.8" strokeDasharray="1.5 2.8" />
  </Glyph>
);

export const SemaGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <path d="M13.8 7l.6-4.5h3.2l.6 4.5Z" {...SOLID} />
    <circle cx="16" cy="9" r="2.3" />
    <path d="M14 13c-2 5-6 9-11 11.5c4 1 6.5.5 8.5 2.5c2 1.5 7 1.5 9 0c2-2 4.5-1.5 8.5-2.5c-5-2.5-9-6.5-11-11.5Z" {...TONE} />
    <path d="M14 13c-2 5-6 9-11 11.5c4 1 6.5.5 8.5 2.5c2 1.5 7 1.5 9 0c2-2 4.5-1.5 8.5-2.5c-5-2.5-9-6.5-11-11.5Z" />
    <path d="M14 13.5c-3.5.5-6-1-8-4.5l-2-.8M18 13.5c3.5.5 6 1.5 8 4l2 .3" />
    <path d="M14.5 18c-.5 3-1.5 5.5-3 7.5M17.5 18c.5 3 1.5 5.5 3 7.5" />
  </Glyph>
);

export const CodexGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <path d="M4 4.5h15v23H4Z" {...TONE} />
    <path d="M19 4.5H5.5A1.5 1.5 0 0 0 4 6v20a1.5 1.5 0 0 0 1.5 1.5H19ZM19 4.5h3v23h-3" />
    <path d="M22 6l6.5 10L22 26" />
    <polygon points={eightPointStar(11.5, 16, 4.6)} />
    <circle cx="11.5" cy="16" r="1.3" {...SOLID} />
    <path d="M6.8 7.3h2M6.8 7.3v2M16.2 7.3h-2M16.2 7.3v2M6.8 24.7h2M6.8 24.7v-2M16.2 24.7h-2M16.2 24.7v-2" />
  </Glyph>
);

export const TwoScriptsGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <path d="M13 3h14.5A1.5 1.5 0 0 1 29 4.5V19a1.5 1.5 0 0 1-1.5 1.5H22V10H11.5V4.5A1.5 1.5 0 0 1 13 3Z" {...TONE} />
    <path d="M11.5 7V4.5A1.5 1.5 0 0 1 13 3h14.5A1.5 1.5 0 0 1 29 4.5V19a1.5 1.5 0 0 1-1.5 1.5H25" />
    <rect x="3" y="10" width="19" height="19" rx="1.5" />
    <path d="M8 25l4.5-11L17 25M9.7 21.5h5.6" />
    <path d="M26.3 5.8c-1.8-1-3.7.2-2.8 1.5c.5.7 1.6.7 2.7.2c-2.6 1.2-3.2 3.7-1.5 5c.6.5 1.3.6 2 .4" />
  </Glyph>
);
