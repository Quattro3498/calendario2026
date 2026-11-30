const GIORNO_MS = 86_400_000;

/**
 * Data di oggi nel fuso orario italiano, formato AAAA-MM-GG.
 * Per provare il sito basta aggiungere ?data=2026-12-05 all'indirizzo.
 */
export function oggiRoma(): string {
  const prova = new URLSearchParams(window.location.search).get("data");
  if (prova && /^\d{4}-\d{2}-\d{2}$/.test(prova)) return prova;
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Rome",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function parseIso(iso: string): number {
  const [anno, mese, giorno] = iso.split("-").map(Number);
  return Date.UTC(anno, mese - 1, giorno);
}

/** Giorni di differenza tra due date AAAA-MM-GG (b - a). */
export function giorniTra(a: string, b: string): number {
  return Math.round((parseIso(b) - parseIso(a)) / GIORNO_MS);
}

/** Data AAAA-MM-GG del giorno n-esimo (0 = inizio). */
export function isoDelGiorno(inizio: string, n: number): string {
  return new Date(parseIso(inizio) + n * GIORNO_MS).toISOString().slice(0, 10);
}

/** Es. "Sabato 5 dicembre" */
export function dataLunga(iso: string): string {
  const s = new Date(parseIso(iso)).toLocaleDateString("it-IT", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  });
  return s.charAt(0).toUpperCase() + s.slice(1);
}
