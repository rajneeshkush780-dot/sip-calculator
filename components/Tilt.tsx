"use client";

import { useRef } from "react";

interface Props {
  as?: "div" | "article" | "li";
  className?: string;
  max?: number;       // largest tilt, in degrees
  children: React.ReactNode;
}

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Tilts its content in 3D toward the mouse. Styles are written straight to the
 * element, so moving the pointer never re-renders React. Touch and
 * reduced-motion users get the flat version.
 */
export default function Tilt({ as = "div", className = "", max = 8, children }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const Tag = as as "div";

  function move(e: React.PointerEvent) {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse" || reducedMotion()) return;
    const r = el.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    el.style.setProperty("--rx", `${((0.5 - py) * 2 * max).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((px - 0.5) * 2 * max).toFixed(2)}deg`);
    el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
  }

  function leave() {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  }

  return (
    <Tag ref={(el) => { ref.current = el; }} className={`tilt ${className}`} onPointerMove={move} onPointerLeave={leave}>
      {children}
      <span className="tilt-glare" aria-hidden />
    </Tag>
  );
}
