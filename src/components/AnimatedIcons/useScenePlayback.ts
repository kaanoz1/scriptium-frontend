import { useEffect, useRef, useState } from "react";
import { canHover, prefersReducedMotion } from "@/util/media";

export const FADE_MS = 140;
const REPLAY_PAUSE_MS = 500;

export const useScenePlayback = (isPlaying: boolean, durationMs: number) => {
  const sceneRef = useRef<SVGGElement>(null);
  const [time, setTime] = useState<number | null>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!isPlaying || !scene) return;
    if (prefersReducedMotion()) return;

    scene.getAnimations().forEach((animation) => animation.cancel());

    const isLooping = canHover();
    let frame = 0;
    let start: number | null = null;

    const showPoster = () => {
      setTime(null);
      scene.animate({ opacity: [0, 1] }, FADE_MS);
    };

    const step = (now: number) => {
      start ??= now;
      if (now - start >= durationMs + REPLAY_PAUSE_MS) start = now;
      const elapsed = Math.min(now - start, durationMs);
      if (elapsed === durationMs && !isLooping) {
        showPoster();
        return;
      }
      setTime(elapsed);
      frame = requestAnimationFrame(step);
    };

    const posterFade = scene.animate({ opacity: [1, 0] }, FADE_MS);
    posterFade.onfinish = () => {
      setTime(0);
      frame = requestAnimationFrame(step);
    };

    return () => {
      cancelAnimationFrame(frame);
      posterFade.cancel();
      const fadeOut = scene.animate({ opacity: [1, 0] }, FADE_MS);
      fadeOut.oncancel = () => setTime(null);
      fadeOut.onfinish = showPoster;
    };
  }, [isPlaying, durationMs]);

  return { sceneRef, time };
};
