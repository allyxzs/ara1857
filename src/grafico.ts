import { DEMO_INPUT, plan } from "./core.ts";

// Deterministic chart SVG generated from the demo result.
export function graficoSvg(): string {
  const r = plan(DEMO_INPUT);
  const max = Math.max(1, ...r.items.map((i) => Math.abs(i.value)));
  const height = 90 + r.items.length * 46;
  let bars = "";
  r.items.forEach((row, i) => {
    const y = 70 + i * 46;
    const w = Math.max(8, (Math.abs(row.value) / max) * 480);
    bars += `<text x="24" y="${y + 20}" fill="#e8ecf3" font-size="15">${row.name}</text>`;
    bars += `<rect x="300" y="${y}" width="${w.toFixed(1)}" height="26" rx="13" fill="#a3e635"/>`;
    bars += `<text x="${(308 + w).toFixed(1)}" y="${y + 19}" fill="#c6cdd9" font-size="14">${row.detail}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="${height}" viewBox="0 0 880 ${height}">` +
    `<rect width="880" height="${height}" fill="#0b0e14"/>` +
    `<text x="24" y="40" fill="#a3e635" font-size="24" font-weight="bold">ARA 1857 — Bicycle Touring Planner</text>${bars}</svg>\n`;
}
