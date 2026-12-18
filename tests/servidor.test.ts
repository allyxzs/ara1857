import { test } from "node:test";
import assert from "node:assert/strict";
import { createAppServer, healthJson } from "../src/servidor.ts";
import { DEMO_INPUT } from "../src/core.ts";

test("health payload", () => {
  assert.equal(healthJson(), '{"ok":true,"agente":"ara1857","porta":18570}');
});

test("demo and plan endpoints over HTTP", async () => {
  const server = createAppServer();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  const port = typeof addr === "object" && addr ? addr.port : 0;
  try {
    const demo = await (await fetch(`http://127.0.0.1:${port}/api/demo`)).json() as any;
    assert.equal(demo.result.agent, "ara1857");
    const planned = await (await fetch(`http://127.0.0.1:${port}/api/plan`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(DEMO_INPUT),
    })).json() as any;
    assert.equal(planned.summary.total_km, demo.result.summary.total_km);
    const page = await (await fetch(`http://127.0.0.1:${port}/`)).text();
    assert.ok(page.includes("ARA 1857"));
  } finally {
    server.close();
  }
});
