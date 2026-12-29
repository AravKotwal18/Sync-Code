# Development Plan

## Milestone 1: Monorepo & Tooling Foundation (Current)

- Initialize npm workspaces monorepo (`apps/client`, `apps/server`, `packages/shared`, `infrastructure`, `docs`).
- Configure strict TypeScript, ESLint, Prettier, `.gitignore`, and `.env.example`.
- Establish package boundaries and baseline documentation.

## Milestone 2: Infrastructure & Persistence Layer

- Add Docker Compose for PostgreSQL and Redis in `infrastructure/`.
- Initialize Prisma schema and migrations in `apps/server`.
- Implement health/readiness checks for database and Redis.

## Milestone 3: Core Editor & Real-Time Sync

- Integrate Monaco Editor in `apps/client`.
- Integrate Yjs CRDT + Socket.io transport between client and server.
- Add Redis Pub/Sub adapter for multi-instance synchronization.

## Milestone 4: Workspaces, Auth & Testing

- Implement user authentication and workspace/room management.
- Add unit and integration tests (Vitest for client, Jest for server).
