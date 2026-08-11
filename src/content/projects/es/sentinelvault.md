---
title: "SentinelVault Secret Manager"
description: "Bóveda cifrada y gestor de secretos corporativos con auditoría inmutable, rotación automática de tokens API y control de acceso basado en roles (RBAC)."
image:
  url: "/images/projects/sentinelvault.webp"
  alt: "SentinelVault Security Platform"
category: "security"
website: ""
pubDate: 2025-11-10
languages:
  - python
  - security
  - docker
  - api
---

# SentinelVault — Gestor de Secretos & Bóveda Cifrada

SentinelVault es un sistema de ciberseguridad diseñado para almacenar, rotar y auditar de forma segura claves API, certificados SSL y credenciales de base de datos en entornos de desarrollo y producción.

## Características Principales

- **🔑 Cifrado Envelope (Envelope Encryption)**: Protección de secretos mediante Master Keys encriptadas con algoritmo Fernet.
- **🛡️ Control de Acceso Estricto (RBAC)**: Políticas basadas en principio de menor privilegio e integración OAuth2 / JWT.
- **📜 Registro de Auditoría Inmutable**: Logs firmados criptográficamente para trazabilidad completa de accesos.

## Tecnologías

Desarrollado con **Python**, **Cryptography**, **FastAPI**, **Redis** y **Docker**.
