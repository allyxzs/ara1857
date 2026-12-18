<p align="center"><img src="assets/demo.gif" alt="ARA 1857 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1857 logo" width="120"></p>

# ARA 1857 — Planificador de Cicloturismo

**Etapas, desnivel, días de descanso y repuestos para una ruta cargada — planificada sin conexión.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1857/actions/workflows/ci.yml/badge.svg)

## Qué hace

Lista tus etapas con distancia, desnivel y superficie; el planificador suma la ruta, la divide en días de pedaleo y descanso según tu límite diario, estima energía y agua y marca etapas demasiado largas, empinadas o mayormente de grava.

- Interfaz trilingüe EN (predeterminado) / PT / ES con preferencia guardada
- CLI + API JSON local, demo sin conexión determinista, gráfico SVG del propio código
- Sin dependencias externas. Solo biblioteca estándar. (TypeScript)

## Interfaz

![ARA 1857](assets/print.png)

## Demo determinista (sin conexión, datos ficticios fijos) — resultados clave

| | |
|---|---|
| Distancia total (km) | 420.0 |
| Desnivel total (m) | 3980 |
| Días de pedaleo | 5 |
| Días de descanso | 1 |
| Días en total | 6 |
| Media de km / día de pedaleo | 84.0 |
| Energía estimada (kcal) | 15140 |
| Agua estimada (L) | 26.4 |
| Cámaras de repuesto | 3 |
| Km sin pavimento | 214.0 |

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

```bash
./bin/ara1857 demo
./bin/ara1857 plan exemplo/plano.json
./bin/ara1857 grafico assets/grafico.svg
./bin/ara1857 serve   # http://127.0.0.1:18570
make check           # verificación completa: pruebas + diff del gráfico + demo + ejemplo
```

## API JSON local

- `GET /api/health` → `{"ok":true,"agente":"ara1857","porta":18570}`
- `GET /api/demo` → demo input + result
- `POST /api/plan` with the JSON shape of `exemplo/plano.json`

## Pruebas

```bash
make test
```

Tests cover the domain calculations, the three interface languages (same
i18n key set in EN/PT/ES, selector, saved preference) and that the three
READMEs exist and link to each other.

## Privacidad

Todo corre en tu máquina: el servidor escucha solo en `127.0.0.1:18570`, sin cuentas, sin llamadas a la nube, sin CDN y sin telemetría. Tus datos nunca salen de la computadora.

## Límites honestos

La energía y el agua son estimaciones aproximadas de planificación, no consejo médico ni nutricional. Revisa el estado de las rutas, el clima y las normas locales antes de pedalear y lleva más agua que el mínimo en etapas remotas.

## Licencia

MIT — ver [LICENSE](LICENSE).
