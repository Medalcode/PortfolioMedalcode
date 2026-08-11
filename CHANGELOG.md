# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.0.html).

## [3.0.0] - 2026-08-10

### Added
- **Interactive Skill & Topology Graph (`IMP-12`)**:
  - Created `SkillGraph.astro` canvas 2D force-directed graph component and `/api/v1/graph.json` topology endpoint.
- **Playwright E2E & Visual Regression Suite (`IMP-11`)**:
  - Created `playwright.config.ts` and `src/test/e2e/portfolio.spec.ts` for automated multi-browser E2E testing.
- **OpenAPI 3.0.3 v3.0 Update**: Documented `/graph.json` endpoint schema in `docs/openapi.yaml`.
- **Architecture Decision Record**: Added `docs/adr/0006-e2e-playwright-and-graph-visualizer.md`.

## [2.0.0] - 2026-08-10

### Added
- **Real-Time Telemetry Dashboard (`IMP-09`)**: Created `TelemetryDashboard.astro` and `/api/v1/telemetry.json` endpoint.
- **RAG AI Knowledge Assistant (`IMP-10`)**: Created `AIChatbot.astro` UI widget and `/api/v1/ai-chat.json` endpoint.
- **Automated Accessibility Testing (`IMP-08`)**: Added `src/test/a11y.test.ts` testing WCAG 2.1 AA ARIA attributes.
- **Architecture Decision Record**: Added `docs/adr/0005-telemetry-and-ai-rag-integration.md`.

## [1.3.0] - 2026-08-10

### Added
- **Public REST API Platform Expansion**: Added `/api/v1/skills.json` and `/api/v1/experience.json` endpoints.
- **Architecture Decision Record**: Added `docs/adr/0004-public-rest-api-design.md`.

## [1.2.0] - 2026-08-10

### Added
- **Public JSON APIs & OpenAPI Spec**: Added `/api/v1/profile.json` and `/api/v1/projects.json` endpoints.
- **Architecture Decision Records (ADRs)**: Established `docs/adr/`.
