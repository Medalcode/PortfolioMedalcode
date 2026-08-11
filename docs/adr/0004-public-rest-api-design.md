# ADR 0004: Diseño y Exposición de REST APIs JSON Públicas

- **Estado**: Aprobado
- **Fecha**: 10 de Agosto de 2026
- **Autor**: Staff Software Architect / CTO

## Contexto
El portafolio evoluciona de un sitio estático a una plataforma de datos (*Developer Knowledge Hub*). Se requiere exponer datos estructurados sobre proyectos, experiencia, habilidades y perfil para consumo de terceros, reclutadores o aplicaciones integradas de forma ligera y estandarizada.

## Decisión
Se implementan endpoints API JSON estáticos bajo las rutas `/api/v1/profile.json`, `/api/v1/projects.json`, `/api/v1/skills.json` y `/api/v1/experience.json`, documentados formalmente bajo la especificación **OpenAPI 3.0** (`docs/openapi.yaml`).

## Consecuencias
- **Positivas**:
  - Exposición de datos de forma estática en build-time con 0 costo de cómputo en servidor.
  - Cabeceras HTTP de caché inmutable (`Cache-Control: public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800`).
  - Habilitación de integraciones externas (CLI tools, widgets, reclutamiento automatizado).
- **Negativas / Mitigaciones**:
  - Las actualizaciones de datos requieren un nuevo build/deploy del sitio (SSG).
