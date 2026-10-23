# Roadmap

## ✅ v0.1-local — done (2026-10-23, commit `02a8581`)

- Fastify 5 control plane.
- 4 Docker services (server, edge, exit, xray).
- End-to-end local WS relay, proven (101 + 5KB in edge log).
- CI: server + boundaries + infra + commitlint.
- Docs: AGENTS.md, CLAUDE.md, PROJECT, CONVENTIONS, DECISIONS, STATE.

## 🚧 v0.2-server — next

- VPS deploy: exit node (Hetzner/DigitalOcean/Vultr).
- VPS deploy: edge node, TLS#1 via Let's Encrypt.
- Real domain, real `wss://`, `security=tls`.
- End-to-end test from real device (Hiddify/v2rayN).
- Milestone: `ifconfig.me` returns exit-node IP.

## 🚧 v0.3-os-client — parallel with v0.2, starts after

- Fork NekoBox, rebrand.
- Pre-provisioned profile from `GET /api/client/config`.
- Minimal UI, single button.
- APK build + sign.
- Milestone: install APK, one tap, connected, `ifconfig.me` = exit IP.

## 🚧 v0.4-browser-extension — later

- Game deployed on our domain (iframe-ready).
- Yandex Games iframe integration approved by support.
- CSP set on our domain.
- Extension (Manifest V3) with `postMessage` bridge to game.
- Milestone: browser traffic goes through game JS to edge.

## 🚧 v0.5-production — hardening

- Real Yandex ID signature verification (not just Bearer).
- Prometheus metrics.
- HAProxy L4 in front of edge (for >5 Gbps).
- Multi-exit failover.
- Per-user UUIDs on exit (instead of shared).

## 🔮 Backlog

- Desktop client (Windows/macOS/Linux).
- iOS client.
- Billing / paid tiers.
- Telegram bot for config delivery.