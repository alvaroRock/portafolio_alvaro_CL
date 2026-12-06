"use client";
import { useEffect, useRef, useState } from "react";

const D = "M15 10C12 20 4 10 15 70C26 130 26 180 15 240C4 300 4 350 15 410C26 470 4 520 15 590";

type Dot = { x: number; y: number; f: number };

export default function Rail() {
  const fg = useRef<SVGPathElement>(null);
  const climber = useRef<HTMLDivElement>(null);
  const [dots, setDots] = useState<Dot[]>([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const p = fg.current!;
    const c = climber.current!;
    const L = p.getTotalLength();
    p.style.strokeDasharray = `${L}`;
    p.style.strokeDashoffset = `${L}`;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-h]"));
    let raf = 0;
    let stop: ReturnType<typeof setTimeout>;

    const measure = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const n = sections.length;
      setDots(
        sections.map((s, i) => {
          const top = s.getBoundingClientRect().top + scrollY;
          let f = max > 0 ? (top - innerHeight * 0.45) / max : 1;
          f = Math.min(Math.max(0.03, f), 1 - (n - 1 - i) * 0.05);
          const pt = p.getPointAtLength(L * f);
          return { x: pt.x, y: pt.y, f };
        })
      );
    };

    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const r = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      p.style.strokeDashoffset = `${L * (1 - r)}`;
      // el escalador cuelga del final de la cuerda
      const pt = p.getPointAtLength(L * r);
      c.style.left = `${(pt.x / 30) * 100}%`;
      c.style.top = `${(pt.y / 600) * 100}%`;
      setProgress(r);
    };

    const onScroll = () => {
      c.classList.add("moving");
      clearTimeout(stop);
      stop = setTimeout(() => c.classList.remove("moving"), 160);
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onResize = () => { measure(); update(); };

    measure();
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onResize);
    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);

    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onResize);
      ro.disconnect();
      clearTimeout(stop);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="rail" aria-hidden="true">
      <svg viewBox="0 0 30 600" preserveAspectRatio="none">
        <path className="bg" d={D} />
        <path ref={fg} className="fg" d={D} />
      </svg>
      {dots.map((d, i) => (
        <i
          key={i}
          className={progress >= d.f - 0.001 ? "on" : ""}
          style={{ left: `${(d.x / 30) * 100}%`, top: `${(d.y / 600) * 100}%` }}
        />
      ))}
      <div className="climber" ref={climber}>
        <svg viewBox="0 0 44 52" width="36" height="43">
          <g className="sway">
            {/* piernas: apoyadas en la pared (a la derecha) */}
            <g className="leg l1"><path d="M22 28L31 29L37 38" /><path d="M35 38.5h5" /></g>
            <g className="leg l2"><path d="M22 28L30 33L36 44" /><path d="M34 44.5h5" /></g>
            {/* torso, brazo y cabeza, inclinado hacia atrás */}
            <path className="body" d="M22 28L15 17" />
            <path className="arm" d="M15 18L20 26L22 33" />
            <circle className="head" cx="12" cy="12" r="4.5" />
            <path className="helmet" d="M7.5 11.5a4.5 4.5 0 0 1 9 0z" />
            {/* arnés */}
            <rect className="harness" x="19.5" y="26" width="5" height="4" rx="1" />
          </g>
        </svg>
      </div>
    </div>
  );
}