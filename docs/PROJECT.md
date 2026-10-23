# Project — Beacon Tunnel

Game-gated VLESS-over-WebSocket tunnel. Client only sees `game.example.com:443`;
exit node is invisible behind Caddy reverse proxy.

## Data flow

1. Client opens `wss://game.example.com/tunnel/<PROXY_SECRET>`.
2. Edge Caddy terminates TLS#1, matches path `/tunnel/<SECRET>`.
3. Edge Caddy reverse-proxies WS to exit pool (round_robin), preserving
   Upgrade headers.
4. Exit Caddy terminates TLS#2, forwards to `127.0.0.1:10001` (Xray).
5. Xray parses VLESS, checks UUID, sends via `freedom`.

## Control plane endpoints

| Method | Path | Auth | Purpose |
|---|---|---|---|
| GET | /healthz | none | Liveness |
| GET | /api/client/config | Bearer playerId + optional X-Signature | vless:// URL |

## Non-goals for v0.1

- HAProxy L4 LB (v0.2, needed >5 Gbps per edge).
- Prometheus / Grafana.
- Billing, tiers.
- iOS / desktop clients.
- XHTTP / SplitHTTP obfuscation.
