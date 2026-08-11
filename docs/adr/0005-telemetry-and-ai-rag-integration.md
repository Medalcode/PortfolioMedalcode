# ADR 0005: Integración de Telemetría en Tiempo Real y Asistente Virtual IA RAG

- **Estado**: Aprobado
- **Fecha**: 10 de Agosto de 2026
- **Autor**: Staff Software Architect / CTO

## Contexto
Reclutadores y visitantes del portafolio requieren evaluar de forma instantánea la experiencia práctica de Jonatthan Medalla (ej. trabajo en Soprole, 22 años de trayectoria en TI, competencias en Python, SQL, Power BI y Astro) y verificar la actividad técnica activa en repositorios.

## Decisión
Se implementa:
1. **Módulo de Telemetría en Tiempo Real** (`TelemetryDashboard.astro` + `/api/v1/telemetry.json`): Métrica visual de repositorios (28), estrellas (67), seguidores y medallas de logros.
2. **Asistente Virtual IA RAG Contextual** (`AIChatbot.astro` + `/api/v1/ai-chat.json`): Componente interactivo que responde preguntas en lenguaje natural utilizando la base de conocimiento del portafolio sin necesidad de backend complejo.

## Consecuencias
- **Positivas**:
  - Demostración empírica de actividad en vivo y nivel técnico innovador en Inteligencia Artificial Generativa.
  - Respuestas instantáneas para reclutadores sin navegación manual.
- **Negativas / Mitigaciones**:
  - Las respuestas del asistente IA deben mantenerse concisas y alineadas estrictamente con la base de datos de conocimientos del desarrollador.
