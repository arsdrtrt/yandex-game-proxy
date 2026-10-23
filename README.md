# Beacon Tunnel

Game-gated VLESS-over-WebSocket tunnel with multi-exit failover.

    NekoBox (client) ── WSS /tunnel/<SECRET> ──▶ Edge (Caddy)
                                                    │
                                                    ▼ WSS /ws
                                              Exit pool (Caddy+Xray)
                                                    │
                                                    ▼ freedom
                                                Internet

- Control plane = `server/` (Fastify). Auth + config delivery. NO data plane.
- Data plane = `edge/` (Caddy WS relay) + `exit/` (Xray VLESS → freedom).
- Client = `client/` placeholder for NekoBox fork.

## Quick start

    cp .env.example .env    # fill in secrets
    make install
    make dev                # control plane on :3000

## Architecture rules (CI-enforced)

1. No data-plane proxy code in `server/src/`.
2. No hardcoded secrets.
3. No `allowInsecure` / `skip-cert-verify`.
4. No logging of `PROXY_SECRET`, `EXIT_UUID`, or `Authorization`.

See `AGENTS.md` for full protocol.
