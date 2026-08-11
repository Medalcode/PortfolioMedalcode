# ADR 0001: Adopción de Astro 5 SSG & Arquitectura de Islas

- **Estado**: Aprobado
- **Fecha**: 10 de Agosto de 2026
- **Autor**: Staff Software Architect / CTO

## Contexto
El portafolio requiere entregar una velocidad de carga de nivel mundial (Core Web Vitals LCP < 1.2s), excelente indexación SEO y bajo costo de mantenimiento ($0/mes en hosting estático), permitiendo al mismo tiempo componentes altamente interactivos (búsqueda instantánea, terminal easter egg, canvas 3D).

## Decisión
Se adopta **Astro 5** como framework principal utilizando la estrategia **Static Site Generation (SSG)** con **Arquitectura de Islas (Preact v10)** para hidratación selectiva únicamente en componentes interactivos.

## Consecuencias
- **Positivas**:
  - Renderizado HTML 100% estático compilado en build-time (168 páginas generadas en < 4.5s).
  - 0 KB de Javascript innecesario enviado al cliente en páginas estáticas.
  - Compatibilidad nativa con Content Collections validadas con esquemas Zod en tiempo de compilación.
- **Negativas / Mitigaciones**:
  - Las características dinámicas en tiempo real requieren endpoints Serverless o consultas a APIs externas desde el cliente.
