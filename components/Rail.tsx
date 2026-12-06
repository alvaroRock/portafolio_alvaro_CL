"use client";
import { useEffect, useRef, useState } from "react";

// Trazado de arriba hacia abajo, para que coincida con el scroll
const D = "M15 10C12 20 4 10 15 70C26 130 26 180 15 240C4 300 4 350 15 410C26 470 4 520 15 590";

type Dot = { x: number; y: number; f: number };

export default function Rail() {
  const fg = useRef<SVGPathElement>(null);
  const [dots, setDots] = useState<Dot[]>([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const p = fg.current!;
    const L = p.getTotalLength();
    p.style.strokeDasharray = `${L}`;
    p.style.strokeDashoffset = `${L}`;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-h]"));
    let raf = 0;

    // Posición de cada punto = momento del scroll en que su sección llega al 45% de la pantalla
    const measure = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setDots(
        sections.map((s) => {
          const top = s.getBoundingClientRect().top + scrollY;
          const f = max > 0 ? Math.min(1, Math.max(0.03, (top - innerHeight * 0.45) / max)) : 1;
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
      setProgress(r);
    };

    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    const onResize = () => { measure(); update(); };

    measure();
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onResize);
    const ro = new ResizeObserver(onResize); // por si cambia el alto de la página (fuentes, imágenes)
    ro.observe(document.body);

    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onResize);
      ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <svg className="rail" viewBox="0 0 30 600" preserveAspectRatio="none" aria-hidden="true">
      <path className="bg" d={D} />
      <path ref={fg} className="fg" d={D} />
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={5} className={progress >= d.f - 0.001 ? "on" : ""} />
      ))}
    </svg>
  );
}