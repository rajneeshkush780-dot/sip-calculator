"use client";

import { useRef, useState } from "react";
import { compute, fmt, short } from "@/lib/sip";

const MONTHLY = 10000;
const RATE = 12;
const MAX_H = 210; // px height of the tallest bar

const BARS = [5, 10, 15, 20, 25, 30].map((years) => {
  const { invested, value } = compute({ mode: "sip", amount: MONTHLY, rate: RATE, years, stepUp: 0 }).at(-1)!;
  return { years, invested, value };
});
const TOP = BARS[BARS.length - 1].value;

/** A 3D bar chart of SIP growth. Move the mouse (or drag) to turn it; pick a bar to see its numbers. */
export default function GrowthScene() {
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(BARS.length - 1);
  const bar = BARS[active];

  function turn(e: React.PointerEvent<HTMLDivElement>) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    stage.current?.style.setProperty("--turn", `${(px * 70).toFixed(1)}deg`);
    stage.current?.style.setProperty("--pitch", `${(-20 + py * 20).toFixed(1)}deg`);
  }
  function rest() {
    stage.current?.style.removeProperty("--turn");
    stage.current?.style.removeProperty("--pitch");
  }

  return (
    <div className="scene-wrap">
      <div className="scene" onPointerMove={turn} onPointerLeave={rest} onPointerCancel={rest}>
        <div className="stage" ref={stage} role="group" aria-label={`Growth of ${fmt(MONTHLY)} a month at ${RATE}% a year`}>
          <div className="floor" aria-hidden />
          {BARS.map((b, i) => (
            <button
              key={b.years} type="button" className={`bar3d ${i === active ? "on" : ""}`}
              aria-pressed={i === active}
              aria-label={`${b.years} years: ${fmt(b.value)}`}
              onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}
              style={{
                "--h": `${((b.value / TOP) * MAX_H).toFixed(1)}px`,
                "--inv": `${((b.invested / b.value) * 100).toFixed(1)}%`,
                "--i": i,
              } as React.CSSProperties}
            >
              <span className="cuboid" aria-hidden>
                <span className="face front" /><span className="face back" />
                <span className="face left" /><span className="face right" />
                <span className="face top" />
              </span>
              <span className="bar-label" aria-hidden>{b.years}Y</span>
            </button>
          ))}
        </div>
      </div>
      <p className="scene-read">
        <b>{short(bar.value)}</b> after {bar.years} years
        <small>
          {fmt(MONTHLY)} a month at {RATE}% a year · <i className="sw invested" />{short(bar.invested)} invested{" "}
          · <i className="sw value" />{short(bar.value - bar.invested)} returns
        </small>
      </p>
    </div>
  );
}
