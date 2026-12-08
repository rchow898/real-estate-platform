# Real Estate Platform

A containerized full-stack real estate listing and sponsor platform built with React, TypeScript, Express, PostgreSQL, and Docker Compose.

## Architecture & Directory Layout

```text
real-estate-platform/
├── docker-compose.yml       # Multi-service orchestration (db, api, client)
├── .env.example             # Environment variable template
├── .gitignore               # Git exclusions (node_modules, .env, pgdata)
├── shared/
│   └── types.ts             # Shared TypeScript contracts (Address, Property, Sponsor)
├── client/
│   ├── Dockerfile.dev       # Development container for Vite frontend
│   ├── package.json         # React 18, TypeScript, Vite, Tailwind CSS dependencies
│   ├── vite.config.ts       # Dev server config (port 3000, Docker polling enabled)
│   └── src/                 # Frontend source directory
└── server/
    ├── Dockerfile.dev       # Development container for Node/Express API
    ├── package.json         # Express, pg, tsx, TypeScript dependencies
    ├── src/
    │   └── index.ts         # REST API endpoints and PostgreSQL pool setup
    └── db/
        └── init.sql         # Database schema and idempotent seed script