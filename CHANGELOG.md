# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.0.html).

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
- **Public JSON APIs & OpenAPI Spec**: Added `/api/v1/profile.json` and `/api/v1/projects.json` endpoints with OpenAPI 3.0 specification (`docs/openapi.yaml`).
- **Architecture Decision Records (ADRs)**: Established `docs/adr/` with `0001-astro-5-ssg-architecture.md`, `0002-tailwind-v4-theme-engine.md`, and `0003-vitest-module-mocking.md`.
- **Single Source of Truth Profile Provider**: Created `src/shared/utils/profile.ts` for profile constants.
- **Security Headers & View Transitions**: Added HTTP security headers in Dockerfile Nginx config and `@view-transition { navigation: auto; }` in `global.css`.

## [1.1.0] - 2026-08-10

### Added
- **Docker & Containerization**: Multistage `Dockerfile` (Node 22 Builder + Nginx Alpine Runner), `docker-compose.yml`, and `.dockerignore`.
- **Enhanced CI Pipeline**: Updated `.github/workflows/ci.yml` with Vitest test suite execution, Astro static diagnostics, and security audit checks.
- **QA Test Suites**: `src/test/contentSchema.test.ts`, `src/test/i18nRouting.test.ts`, `src/test/tocUtils.test.ts`.
