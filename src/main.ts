import { readFileSync, writeFileSync } from "node:fs";
import { DEMO_INPUT, plan, type Input } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

const args: string[] = [];
for (let i = 2; i < process.argv.length; i++) {
  if (process.argv[i] === "--lang") { i++; continue; }
  args.push(process.argv[i]);
}

switch (args[0]) {
  case "--version":
  case "version":
    console.log("ara1857 1.0.0");
    break;
  case "demo":
    console.log(JSON.stringify(plan(DEMO_INPUT)));
    break;
  case "plan": {
    if (!args[1]) { console.error("usage: plan <file.json>"); process.exit(2); }
    const input = JSON.parse(readFileSync(args[1], "utf-8")) as Input;
    console.log(JSON.stringify(plan(input)));
    break;
  }
  case "grafico":
    if (args[1]) writeFileSync(args[1], graficoSvg());
    else process.stdout.write(graficoSvg());
    break;
  case "serve":
    serve();
    break;
  default:
    console.error("ARA 1857 Bicycle Touring Planner\nusage: ara1857 demo | plan <file.json> | grafico [path] | serve | --version");
    process.exit(2);
}
