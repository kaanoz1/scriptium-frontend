"use client";

import React, { useEffect, useRef, useState } from "react";
import { CALLIGRAPHY_PATH } from "./emblem";
import IconWindow from "../IconWindow";
import { prefersReducedMotion } from "@/util/media";
import { FADE_MS } from "../useScenePlayback";
import { buildTimeline, positionAt, Timeline } from "./timeline";

type Props = { isPlaying: boolean };

const Emblem = () => (
  <>
    <circle cx={50} cy={50} r={45.5} fill="none" stroke="currentColor" strokeWidth={1.6} />
    <path d={CALLIGRAPHY_PATH} fill="currentColor" fillRule="evenodd" />
  </>
);

const QuranEmblem: React.FC<Props> = ({ isPlaying }) => {
  const trackRef = useRef<SVGGElement>(null);
  const [timeline, setTimeline] = useState<Timeline | null>(null);

  useEffect(() => {
    let isMounted = true;
    void import("./fatiha").then(({ FATIHA_VERSES }) => {
      if (isMounted) setTimeline(buildTimeline(FATIHA_VERSES));
    });
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!isPlaying || !timeline || !track) return;
    if (prefersReducedMotion()) return;

    track.getAnimations().forEach((animation) => animation.cancel());

    let frame = 0;
    let start: number | null = null;

    const step = (now: number) => {
      start ??= now;
      const { x, y, isDone } = positionAt(timeline.stops, now - start);
      track.setAttribute("transform", `translate(${-x} ${-y})`);
      if (!isDone) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(frame);
      const fadeOut = track.animate({ opacity: [1, 0] }, FADE_MS);
      const reset = () => track.setAttribute("transform", "translate(0 0)");
      fadeOut.oncancel = reset;
      fadeOut.onfinish = () => {
        reset();
        track.animate({ opacity: [0, 1] }, FADE_MS);
      };
    };
  }, [isPlaying, timeline]);

  return (
    <IconWindow isPlaying={isPlaying} className="text-emerald-900 dark:text-emerald-100">
      <g ref={trackRef}>
        <Emblem />
        {timeline && (
          <>
            {timeline.cells.map((cell) => (
              <path
                key={`${cell.x},${cell.y}`}
                d={cell.path}
                transform={`translate(${cell.x} ${cell.y})`}
                fill="currentColor"
              />
            ))}
            <g transform={`translate(${timeline.finalEmblem.x} ${timeline.finalEmblem.y})`}>
              <Emblem />
            </g>
          </>
        )}
      </g>
    </IconWindow>
  );
};

export default QuranEmblem;
