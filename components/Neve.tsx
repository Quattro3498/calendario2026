"use client";

import { useEffect, useState, type CSSProperties } from "react";

/** Neve che cade (generata dopo il caricamento, per evitare differenze col server). */
export default function Neve() {
  const [fiocchi, setFiocchi] = useState<CSSProperties[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setFiocchi(
      Array.from({ length: 38 }, () => {
        const size = 3 + Math.random() * 6;
        return {
          left: `${Math.random() * 100}%`,
          width: size,
          height: size,
          opacity: 0.35 + Math.random() * 0.55,
          animationDuration: `${8 + Math.random() * 12}s, ${3 + Math.random() * 3}s`,
          animationDelay: `${-Math.random() * 20}s, ${-Math.random() * 5}s`,
        };
      })
    );
  }, []);

  return (
    <div className="snow" aria-hidden="true">
      {fiocchi.map((stile, i) => (
        <i key={i} style={stile} />
      ))}
    </div>
  );
}
