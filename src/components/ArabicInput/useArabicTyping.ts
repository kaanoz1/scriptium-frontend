import { RefObject, useEffect, useId, useLayoutEffect, useRef, useState } from "react";

const DEFAULT_MAX_LENGTH = 100;

export const useArabicTyping = (
  inputRef: RefObject<HTMLInputElement | null>,
  value: string,
  onChange: (value: string) => void,
  maxLength = DEFAULT_MAX_LENGTH,
) => {
  const keyboardId = useId();
  const caretRef = useRef<number | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.blur();
    inputRef.current?.focus({ preventScroll: true });
  }, [isOpen, inputRef]);

  useLayoutEffect(() => {
    if (caretRef.current === null) return;
    inputRef.current?.setSelectionRange(caretRef.current, caretRef.current);
    caretRef.current = null;
  }, [value, inputRef]);

  const replaceSelection = (text: string, deleteBefore = 0) => {
    const start = inputRef.current?.selectionStart ?? value.length;
    const end = inputRef.current?.selectionEnd ?? value.length;
    const from = start === end ? Math.max(0, start - deleteBefore) : start;
    const next = value.slice(0, from) + text + value.slice(end);
    if (next === value || next.length > maxLength) return;
    caretRef.current = from + text.length;
    onChange(next);
  };

  return {
    isOpen,
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
    toggle: () => setIsOpen((open) => !open),
    keyboardId,
    keyboardProps: {
      id: keyboardId,
      isEmpty: value.length === 0,
      onInsert: (text: string) => replaceSelection(text),
      onDelete: () => replaceSelection("", 1),
      onClear: () => onChange(""),
      onClose: () => setIsOpen(false),
    },
  };
};
