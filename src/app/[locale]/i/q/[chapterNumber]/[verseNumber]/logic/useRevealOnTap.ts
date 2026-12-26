import { useCallback, useEffect, useRef, useState } from "react";

const REVEAL_DURATION_MS = 3000;

export const useRevealOnTap = () => {
  const [revealedId, setRevealedId] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const reveal = useCallback((id: number) => {
    if (!window.matchMedia("(hover: none)").matches) return;
    clearTimeout(timer.current);
    setRevealedId(id);
    timer.current = setTimeout(() => setRevealedId(null), REVEAL_DURATION_MS);
  }, []);

  return { revealedId, reveal };
};
