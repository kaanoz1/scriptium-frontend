import React from "react";
import Glyph, { GlyphProps, SOLID, TONE } from "@/components/Icons/Glyph";

export const IslamGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <path d="M20.9 22.9a8.5 8.5 0 1 1 0-13.8a7 7 0 1 0 0 13.8Z" {...SOLID} />
  </Glyph>
);

export const ChristianityGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <path d="M14.25 4.5h3.500v6.750h6.250v3.500h-6.250v12.750h-3.500v-12.750h-6.250v-3.500h6.250Z" {...SOLID} />
  </Glyph>
);

export const JudaismGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <path d="M16 4.5l9.96 17.250H6.04ZM16 27.5L6.04 10.250h19.92Z" strokeWidth={2.2} />
  </Glyph>
);

export const HinduismGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <path d="M16 7c4.5 4.5 4.5 12 0 16.5c-4.5-4.5-4.5-12 0-16.5Z" {...TONE} />
    <path d="M16 7c4.5 4.5 4.5 12 0 16.5c-4.5-4.5-4.5-12 0-16.5Z" />
    <path d="M12.7 13.2c-1.9-1.7-3.9-2.5-5.9-2.7c-.3 6 3.2 11.4 9.2 13c6-1.6 9.5-7 9.2-13c-2 .2-4 1-5.9 2.7" />
    <path d="M6.9 14.8c-1.7 0-3.2.4-4.4 1.2c2.4 5.2 7.6 8.2 13.5 7.5c5.9.7 11.1-2.3 13.5-7.5c-1.2-.8-2.7-1.2-4.4-1.2" />
    <path d="M9.5 27.5c4.2 1.2 8.8 1.2 13 0" />
    <circle cx="16" cy="3.6" r="1.4" {...SOLID} />
  </Glyph>
);

export const BuddhismGlyph: React.FC<GlyphProps> = (props) => (
  <Glyph {...props}>
    <circle cx="16" cy="16" r="10.5" {...TONE} />
    <circle cx="16" cy="16" r="10.5" />
    <circle cx="16" cy="16" r="7.6" />
    <circle cx="16" cy="16" r="2.3" {...SOLID} />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
      <g key={angle} transform={`rotate(${angle} 16 16)`}>
        <path d="M16 12.5V8.4" />
        <circle cx="16" cy="3.3" r="1.3" {...SOLID} />
      </g>
    ))}
  </Glyph>
);
