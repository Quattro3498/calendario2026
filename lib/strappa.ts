/**
 * Poligono di ritaglio con i bordi irregolari, per far sembrare il foglio
 * strappato. Ogni chiamata dà una forma diversa.
 */
export function strappa(): string {
  const r = (a: number, b: number) => a + Math.random() * (b - a);
  const sporgenza = () => (Math.random() < 0.14 ? r(6, 13) : r(0, 6)).toFixed(1);
  const pts: string[] = [];

  for (let x = 0; ; x += 3.2) {
    const xx = Math.min(x, 100);
    pts.push(`${xx.toFixed(1)}% ${sporgenza()}px`);
    if (xx === 100) break;
  }
  for (let y = 7; y < 94; y += 8) pts.push(`calc(100% - ${sporgenza()}px) ${y}%`);
  for (let x = 100; ; x -= 3.2) {
    const xx = Math.max(x, 0);
    pts.push(`${xx.toFixed(1)}% calc(100% - ${sporgenza()}px)`);
    if (xx === 0) break;
  }
  for (let y = 93; y > 6; y -= 8) pts.push(`${sporgenza()}px ${y}%`);

  return `polygon(${pts.join(",")})`;
}
