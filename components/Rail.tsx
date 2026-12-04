"use client";
import { useEffect, useRef, useState } from "react";
const D = "M15 590C4 520 26 470 15 410S4 300 15 240 26 130 15 70 12 20 15 10";
export default function Rail() {
  const fg = useRef<SVGPathElement>(null);
  const [dots, setDots] = useState<{ x: number; y: number; on: boolean }[]>([]);
  useEffect(() => {
    const p = fg.current!, L = p.getTotalLength();
    p.style.strokeDasharray = `${L}`;
    const hs = Array.from(document.querySelectorAll<HTMLElement>("[data-h]"));
    const pts = hs.map((_, i) => p.getPointAtLength(L * (1 - (i + 1) / (hs.length + 0.2))));
    const upd = () => {
      const m = document.documentElement.scrollHeight - innerHeight;
      p.style.strokeDashoffset = `${L * (1 - (m > 0 ? Math.min(1, scrollY / m) : 0))}`;
      setDots(pts.map((q, i) => ({ x: q.x, y: q.y, on: hs[i].getBoundingClientRect().top < innerHeight * 0.55 })));
    };
    upd();
    addEventListener("scroll", upd, { passive: true });
    return () => removeEventListener("scroll", upd);
  }, []);
  return (
    <svg className="rail" viewBox="0 0 30 600" preserveAspectRatio="none" aria-hidden="true">
      <path className="bg" d={D} />
      <path ref={fg} className="fg" d={D} />
      {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={5} className={d.on ? "on" : ""} />)}
    </svg>
  );
}
