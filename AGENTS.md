# AGENTS.md — Beacon Tunnel

Read this file completely before touching any code. It is the single source of
truth for both human and AI contributors.

## Project at a glance

Game-gated VLESS-over-WebSocket tunnel:

    Client (NekoBox fork)
       │   WSS /tunnel/<PROXY_SECRET>   (TLS#1, SNI=game.example.com)
       ▼
    Edge: Caddy :443
       ├─ /api/*      → Fastify :3000   (control plane)
       └─ /tunnel/*   → exit pool via reverse_proxy (WS upgrade preserved)
       ▼
    Exit: Caddy :443 → Xray :10001 (VLESS → freedom)
       ▼
    Internet

- Control plane: `server/` (Fastify, TypeScript). Auth + config delivery only.
- Data plane: `edge/` (Caddy) + `exit/` (Caddy + Xray). Node.js is NOT here.
- Client: `client/` (NekoBox fork). Config source: `GET /api/client/config`.

## Two products (see docs/ARCHITECTURE.md)

- **Product A — OS client** (NekoBox fork, Android). Connects directly to
  `game.example.com:443`. Full-system VPN. No Yandex Games dependency.
- **Product B — browser extension + Yandex iframe.** Uses the game's JS as a
  proxy. Requires Yandex support approval and iframe integration.

**Do not mix them up.** Product A is not a browser extension; Product B is not
a VPN. They share the same edge/exit backend but have different traffic paths.

## Current scope

- v0.1-local: ✅ done.
- v0.2-server: in progress (VPS deploy).
- v0.3-os-client: pending v0.2.
- v0.4-browser-extension: pending Yandex approval.

See `docs/ROADMAP.md` for milestones.

## Golden rules (CI fails on violation)

1. No data-plane proxy code in `server/src/`. No `http-proxy`,
   `socks-proxy-agent`, raw `net.connect`, or socket piping.
2. No hardcoded secrets. `PROXY_SECRET`, `EXIT_UUID`, `PLAYER_SIGN_SECRET`
   must come from env. Never commit `.env`.
3. Never disable TLS verification. No `allowInsecure`, `insecureSkipVerify`,
   `rejectUnauthorized: false`, `skip-cert-verify`.
4. Never log `PROXY_SECRET`, `EXIT_UUID`, or `Authorization` headers.

## Task handoff protocol

1. Read `docs/DECISIONS.md` for architectural constraints.
2. Read `docs/STATE.md` for current state and known issues.
3. If your task touches data plane (`edge/`, `exit/`, wire protocol):
   write an ADR in `docs/DECISIONS.md` BEFORE writing code.
4. When done, update `docs/STATE.md` with: what completed, what left out,
   known issues, next steps.
5. Never modify `AGENTS.md` or golden rules without an ADR.

## Repo map

    server/           Fastify control plane
      src/
        index.ts      bootstrap
        config.ts     env → typed AppConfig
        auth.ts       HMAC player signature
        routes/
          health.ts   GET /healthz
          config.ts   GET /api/client/config → vless:// URL
      test/           node:test suite
    edge/             Caddy on :443 (TLS#1) + reverse_proxy /tunnel/* → exits
    exit/             Caddy on :443 (TLS#2) + Xray :10001 (VLESS → freedom)
    client/           NekoBox fork placeholder
    docs/             PROJECT.md, CONVENTIONS.md, DECISIONS.md, STATE.md
    .github/          CI + Copilot setup + instructions

## Commands

    make install      # install server deps
    make dev          # Fastify watch mode
    make build        # tsc → server/dist/
    make typecheck    # tsc --noEmit
    make test         # node:test + tsx

## Testing

- Control plane: `node:test` + `fastify.inject()`, no real network.
- Data plane: manual docker compose on VPS + `wrk`/`k6`.
- Every PR: `make typecheck && make test`, plus CI boundaries job.

## When in doubt

1. Don't invent dependencies — ask first.
2. Don't refactor unrelated code in a feature PR.
3. Don't change CI without ADR.
4. Prefer explicit over clever.
