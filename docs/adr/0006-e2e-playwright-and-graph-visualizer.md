# ADR 0006: Automatización de Pruebas E2E (Playwright) y Visualización de Grafo Interactivo

- **Estado**: Aprobado
- **Fecha**: 10 de Agosto de 2026
- **Autor**: Staff Software Architect / CTO

## Contexto
Se requiere garantizar cero regresiones visuales o de UX ante futuras actualizaciones del framework Astro o Tailwind, y proveer una representación gráfica viva de la topología de conocimientos del desarrollador.

## Decisión
Se implementa:
1. **Infraestructura de Pruebas E2E con Playwright** (`playwright.config.ts` + `src/test/e2e/portfolio.spec.ts`): Cobertura automatizada en Chromium, Firefox, WebKit y dispositivos móviles.
2. **Visualizador de Grafo 2D en Canvas** (`SkillGraph.astro` + `/api/v1/graph.json`): Renderizado nativo HTML5 Canvas a 60fps de nodos y conexiones técnicas sin sobrecargar el bundle JS.

## Consecuencias
- **Positivas**:
  - Verificación End-to-End continua de la experiencia de usuario y endpoints API.
  - Presentación innovadora del perfil profesional y arquitectura mediante el Knowledge Graph.
- **Negativas / Mitigaciones**:
  - La suite E2E requiere ejecución en entornos de CI con soporte para navegadores headless.
