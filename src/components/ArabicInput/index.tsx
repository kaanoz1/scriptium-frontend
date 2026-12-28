"use client";

import React, { useRef } from "react";
import ArabicKeyboard from "@/components/ArabicInput/ArabicKeyboard";
import KeyboardToggle from "@/components/ArabicInput/KeyboardToggle";
import { useArabicTyping } from "@/components/ArabicInput/useArabicTyping";

type Props = {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label?: string;
  maxLength?: number;
  children?: React.ReactNode;
};

const ArabicInput: React.FC<Props> = ({ value, onChange, placeholder, label = placeholder, maxLength = 100, children }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const typing = useArabicTyping(inputRef, value, onChange, maxLength);

  const closeOnEscape = (event: React.KeyboardEvent) => {
    if (event.key !== "Escape" || !typing.isOpen) return;
    event.preventDefault();
    typing.close();
  };

  return (
    <div onKeyDown={closeOnEscape} className="flex w-full flex-col gap-2">
      <div className="flex items-center gap-1 rounded-xl border border-border/60 bg-background p-1 focus-within:border-foreground/30">
        <input
          ref={inputRef}
          type="search"
          dir="auto"
          lang="ar"
          inputMode={typing.isOpen ? "none" : undefined}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          aria-label={label}
          maxLength={maxLength}
          className="min-w-0 flex-1 bg-transparent px-3 py-2 font-arabic text-lg outline-none placeholder:text-muted-foreground/70"
        />
        <KeyboardToggle isOpen={typing.isOpen} keyboardId={typing.keyboardId} onToggle={typing.toggle} />
        {children}
      </div>
      {typing.isOpen && <ArabicKeyboard {...typing.keyboardProps} />}
    </div>
  );
};

export default ArabicInput;
