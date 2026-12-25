"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

const DURATION_SECONDS = 1.8;

/**
 * Counts from 0 to the first number in `value` when it scrolls into view,
 * keeping any text around it ("10,900+" ends as "10,900+").
 * The final value is what the server renders, what sizes the box, and what
 * screen readers get, so nothing shifts or is announced mid-count.
 */
export function CountUp({ value, delay = 0 }: { value: string; delay?: number }) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(rootRef, { once: true, amount: 0.6 });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const node = numberRef.current;
    const match = value.match(/\d[\d,]*/);
    if (!node || !match) return;

    if (reducedMotion) {
      node.textContent = value;
      return;
    }

    const target = Number(match[0].replaceAll(",", ""));
    const prefix = value.slice(0, match.index);
    const suffix = value.slice((match.index ?? 0) + match[0].length);
    const render = (current: number) => {
      node.textContent = `${prefix}${Math.round(current).toLocaleString("en-US")}${suffix}`;
    };

    if (!inView) {
      render(0);
      return;
    }

    const controls = animate(0, target, {
      duration: DURATION_SECONDS,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: render,
      onComplete: () => {
        node.textContent = value;
      },
    });
    return () => controls.stop();
  }, [delay, inView, reducedMotion, value]);

  return (
    <span ref={rootRef} className="relative inline-block">
      <span className="opacity-0">{value}</span>
      <span ref={numberRef} aria-hidden="true" className="absolute inset-0 whitespace-nowrap">
        {value}
      </span>
    </span>
  );
}
