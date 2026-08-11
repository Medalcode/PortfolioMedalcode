# ADR 0002: Migración a Tailwind CSS v4 con Motor Nativo `@theme`

- **Estado**: Aprobado
- **Fecha**: 10 de Agosto de 2026
- **Autor**: Staff Software Architect / CTO

## Contexto
El proyecto utilizaba Tailwind CSS v3 con el archivo legacy `tailwind.config.mjs`, lo que requería plugins PostCSS adicionales y agregaba complejidad al pipeline de compilación.

## Decisión
Se elimina `tailwind.config.mjs` y se migra a **Tailwind CSS v4** declarando todo el sistema de tokens de diseño directamente en CSS mediante el bloque `@theme` dentro de `src/shared/styles/global.css`.

## Consecuencias
- **Positivas**:
  - Compilación CSS significativamente más rápida basada en Rust/LightningCSS.
  - Los tokens de diseño se convierten automáticamente en variables CSS nativas (`var(--color-mint-500)`).
  - Eliminación de dependencias de configuración JavaScript duplicadas.
- **Negativas / Mitigaciones**:
  - Requiere soporte de navegadores modernos para variables CSS `@theme`.
