# PortfolioMedalcode — Enterprise Developer Knowledge Hub & SaaS-Ready Platform

[![CI Pipeline](https://github.com/Medalcode/PortfolioMedalcode/actions/workflows/ci.yml/badge.svg)](https://github.com/Medalcode/PortfolioMedalcode/actions/workflows/ci.yml)
[![Tests Passing](https://img.shields.io/badge/Vitest-40%2F40%20Passed-brightgreen)](file:///c:/Users/Jonatthan/Documents/Github/PortfolioMedalcode/src/test)
[![Astro Check](https://img.shields.io/badge/Astro%20Check-0%20Errors-success)](https://astro.build)
[![Docker Ready](https://img.shields.io/badge/Docker-Multistage%20Nginx-blue)](Dockerfile)
[![OpenAPI 3.0](https://img.shields.io/badge/OpenAPI-3.0%20Spec-blueviolet)](docs/openapi.yaml)

**PortfolioMedalcode** es una plataforma web estática de alto rendimiento y arquitectura moderna construida sobre **Astro 5**, **Tailwind CSS v4** y **Preact**. Diseñada bajo estándares de nivel empresarial (*Enterprise-Grade*), combina renderizado ultra-rápido (SSG), telemetría en tiempo real, APIs públicas estandarizadas y una suite de pruebas automatizadas completa.

---

## 🚀 Últimas Novedades y Versión 1.2

- ** 🌐 APIs JSON Públicas & OpenAPI 3.0**: Exposición estandarizada de datos del portafolio en [`/api/v1/projects.json`](https://medalcode.vercel.app/api/v1/projects.json) y [`/api/v1/profile.json`](https://medalcode.vercel.app/api/v1/profile.json) documentadas bajo la especificación OpenAPI 3.0 en [`docs/openapi.yaml`](docs/openapi.yaml).
- ** 🏛️ Architecture Decision Records (ADRs)**: Sistema formal de gobierno y decisiones técnicas alojado en [`docs/adr/`](docs/adr/):
  - `ADR-0001`: Adopción de Astro 5 SSG & Arquitectura de Islas.
  - `ADR-0002`: Migración a Tailwind CSS v4 con motor `@theme`.
  - `ADR-0003`: Estrategia de Testing Unitario y Mocking de Módulos Virtuales.
- ** 📍 Fuente Única de Verdad de Perfil**: Centralización de constantes de usuario y redes sociales en [`@shared/utils/profile.ts`](src/shared/utils/profile.ts).
- ** 🔒 Cabeceras de Seguridad HTTP**: Implementadas cabeceras CSP, `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff` y `X-XSS-Protection` en la configuración Nginx del `Dockerfile`.
- ** ⚡ Transiciones Nativas de Navegación**: Integración de `@view-transition { navigation: auto; }` en `global.css` para navegaciones fluidas a 60fps.
- ** 🧪 QA Testing Suite Expandida**: 40 pruebas de unidad e integración ejecutadas en Vitest (`6/6 archivos pasados, 100% éxito`).
- ** 🐳 Contenerización Docker Multietapa**: `Dockerfile` (Node 22 Builder + Nginx Alpine Runner) y `docker-compose.yml`.

---

## 🛠️ Stack Tecnológico

- **Core Framework**: Astro v5.6.1 (SSG + Partial Hydration)
- **UI Library**: Preact v10.26.2
- **Styling Engine**: TailwindCSS v4.0.8 (CSS `@theme` nativo)
- **Testing Runner**: Vitest v2.1.9 (40 tests / 6 suites)
- **API Spec**: OpenAPI 3.0.3 ([`docs/openapi.yaml`](docs/openapi.yaml))
- **Container**: Docker + Nginx Alpine + Docker Compose
- **Search Engine**: Pagefind v1.3.0 (Zero-server static search)

---

## 📁 Estructura del Proyecto

```text
PortfolioMedalcode/
├── .github/
│   └── workflows/
│       └── ci.yml             # Pipeline GitHub Actions (Check, Lint, Test, Build)
├── docs/
│   ├── adr/                   # Architecture Decision Records
│   │   ├── 0001-astro-5-ssg-architecture.md
│   │   ├── 0002-tailwind-v4-theme-engine.md
│   │   └── 0003-vitest-module-mocking.md
│   └── openapi.yaml           # Especificación OpenAPI 3.0
├── src/
│   ├── pages/
│   │   ├── api/v1/            # Public JSON Endpoints (projects.json, profile.json)
│   │   └── [lang]/            # Rutas con Internacionalización (es/en)
│   ├── shared/
│   │   ├── components/        # Componentes UI globales desacoplados
│   │   ├── utils/profile.ts   # Fuente Única de Verdad para perfil
│   │   └── styles/global.css  # Tokens Tailwind v4 (@theme) & View Transitions
│   ├── features/              # Módulos de dominio (portfolio, blog, about)
│   ├── content/               # Content Collections (Markdown & JSON)
│   └── test/                  # Suite de Pruebas Vitest (40 tests)
├── Dockerfile                 # Multistage Docker Build (Node 22 + Nginx Alpine)
├── docker-compose.yml         # Orquestación de contenedor local
├── vitest.config.ts           # Configuración de Vitest & Mocks de Módulos
├── CHANGELOG.md               # Historial de cambios (Keep a Changelog v1.1.0/1.2.0)
└── README.md
```

---

## ⚡ Guía de Inicio Rápido

### Requisitos Previos
- **Node.js**: `v22.x` o superior
- **npm**: `v10.x` o superior
- **Docker** *(opcional para entorno contenerizado)*

### 1. Instalación de Dependencias
```bash
npm ci
```

### 2. Entorno de Desarrollo Local
```bash
npm run dev
```
Accede a `http://localhost:4321` en tu navegador.

### 3. Ejecutar Suite de Pruebas Automatizadas (Vitest)
```bash
npm test
```

### 4. Diagnóstico Estático & Tipos de Astro
```bash
npm run check
```

### 5. Compilar Sitio Estático de Producción
```bash
npm run build
```

---

## 🐳 Despliegue con Docker

### Construir y Levantar el Contenedor
```bash
docker compose up --build -d
```
El sitio estará disponible en `http://localhost:8080`.

---

## 📊 Matriz de Calidad y Verificación

| Verificación | Comando | Resultado | Estado |
| :--- | :--- | :--- | :--- |
| **Astro Diagnostics** | `npm run check` | `Result (70 files): 0 errors, 0 warnings, 0 hints` | PASSED |
| **Vitest Test Suite** | `npm test` | `Test Files: 6 passed (6) \| Tests: 40 passed (40)` | PASSED |
| **ESLint Quality** | `npm run lint` | `0 errors, 0 warnings` | PASSED |
| **Production Build** | `npm run build` | `168 static pages & API JSON endpoints built` | PASSED |
| **Security Audit** | `npm audit` | `0 critical vulnerabilities` | PASSED |

---

## 👤 Autor

**Jonatthan Medalla (Medalcode)**  
Analista Programador & Desarrollador Full Stack / Analista de Datos  
- **GitHub**: [github.com/Medalcode](https://github.com/Medalcode)  
- **LinkedIn**: [linkedin.com/in/medalcode/](https://www.linkedin.com/in/medalcode/)  
- **X / Twitter**: [@TryH4rdGame](https://x.com/TryH4rdGame)  
- **Sitio Web**: [medalcode.vercel.app](https://medalcode.vercel.app)  

---

## 📄 Licencia

Este proyecto está bajo la Licencia [MIT](LICENSE).
