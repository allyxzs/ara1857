<p align="center"><img src="assets/demo.gif" alt="ARA 1857 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1857 logo" width="120"></p>

# ARA 1857 — Planejador de Cicloturismo

**Etapas, altimetria, dias de descanso e peças sobressalentes para um tour carregado — planejado offline.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1857/actions/workflows/ci.yml/badge.svg)

## O que faz

Liste suas etapas com distância, altimetria e superfície; o planejador soma o tour, divide em dias de pedal e descanso no seu limite diário, estima energia e água e sinaliza etapas longas demais, íngremes demais ou majoritariamente de cascalho.

- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo offline determinística, gráfico SVG do próprio código
- Sem dependências externas. Só biblioteca padrão. (TypeScript)

## Interface

![ARA 1857](assets/print.png)

## Demo determinística (offline, dados fictícios fixos) — resultados principais

| | |
|---|---|
| Distância total (km) | 420.0 |
| Altimetria total (m) | 3980 |
| Dias de pedal | 5 |
| Dias de descanso | 1 |
| Dias no total | 6 |
| Média de km / dia de pedal | 84.0 |
| Energia estimada (kcal) | 15140 |
| Água estimada (L) | 26.4 |
| Câmaras sobressalentes | 3 |
| Km sem pavimento | 214.0 |

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

```bash
./bin/ara1857 demo
./bin/ara1857 plan exemplo/plano.json
./bin/ara1857 grafico assets/grafico.svg
./bin/ara1857 serve   # http://127.0.0.1:18570
make check           # verificação completa: testes + diff do gráfico + demo + exemplo
```

## API JSON local

- `GET /api/health` → `{"ok":true,"agente":"ara1857","porta":18570}`
- `GET /api/demo` → demo input + result
- `POST /api/plan` with the JSON shape of `exemplo/plano.json`

## Testes

```bash
make test
```

Tests cover the domain calculations, the three interface languages (same
i18n key set in EN/PT/ES, selector, saved preference) and that the three
READMEs exist and link to each other.

## Privacidade

Tudo roda na sua máquina: o servidor escuta só em `127.0.0.1:18570`, sem contas, sem chamadas à nuvem, sem CDN e sem telemetria. Seus dados nunca saem do computador.

## Limites honestos

Energia e água são estimativas grosseiras de planejamento, não orientação médica ou nutricional. Confira condições da estrada, clima e regras locais antes de pedalar e leve mais água que o mínimo em etapas remotas.

## Licença

MIT — veja [LICENSE](LICENSE).
