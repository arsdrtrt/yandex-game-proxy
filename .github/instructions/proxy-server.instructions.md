---
applyTo: "server/**/*.ts"
---

# Server-specific instructions

`server/` is control plane only. Auth + config delivery. No data packets.

## Belongs here
- Fastify routes (`src/routes/*.ts`)
- Config (`src/config.ts`)
- Auth (`src/auth.ts`)
- Types (`src/types.ts`)

## Does NOT belong here
- `http-proxy`, `socks-proxy-agent`, `ws` upgrade handlers, `net.connect`.
- Parsing VLESS configs beyond string templating.
- TLS termination (Caddy does this).

CI enforces these boundaries.

## Route pattern

    import type { FastifyInstance } from 'fastify';

    interface XxxOpts { cfg: AppConfig; }

    export async function xxxRoutes(app: FastifyInstance, opts: XxxOpts) {
      app.get('/xxx', async (req, reply) => {
        // reply.code(...); return { ... }
      });
    }
