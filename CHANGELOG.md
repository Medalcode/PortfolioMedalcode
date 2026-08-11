# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.0.html).

## [1.1.0] - 2026-08-10

### Added
- **Docker & Containerization**: Multistage `Dockerfile` (Node 22 Builder + Nginx Alpine Runner), `docker-compose.yml`, and `.dockerignore` for production-grade container builds.
- **Enhanced CI Pipeline**: Updated `.github/workflows/ci.yml` with automated Vitest test suite execution, Astro static diagnostics, and security audit checks.
- **QA Test Suites**:
  - `src/test/contentSchema.test.ts`: Integration testing for Content Collections Zod schemas.
  - `src/test/i18nRouting.test.ts`: Unit tests for i18n URL parsing, default locale fallbacks, and clean slug formatting.
  - `src/test/tocUtils.test.ts`: Unit tests for Table of Contents slugification and heading parsing.
- **Shared Section Architecture**: Extracted `Experience`, `Contact`, and `Tools` into `@shared/components/sections/` for clean domain separation.

### Fixed
- **Vitest Path Resolution**: Configured `resolve.alias` in `vitest.config.ts` matching TypeScript path aliases (`@/`, `@shared/`, `@features/`, `@assets/`) and added `astro:content` virtual module mock.
- **Astro Compiler Errors**: Resolved syntax issue in `src/pages/[lang]/blog/tags/[tag].astro` and `src/pages/[lang]/blog/techs/[category].astro` (`astro(1002): Unable to assign attributes when using <> Fragment shorthand syntax!`).
- **View Transition Event Handlers & Memory Leaks**: Added idempotency guards in `menu.js`, `ContactForm.astro`, `TerminalEasterEgg.astro`, and `Layout.astro` to prevent handler duplication on `ClientRouter` page swaps.
- **XSS Code Smells**: Converted raw string interpolation in `TerminalEasterEgg.astro` output to safe DOM node construction.
- **TypeScript Strict Compliances**: Fixed type errors in `LastPost.astro`, `Navbar.astro`, `BlogPostLayout.astro`, and `getStaticData.ts`.

### Changed
- **Test Drift Fix**: Updated `src/test/languages.test.ts` to assert that `languages.typescript` is defined.
