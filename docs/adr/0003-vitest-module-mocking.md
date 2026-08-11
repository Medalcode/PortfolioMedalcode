# ADR 0003: Estrategia de Testing Unitario y Mocking de Módulos Virtuales en Vitest

- **Estado**: Aprobado
- **Fecha**: 10 de Agosto de 2026
- **Autor**: Senior QA & Staff Engineer

## Contexto
Astro utiliza módulos virtuales como `astro:content` que no existen físicamente en el sistema de archivos durante la ejecución fuera del entorno de build de Astro, provocando fallos en Vitest al importar colecciones de contenido.

## Decisión
Se configura resolver alias en `vitest.config.ts` redirigiendo `astro:content` a una implementación de mock (`src/test/mocks/astro-content.ts`), mapeando simultáneamente los alias de rutas de TypeScript (`@/`, `@shared/`, `@features/`, `@assets/`).

## Consecuencias
- **Positivas**:
  - Pruebas unitarias ultrarrápidas (< 1.6s para 40 tests) sin necesidad de levantar el entorno de compilación de Astro.
  - Verificación determinista de esquemas Zod e internacionalización.
- **Negativas / Mitigaciones**:
  - Los mocks virtuales deben mantenerse sincronizados si el contrato de `astro:content` cambia en versiones futuras de Astro.
