import React from "react";
import Glyph, { GlyphProps, SOLID, TONE } from "@/components/Icons/Glyph";

export const GospelGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <path d="M8 3h16.5v20.5H8a3 3 0 0 0-3 3V6a3 3 0 0 1 3-3Z" {...TONE} />
    <path d="M24.5 23.5V3H8a3 3 0 0 0-3 3v20.5a3 3 0 0 1 3-3h16.5ZM5 26.5a3 3 0 0 0 3 3h16.5" />
    <path d="M14.75 6.5v13M10.5 11h8.5" />
    <circle cx="14.75" cy="11" r="2.6" />
    <path d="M24.5 8.5h2.7M24.5 18h2.7" />
    <circle cx="28" cy="8.5" r="1.1" {...SOLID} />
    <circle cx="28" cy="18" r="1.1" {...SOLID} />
  </Glyph>
);

export const HiddenJarGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <path d="M10.5 13c-4 2.5-5 8-2.5 12.5c1 2 2.5 3.5 4 4h8c1.5-.5 3-2 4-4c2.5-4.5 1.5-10-2.5-12.5Z" {...TONE} />
    <path d="M10.5 13c-4 2.5-5 8-2.5 12.5c1 2 2.5 3.5 4 4h8c1.5-.5 3-2 4-4c2.5-4.5 1.5-10-2.5-12.5M9 10.5h14V13H9Z" />
    <path d="M12 10.5V4.2a1.7 1.7 0 0 1 3.4 0v6.3M15.4 5h3.2v5.5M18.6 3.5a1.5 1.5 0 0 1 3 0v7" />
    <path d="M7 19.5c2 1.3 4 1.3 6 0s4-1.3 6 0s4 1.3 6 0" />
  </Glyph>
);

export const InitialGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <rect x="3" y="3" width="16" height="16" rx="1.5" {...TONE} />
    <rect x="3" y="3" width="16" height="16" rx="1.5" />
    <path d="M7 15.5L11 6l4 9.5M8.5 12.3c1.5 1.2 3.5-1.2 5 0" />
    <path d="M19 6c3 0 3.5 2 6 1.5c1.5-.3 2.5-1.5 1.5-2.5s-2.5 0-2 1.3M6 19c0 3 2 3.5 1.5 6c-.3 1.5-1.5 2.5-2.5 1.5s0-2.5 1.3-2" />
    <path d="M22.5 12H29M22.5 16.5H29M12 23h17M12 27.5h12" />
  </Glyph>
);

export const ChurchFatherGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <circle cx="16" cy="11" r="8.8" {...TONE} />
    <circle cx="16" cy="11" r="8.8" />
    <circle cx="16" cy="10" r="3.9" />
    <path d="M12.1 10.5c.4 2 1.6 2.5 3.9 2.5s3.5-.5 3.9-2.5c.6 4.5-1.2 8.3-3.9 10.3c-2.7-2-4.5-5.8-3.9-10.3Z" {...SOLID} />
    <path d="M4 29.5c.5-5 3.5-8.5 8.5-9.5M28 29.5c-.5-5-3.5-8.5-8.5-9.5M11.5 20.5L16 29.5l4.5-9" />
    <path d="M8.5 25v3.5M6.8 26.5h3.4M23.5 25v3.5M21.8 26.5h3.4" />
  </Glyph>
);

export const CouncilGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <path d="M3 24a13 13 0 0 1 26 0h-6a7 7 0 0 0-14 0Z" {...TONE} />
    <path d="M3 24a13 13 0 0 1 26 0h-6a7 7 0 0 0-14 0ZM8.2 13.2l3.5 4.5M23.8 13.2l-3.5 4.5M16 11v6" />
    <path d="M16 20.5v8.5M13.2 23.3h5.6" />
    <circle cx="5.5" cy="12" r="1.5" {...SOLID} />
    <circle cx="11.3" cy="7.8" r="1.5" {...SOLID} />
    <circle cx="20.7" cy="7.8" r="1.5" {...SOLID} />
    <circle cx="26.5" cy="12" r="1.5" {...SOLID} />
    <path d="M5 28.5h5M22 28.5h5" />
  </Glyph>
);

export const TrinityGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <circle cx="16" cy="18" r="7.6" {...TONE} />
    <path d="M16 4A12.12 12.12 0 0 1 3.88 25A12.12 12.12 0 0 1 28.12 25A12.12 12.12 0 0 1 16 4Z" />
    <circle cx="16" cy="18" r="7.6" />
    <circle cx="16" cy="18" r="1.5" {...SOLID} />
  </Glyph>
);

export const KeysGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <circle cx="8" cy="24.5" r="4.2" {...TONE} />
    <circle cx="24" cy="24.5" r="4.2" {...TONE} />
    <circle cx="8" cy="24.5" r="4.2" />
    <circle cx="24" cy="24.5" r="4.2" />
    <circle cx="8" cy="24.5" r="1.2" {...SOLID} />
    <circle cx="24" cy="24.5" r="1.2" {...SOLID} />
    <path d="M10.6 21.2L24.5 3.5M21.4 21.2L17 15.6M15 13L7.5 3.5" />
    <path d="M24.5 3.5l4 3.2l-1.5 1.9l-1.5-1.2l-1 1.3l1.5 1.2l-1.5 1.9l-2.7-2.2M7.5 3.5l-4 3.2L5 8.6l1.5-1.2l1 1.3L6 9.9l1.5 1.9l2.7-2.2" />
  </Glyph>
);

export const ChaliceGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <circle cx="16" cy="7" r="4.2" {...TONE} />
    <circle cx="16" cy="7" r="4.2" />
    <path d="M16 5v4M14 7h4" />
    <path d="M8 13.5h16c0 5-3 8.5-8 8.5s-8-3.5-8-8.5Z" {...TONE} />
    <path d="M8 13.5h16c0 5-3 8.5-8 8.5s-8-3.5-8-8.5ZM16 22v5M10 29.5c0-2 3-2.5 6-2.5s6 .5 6 2.5Z" />
    <path d="M14.3 24.5h3.4M9 4L7 2.8M8.5 8.5l-2.2.8M23 4l2-1.2M23.5 8.5l2.2.8" />
  </Glyph>
);

export const BasilicaGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <path d="M9 14l7-6l7 6v15H9Z" {...TONE} />
    <path d="M9 29V14l7-6l7 6v15M16 8V2.5M14 4.5h4M2.5 29h27" />
    <path d="M9 18H4v11M23 18h5v11" />
    <circle cx="16" cy="15" r="2.5" />
    <path d="M16 12.5v5M13.5 15h5" strokeWidth={1} />
    <path d="M13.5 29v-4.5a2.5 2.5 0 0 1 5 0V29Z" {...SOLID} />
    <path d="M6.5 22v3M25.5 22v3" />
  </Glyph>
);
