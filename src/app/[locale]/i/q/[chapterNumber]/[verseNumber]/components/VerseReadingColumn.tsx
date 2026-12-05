import React, { RefObject } from "react";
import { cn } from "@/lib/utils";

type Props = {
  isPinned: boolean;
  contentRef: RefObject<HTMLDivElement | null>;
  className?: string;
  children: React.ReactNode;
};

const PINNED_CLASS_NAME =
  "lg:sticky lg:top-[calc(var(--navbar-offset,5rem)+6rem)] lg:max-h-[calc(100vh_-_var(--navbar-offset,5rem)_-_8rem)] lg:overflow-y-auto lg:overscroll-contain lg:[scrollbar-width:none] lg:[&::-webkit-scrollbar]:hidden";

const VerseReadingColumn: React.FC<Props> = ({
  isPinned,
  contentRef,
  className,
  children,
}) => (
  <div className={className}>
    <div className={cn(isPinned && PINNED_CLASS_NAME)}>
      <div ref={contentRef}>{children}</div>
    </div>
  </div>
);

export default VerseReadingColumn;
