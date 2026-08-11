---
title: "SentinelVault Secret Manager"
description: "Encrypted enterprise vault and secret manager featuring immutable auditing, automated API token rotation, and Role-Based Access Control (RBAC)."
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

# SentinelVault — Enterprise Secret Manager & Encrypted Vault

SentinelVault is a cybersecurity system engineered to securely store, rotate, and audit API keys, SSL certificates, and database credentials across staging and production environments.

## Key Features

- **🔑 Envelope Encryption**: Secret protection utilizing Fernet key wrapping and master key isolation.
- **🛡️ Strict Access Control (RBAC)**: Least privilege enforcement with OAuth2 / JWT integration.
- **📜 Immutable Audit Logging**: Cryptographically signed access logs for complete security compliance.

## Technologies

Developed with **Python**, **Cryptography**, **FastAPI**, **Redis**, and **Docker**.
