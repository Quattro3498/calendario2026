"use client";

import { useEffect, useRef, useState } from "react";
import { CALENDARIO as C } from "@/lib/contenuti";

interface Props {
  /** indice dell'ultimo giorno già passato (0 = 1 dicembre) */
  ultimo: number;
  onApri: (giorno: number) => void;
}

/** Menu in alto a destra con i messaggi dei giorni precedenti. */
export default function Menu({ ultimo, onApri }: Props) {
  const [aperto, setAperto] = useState(false);
  const bottone = useRef<HTMLButtonElement>(null);
  const pannello = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!aperto) return;
    const fuori = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!pannello.current?.contains(t) && !bottone.current?.contains(t)) setAperto(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAperto(false);
    };
    document.addEventListener("click", fuori);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("click", fuori);
      document.removeEventListener("keydown", esc);
    };
  }, [aperto]);

  if (ultimo < 0) return null;

  const giorni = Array.from({ length: ultimo + 1 }, (_, i) => ultimo - i);

  return (
    <>
      <button
        ref={bottone}
        className={`menu-btn${aperto ? " active" : ""}`}
        type="button"
        aria-label="Messaggi precedenti"
        aria-expanded={aperto}
        aria-controls="menu-panel"
        onClick={() => setAperto((a) => !a)}
      >
        <span />
        <span />
        <span />
      </button>

      {aperto && (
        <nav ref={pannello} className="menu-panel" id="menu-panel" aria-label="Messaggi precedenti">
          <p className="menu-title">I tuoi messaggi</p>
          <ul>
            {giorni.map((n) => (
              <li key={n}>
                <button
                  type="button"
                  onClick={() => {
                    setAperto(false);
                    onApri(n);
                  }}
                >
                  <span className="menu-num">{n + 1}</span>
                  <span className="menu-txt">
                    {C.giorni[n]?.titolo || `Messaggio del ${n + 1} dicembre`}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}
