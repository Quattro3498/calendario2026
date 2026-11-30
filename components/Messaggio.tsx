"use client";

import { useEffect, useRef, useState } from "react";
import { CALENDARIO as C } from "@/lib/contenuti";
import { dataLunga, isoDelGiorno } from "@/lib/date";
import { strappa } from "@/lib/strappa";
import Testo from "./Testo";

interface Props {
  /** indice del giorno da mostrare (0 = 1 dicembre) */
  giorno: number;
  onChiudi: () => void;
}

/** Il foglio strappato con il messaggio del giorno. */
export default function Messaggio({ giorno, onChiudi }: Props) {
  const msg = C.giorni[giorno] ?? { titolo: "", testo: "Nessun messaggio per questo giorno." };
  const [bordo] = useState(strappa); // forma diversa a ogni apertura
  const foglio = useRef<HTMLDivElement>(null);
  const chiudi = useRef<HTMLButtonElement>(null);
  const [puoScorrere, setPuoScorrere] = useState(false);

  useEffect(() => {
    chiudi.current?.focus({ preventScroll: true });
    const f = foglio.current;
    if (f) setPuoScorrere(f.scrollHeight > f.clientHeight + 4);
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChiudi();
    };
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [onChiudi]);

  return (
    <div
      className="overlay show"
      onClick={(e) => {
        if (e.target === e.currentTarget) onChiudi();
      }}
    >
      <div className="map msg-map" role="dialog" aria-modal="true" aria-labelledby="messaggio-titolo">
        <div
          className="map-paper"
          ref={foglio}
          style={{ clipPath: bordo }}
          onScroll={(e) => {
            const f = e.currentTarget;
            if (f.scrollTop + f.clientHeight >= f.scrollHeight - 8) setPuoScorrere(false);
          }}
        >
          <div className="map-text">
            <p className="scroll-day">{dataLunga(isoDelGiorno(C.inizio, giorno))}</p>
            <h2 id="messaggio-titolo">{msg.titolo}</h2>
            <div className="scroll-text">
              <Testo testo={msg.testo} />
            </div>
          </div>
        </div>
      </div>

      {puoScorrere && <p className="scroll-hint">Scorri per leggere tutto ↓</p>}
      <button ref={chiudi} className="close" type="button" onClick={onChiudi}>
        Chiudi
      </button>
    </div>
  );
}
