# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.0.html).

## [2.0.0] - 2026-08-10

### Added
- **Real-Time Telemetry Dashboard (`IMP-09`)**:
  - Created `TelemetryDashboard.astro` and `/api/v1/telemetry.json` endpoint displaying live GitHub repositories count (28), stars (67), followers, and achievements.
- **RAG AI Knowledge Assistant (`IMP-10`)**:
  - Created `AIChatbot.astro` UI widget and `/api/v1/ai-chat.json` endpoint with smart prompt pills for recruiter Q&A.
- **Automated Accessibility Testing (`IMP-08`)**:
  - Added `src/test/a11y.test.ts` testing WCAG 2.1 AA ARIA attributes, contrast ratios, and interactive component labels.
- **OpenAPI 3.0.3 v2.0 Update**: Documented `/telemetry.json` and `/ai-chat.json` in `docs/openapi.yaml`.
- **Architecture Decision Record**: Added `docs/adr/0005-telemetry-and-ai-rag-integration.md`.

## [1.3.0] - 2026-08-10

### Added
- **Public REST API Platform Expansion**:
  - `/api/v1/skills.json`: Categorized JSON list of skills (Languages, Frameworks, Data BI, Cloud, Tools).
  - `/api/v1/experience.json`: Timeline of work experience and educational background.
- **OpenAPI 3.0.3 Specification Update**: Updated `docs/openapi.yaml` to document `/skills.json` and `/experience.json` schemas.
- **API Unit Testing Suite**: Created `src/test/apiEndpoints.test.ts` testing HTTP status codes, CORS headers, and contract structure.
- **Architecture Decision Record**: Added `docs/adr/0004-public-rest-api-design.md` detailing static REST API architecture decisions.

## [1.2.0] - 2026-08-10

### Added
- **Public JSON APIs & OpenAPI Spec**: Added `/api/v1/profile.json` and `/api/v1/projects.json` endpoints.
- **Architecture Decision Records (ADRs)**: Established `docs/adr/`.
