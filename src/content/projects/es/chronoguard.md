---
title: "ChronoGuard"
description: "Plataforma de código abierto para la gestión de activos digitales y credenciales cifradas con mecanismo de liberación segura 'dead man switch' en caso de inactividad."
image:
  url: "/images/projects/chronoguard.webp"
  alt: "ChronoGuard Security Platform"
category: "security"
website: ""
github: "https://github.com/Medalcode/ChronoGuard"
pubDate: 2026-01-20
languages:
  - python
  - django
  - security
  - docker
---

# ChronoGuard — Custodia y Liberación Automatizada de Activos Digitales

ChronoGuard es un sistema de seguridad digital y custodia programada que permite administrar credenciales y activos cifrados con reglas de liberación segura ante inactividad comprobada del usuario.

## Características Principales

- **🔐 Cifrado de Grado Militar**: Cifrado AES-256 en reposo con claves derivadas de forma segura (Argon2 / PBKDF2).
- **⏱️ Interruptor de Inactividad (Dead Man Switch)**: Temporizadores y verificaciones periódicas de presencia.
- **🛡️ Auditoría & Zero-Trust**: Registro inmutable de acceso y autenticación multifactor.

## Tecnologías

Construido con **Python**, **Django**, **PostgreSQL**, **Cryptography** y **Docker**.
