import React from "react";
import { GlyphProps, TONE } from "@/components/Icons/Glyph";

const BOOK =
  "M12 21.5c-2.6-1.7-5.6-2.1-9.5-1.7v-6.3c3.9-.4 6.9 0 9.5 1.7c2.6-1.7 5.6-2.1 9.5-1.7v6.3c-3.9-.4-6.9 0-9.5 1.7Z";
const LOWER_LEAF = "M12 11.5C8.2 11.5 6 9.4 5.8 5.8C9.6 5.8 11.8 7.9 12 11.5Z";
const UPPER_LEAF = "M12 8.5C12 4.7 14.2 2.6 18.2 2.5C18.1 6.3 15.9 8.4 12 8.5Z";

const HadithMark: React.FC<GlyphProps> = ({ size = 16, className }) => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth={1.9}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d={LOWER_LEAF + UPPER_LEAF} {...TONE} />
    <path d={BOOK} />
    <path d={LOWER_LEAF} />
    <path d={UPPER_LEAF} />
    <path d="M12 21.5V8.5" />
  </svg>
);

export default HadithMark;
