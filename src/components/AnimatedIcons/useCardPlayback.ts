import { RefObject, useEffect, useState } from "react";

const VISIBLE_RATIO = 0.8;
const TOUCH_START_DELAY_MS = 700;

export const useCardPlayback = (
  ref: RefObject<HTMLElement | null>,
  active: boolean,
): boolean => {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!active || !el) return;

    const link = el.closest("a");
    const target = link ?? el;

    const start = () => setIsPlaying(true);
    const stop = () => setIsPlaying(false);

    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      let timeoutId: ReturnType<typeof setTimeout> | undefined;
      const observer = new IntersectionObserver(
        ([entry]) => {
          clearTimeout(timeoutId);
          if (entry.intersectionRatio >= VISIBLE_RATIO) {
            timeoutId = setTimeout(start, TOUCH_START_DELAY_MS);
          } else if (!entry.isIntersecting) {
            stop();
          }
        },
        { threshold: [0, VISIBLE_RATIO] },
      );
      observer.observe(el);
      return () => {
        clearTimeout(timeoutId);
        observer.disconnect();
      };
    }

    const handleFocus = () => {
      if (target.matches(":focus-visible")) start();
    };

    target.addEventListener("pointerenter", start);
    target.addEventListener("pointerleave", stop);
    target.addEventListener("focus", handleFocus);
    target.addEventListener("blur", stop);

    return () => {
      target.removeEventListener("pointerenter", start);
      target.removeEventListener("pointerleave", stop);
      target.removeEventListener("focus", handleFocus);
      target.removeEventListener("blur", stop);
    };
  }, [ref, active]);

  return isPlaying;
};
