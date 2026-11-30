/** Mostra un testo diviso in paragrafi (righe vuote = nuovo paragrafo). */
export default function Testo({ testo }: { testo: string | string[] }) {
  const paragrafi = Array.isArray(testo) ? testo : testo.split(/\n\s*\n/);
  return (
    <>
      {paragrafi.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </>
  );
}
