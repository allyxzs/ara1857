import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DEMO_INPUT, plan } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo summary matches expected totals", () => {
  const r = plan(DEMO_INPUT);
  assert.equal(r.summary.total_km, 420.0);
  assert.equal(r.summary.riding_days, 5);
  assert.equal(r.summary.total_days, 6);
  assert.deepEqual(r.warnings, ["big_climb", "gravel_share"]);
  assert.equal(r.items.length, 6);
});

test("chart is deterministic", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("ARA 1857"));
});

test("readmes exist and link to each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const text = readFileSync(new URL(`../${f}`, import.meta.url), "utf-8");
    assert.ok(text.includes("README.pt-BR.md") && text.includes("README.es.md"), f);
    assert.ok(text.includes("assets/demo.gif"), f);
  }
});
