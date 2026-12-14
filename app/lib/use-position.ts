"use client";
import {useEffect, useRef, useState} from "react";

// Resume at the visible position when the pupil reverses direction mid-transition.
export function usePosition(target: number, reduce: boolean, pace = 850) {
  const current = useRef(target);
  const [value, setValue] = useState(target);
  useEffect(() => {
    const from = current.current;
    if (from === target) return;
    const duration = reduce || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : pace;
    let frame = 0, start: number | undefined;
    const draw = (now: number) => {
      start ??= now;
      const t = duration ? Math.min(1, (now - start) / duration) : 1;
      current.current = t === 1 ? target : from + (target - from) * t * t * (3 - 2 * t);
      setValue(current.current);
      if (t < 1) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [target, reduce, pace]);
  return value;
}
