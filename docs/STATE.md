# Project state

_Last updated: 2026-01-01 by bootstrap.sh_

## ✅ Works

- (skeleton only)

## 🚧 In progress

- (nothing)

## ⏭️ Next up

1. `server/`: implement `/api/client/config` returning a valid `vless://` URL.
2. `exit/`: spin up one exit node, verify `curl https://exit/ws` → 404.
3. `edge/`: spin up edge Caddy, verify tunnel works with v2rayN (desktop).
4. `client/`: fork NekoBox, pre-provision profile from `GET /api/client/config`.
5. Load test with `k6` — target 1 Gbps on one edge node.

## 🐛 Known issues

- (none)

## ❓ Open questions

- WS only for v0.1, or go straight to XHTTP?
- One shared UUID on exit, or per-user UUIDs for MVP?
