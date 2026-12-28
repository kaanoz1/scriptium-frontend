import React from "react";
import { cn } from "@/lib/utils";

const ArabicText: React.FC<{ className?: string; children: React.ReactNode }> = ({
  className,
  children,
}) => (
  <span dir="rtl" className={cn("font-arabic", className)}>
    {children}
  </span>
);

export default ArabicText;
