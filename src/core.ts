// ARA 1857 Bicycle Touring Planner — domain core (Node type stripping, zero deps).

export interface Stage { name: string; km: number; climb_m: number; surface: string }
export interface Input { max_km_day: number; load_kg: number; rider_kg: number; items: Stage[] }
export interface Row { name: string; value: number; detail: string }
export interface Result {
  agent: string; summary: Record<string, number>; items: Row[]; warnings: string[];
}

export const DEMO_INPUT: Input = {"max_km_day": 85, "load_kg": 14, "rider_kg": 72, "items": [{"name": "Valley start", "km": 72, "climb_m": 640, "surface": "paved"}, {"name": "River gravel", "km": 64, "climb_m": 420, "surface": "gravel"}, {"name": "Pass day", "km": 58, "climb_m": 1380, "surface": "paved"}, {"name": "Lake shore", "km": 81, "climb_m": 310, "surface": "mixed"}, {"name": "Forest track", "km": 69, "climb_m": 780, "surface": "gravel"}, {"name": "Home stretch", "km": 76, "climb_m": 450, "surface": "paved"}]};

const r1 = (x: number): number => Math.round(x * 10) / 10;

export function plan(input: Input): Result {
  const items = input.items ?? [];
  const km = items.reduce((s, i) => s + i.km, 0);
  const climb = items.reduce((s, i) => s + i.climb_m, 0);
  const gravel = items.filter((i) => i.surface !== "paved").reduce((s, i) => s + i.km, 0);
  const riding = km > 0 ? Math.max(1, Math.ceil(km / input.max_km_day)) : 0;
  const rest = Math.floor(riding / 5);
  const summary: Record<string, number> = {
    total_km: r1(km),
    total_climb_m: Math.round(climb),
    riding_days: riding,
    rest_days: rest,
    total_days: riding + rest,
    avg_km_day: riding ? r1(km / riding) : 0,
    energy_kcal: Math.round(km * (input.rider_kg + input.load_kg) * 0.32 + climb * 0.9),
    water_l: r1(km * 0.045 + riding * 1.5),
    spare_tubes: 2 + (gravel > 50 ? 1 : 0),
    gravel_km: r1(gravel),
  };
  const warnings: string[] = [];
  if (items.some((i) => i.km > input.max_km_day)) warnings.push("long_stage");
  if (items.some((i) => i.climb_m > 1200)) warnings.push("big_climb");
  if (km > 0 && gravel / km > 0.4) warnings.push("gravel_share");
  return {
    agent: "ara1857", summary, warnings,
    items: items.map((i) => ({ name: i.name, value: r1(i.km),
      detail: `${Math.round(i.climb_m)} m · ${i.surface}` })),
  };
}
