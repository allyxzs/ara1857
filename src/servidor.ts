import { createServer, type Server } from "node:http";
import { DEMO_INPUT, plan, type Input } from "./core.ts";
import { PAGINA } from "./pagina.ts";

export const PORTA = 18570;

export function healthJson(): string {
  return JSON.stringify({ ok: true, agente: "ara1857", porta: PORTA });
}

export function createAppServer(): Server {
  return createServer((req, res) => {
    const url = req.url ?? "/";
    if (req.method === "GET" && url === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(PAGINA);
    } else if (req.method === "GET" && url === "/api/health") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(healthJson());
    } else if (req.method === "GET" && url === "/api/demo") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ input: DEMO_INPUT, result: plan(DEMO_INPUT) }));
    } else if (req.method === "POST" && url === "/api/plan") {
      let body = "";
      req.on("data", (chunk) => (body += chunk));
      req.on("end", () => {
        try {
          const input = JSON.parse(body) as Input;
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify(plan(input)));
        } catch {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "invalid JSON" }));
        }
      });
    } else {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "not found" }));
    }
  });
}

export function serve(): void {
  createAppServer().listen(PORTA, "127.0.0.1", () =>
    console.log(`ARA 1857 Bicycle Touring Planner at http://127.0.0.1:${PORTA}`));
}
