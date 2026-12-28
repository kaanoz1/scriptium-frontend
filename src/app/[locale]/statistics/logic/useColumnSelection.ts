import React, { useEffect, useRef, useState } from "react";

const STEPS: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1 };

export const useColumnSelection = (values: number[]) => {
  const [selected, setSelected] = useState<number | null>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const readoutRef = useRef<HTMLDivElement>(null);
  const peak = values.reduce((best, value, i) => (value > values[best] ? i : best), 0);
  const active = selected ?? peak;

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (selected === null || !scroller || !readoutRef.current) return;
    const visible = scroller.getBoundingClientRect();
    const readout = readoutRef.current.getBoundingClientRect();
    if (readout.right > visible.right) scroller.scrollLeft += readout.right - visible.right;
    else if (readout.left < visible.left) scroller.scrollLeft -= visible.left - readout.left;
  }, [selected]);

  const select = (index: number) =>
    setSelected(Math.min(Math.max(index, 0), values.length - 1));

  return {
    active,
    peak,
    scrollerRef,
    readoutRef,
    selectAt: (event: React.PointerEvent<HTMLDivElement>) => {
      const { left, width } = event.currentTarget.getBoundingClientRect();
      select(Math.floor(((event.clientX - left) / width) * values.length));
    },
    selectByKey: (event: React.KeyboardEvent) => {
      const step = STEPS[event.key];
      if (!step) return;
      event.preventDefault();
      select(active + step);
    },
  };
};
