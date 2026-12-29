# Sync Code

A production-oriented real-time collaborative code editor.

## Overview

Sync Code enables multiple developers to edit code together in real time with conflict-free synchronization, low-latency presence, and persistent workspaces.

## Proposed Architecture

The repository is structured as an npm-workspaces monorepo with strict package boundaries:

- `apps/client` — React + TypeScript + Vite SPA (Monaco Editor, Tailwind CSS, Yjs client binding).
- `apps/server` — Node.js + TypeScript + Express API & WebSocket server (Socket.io, Yjs server sync, Redis Pub/Sub, Prisma/PostgreSQL).
- `packages/shared` — Runtime-agnostic TypeScript types, constants, and protocol contracts shared between client and server.
- `infrastructure` — Local development orchestration (Docker Compose for PostgreSQL & Redis) and deployment manifests.
- `docs` — Architecture and milestone development plans.

## Technology Stack

| Layer                 | Technology                                           |
| --------------------- | ---------------------------------------------------- |
| Frontend              | React, TypeScript, Vite, Tailwind CSS, Monaco Editor |
| Backend               | Node.js, TypeScript, Express                         |
| Real-time & CRDT      | Socket.io, Yjs                                       |
| Distributed Messaging | Redis Pub/Sub                                        |
| Database              | PostgreSQL, Prisma                                   |
| Testing               | Vitest (client), Jest (server)                       |
| Tooling               | ESLint, Prettier, npm workspaces                     |

## Prerequisites

- **Node.js** `>= 20.0.0`
- **npm** `>= 10.0.0`
- **Git**

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment variables:
   ```bash
   cp .env.example .env
   ```
3. Build the shared package and run development servers:
   ```bash
   npm run build --workspace=@sync-code/shared
   npm run dev
   ```

## Workspace Scripts

- `npm run dev` — Start client and server in development mode
- `npm run build` — Build all workspaces
- `npm run typecheck` — Run TypeScript type checking across all workspaces
- `npm run lint` — Run ESLint across the repository
- `npm run format:check` — Check formatting with Prettier
- `npm run test` — Run tests across all workspaces
