# Sync Code Architecture

## 1. Monorepo Boundaries

Sync Code enforces strict unidirectional dependency boundaries:

```
apps/client  ──▶  packages/shared
apps/server  ──▶  packages/shared
```

- **`packages/shared`**: Contains only pure TypeScript types, interfaces, and runtime-agnostic constants. It must never import Node.js built-ins, browser DOM APIs, Express, React, or database/Redis clients.
- **`apps/client`**: Owns UI rendering, Monaco Editor integration, local Yjs document state, and Socket.io client transport. It must never import server code or database/Redis libraries.
- **`apps/server`**: Owns HTTP endpoints, Socket.io server gateways, Yjs document synchronization, Redis Pub/Sub fan-out, and PostgreSQL persistence via Prisma.

## 2. Planned Real-Time & Persistence Flow

1. **Client Editing**: User edits in Monaco Editor are bound to a local `Y.Doc` via `y-monaco`.
2. **Transport**: Binary Yjs update vectors and awareness (cursor/presence) states are exchanged over Socket.io.
3. **Horizontal Scaling**: Server instances publish/subscribe to room-scoped channels via Redis Pub/Sub so clients connected to different server instances stay synchronized.
4. **Persistence**: Document snapshots and incremental updates are persisted to PostgreSQL using Prisma.
