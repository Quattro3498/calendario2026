"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CALENDARIO as C } from "@/lib/contenuti";
import { dataLunga, giorniTra, oggiRoma } from "@/lib/date";
import { strappa } from "@/lib/strappa";
import Menu from "./Menu";
import Messaggio from "./Messaggio";
import Testo from "./Testo";

/* ---------- Prima del 1 dicembre: regolamento da aprire ---------- */
function Regolamento({ giorniMancanti }: { giorniMancanti: number }) {
  const [aperto, setAperto] = useState(false);
  const [bordo] = useState(strappa);
  const apri = () => setAperto(true);

  return (
    <section className="view" id="view-rules">
      <p className="eyebrow">Calendario dell&apos;Avvento 2026</p>
      <h1>Regolamento</h1>
      <p className="countdown">
        {giorniMancanti === 1
          ? "Domani si apre la prima scatola!"
          : `Mancano ${giorniMancanti} giorni alla prima scatola.`}
      </p>

      <div
        className={`map${aperto ? "" : " closed"}`}
        role={aperto ? undefined : "button"}
        tabIndex={aperto ? undefined : 0}
        aria-expanded={aperto}
        aria-label={aperto ? undefined : "Apri il regolamento"}
        onClick={apri}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            apri();
          }
        }}
      >
        <div className="map-paper" style={{ clipPath: bordo }}>
          <div className="map-text">
            <Testo testo={C.regolamento} />
            {C.firmaRegolamento && <p className="firma">{C.firmaRegolamento}</p>}
          </div>
        </div>
        <div className="ribbon" aria-hidden="true">
          <span className="band" />
          <span className="tail tl" />
          <span className="tail tr" />
          <span className="loop l" />
          <span className="loop r" />
          <span className="knot" />
        </div>
      </div>

      {!aperto && <p className="hint">Tocca il foglio per aprirlo</p>}
    </section>
  );
}

/* ---------- Dal 1 al 24 dicembre: la scatola del giorno ---------- */
function Scatola({
  giorno,
  data,
  aperta,
  onApri,
}: {
  giorno: number;
  data: string;
  aperta: boolean;
  onApri: () => void;
}) {
  return (
    <section className="view" id="view-day">
      <p className="eyebrow">{dataLunga(data)}</p>
      <h1>La scatola di oggi</h1>

      <button
        className={`gift${aperta ? " open" : ""}`}
        type="button"
        aria-label="Apri la scatola di oggi"
        onClick={onApri}
      >
        <span className="gift-lid">
          <span className="bow" />
        </span>
        <span className="gift-body">
          <span className="tag">{giorno + 1}</span>
        </span>
      </button>

      <p className="hint">Tocca la scatola per aprirla</p>
    </section>
  );
}

/* ---------- Dal 25 dicembre: fine ---------- */
function Fine() {
  return (
    <section className="view" id="view-end">
      <p className="eyebrow">25 dicembre 2026</p>
      <h1>È finito!</h1>
      <p className="big">Buon Natale 🎄</p>
      {C.testoFinale && <p className="hint">{C.testoFinale}</p>}
    </section>
  );
}

/* ---------- Pagina intera ---------- */
export default function Calendario() {
  // La data si legge solo nel browser: il server non sa che giorno è per chi apre il sito.
  const [oggi, setOggi] = useState<string | null>(null);
  const [scatolaAperta, setScatolaAperta] = useState(false);
  const [messaggio, setMessaggio] = useState<number | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const aggiorna = () => setOggi(oggiRoma());
    aggiorna();
    // se la pagina resta aperta in background e cambia il giorno, si aggiorna al ritorno
    const alRitorno = () => {
      if (!document.hidden) aggiorna();
    };
    document.addEventListener("visibilitychange", alRitorno);
    return () => {
      document.removeEventListener("visibilitychange", alRitorno);
      window.clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    setScatolaAperta(false);
    setMessaggio(null);
  }, [oggi]);

  const chiudiMessaggio = useCallback(() => {
    setMessaggio(null);
    setScatolaAperta(false);
  }, []);

  if (oggi === null) return <main id="app" />;

  const prima = oggi < C.inizio;
  const durante = !prima && oggi <= C.fine;
  const n = giorniTra(C.inizio, oggi); // 0 = 1 dicembre (vale per 'durante'; prima è negativo)

  const ultimoPassato = prima ? -1 : durante ? n - 1 : giorniTra(C.inizio, C.fine);

  const apriScatola = () => {
    if (scatolaAperta) return;
    setScatolaAperta(true);
    timer.current = window.setTimeout(() => setMessaggio(n), 650); // il tempo del coperchio
  };

  return (
    <main id="app">
      <Menu ultimo={ultimoPassato} onApri={setMessaggio} />

      {prima && <Regolamento giorniMancanti={-n} />}
      {durante && <Scatola giorno={n} data={oggi} aperta={scatolaAperta} onApri={apriScatola} />}
      {!prima && !durante && <Fine />}

      {messaggio !== null && (
        <Messaggio key={messaggio} giorno={messaggio} onChiudi={chiudiMessaggio} />
      )}
    </main>
  );
}
