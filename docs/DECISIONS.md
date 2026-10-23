# Architecture Decision Records

Add an ADR before any change to: wire protocol, data plane topology,
TLS termination points, client config delivery.

Template:

    ## ADR-NNN: Title
    Date: YYYY-MM-DD
    Status: proposed | accepted | superseded by ADR-XXX
    Context:
    Decision:
    Consequences:
    Alternatives:

---

## ADR-001: Caddy as TLS terminator and WebSocket relay
Date: 2026-01-01
Status: accepted

**Context.** Need TLS#1 termination on edge + WS relay to multiple exits
without HAProxy for v0.1.

**Decision.** Caddy 2 on edge. `reverse_proxy` handles WS upgrade natively,
supports multiple upstreams, does round-robin LB.

**Consequences.**
- No HAProxy for v0.1.
- Caddy auto-renews certs (Let's Encrypt).
- Single point of failure on edge (acceptable for v0.1).
- Cannot do L4 splitting — not needed until >5 Gbps.

**Alternatives.** HAProxy + Nginx combo, Nginx stream, Traefik. All more
complex for same MVP result.

---

## ADR-002: Fastify is control plane only — no data packets
Date: 2026-01-01
Status: accepted

**Context.** Node.js is a poor data-plane proxy (GC pauses, single-thread
event loop, no zero-copy). At 10 Gbps it becomes a bottleneck.

**Decision.** Fastify only for auth + config delivery. All tunnel traffic
handled by Caddy (L7 WS) and Xray (VLESS). CI enforces: `server/src/` may
not contain `http-proxy`, `socks-proxy-agent`, or raw `net.connect`.

**Consequences.**
- Fastify horizontally scalable (stateless).
- Data path saturates 10G+ per edge node.
- Two processes per edge node (Caddy + Fastify), same compose file.

**Alternatives.** Full Node.js proxy — rejected: won't scale.
---

## ADR-003: Two separate clients, shared backend
Date: 2026-10-23
Status: accepted

**Context.** We need both full-system VPN (Android) and browser-based tunneling
(Yandex Games iframe). These have fundamentally different traffic paths and
different distribution channels.

**Decision.** Ship two independent clients against the same backend:
- **Product A (OS app)** — NekoBox fork, connects directly to edge, no Yandex
  Games involvement in traffic.
- **Product B (browser extension)** — uses the game's JS as a proxy, requires
  Yandex Games iframe integration and CSP approval.

**Consequences.**
- ✅ Each product can ship independently.
- ✅ Shared backend, shared exit pool, no duplication.
- ✅ Product A works even if Yandex rejects Product B.
- ⚠️ Two client codebases to maintain.

**Alternatives.** One "universal" client (rejected: no unified user story,
different platforms).

---

## ADR-004: Yandex Games integration via iframe, not ZIP
Date: 2026-10-23
Status: proposed (pending Yandex approval)

**Context.** Yandex Games supports ZIP upload (Yandex injects CSP) and iframe
(we control CSP). Product B needs WSS connections to our edge server.

**Decision.** Use iframe integration. Send support request before submission.

**Consequences.**
- ✅ We control `Content-Security-Policy` on our domain.
- ✅ WSS to `game.example.com` allowed.
- ⚠️ Requires explicit Yandex support approval.
- ⚠️ Slightly more complex deployment (game is on our domain, not Yandex's).

**Alternatives.** ZIP upload (rejected: no CSP control).

---

## ADR-005: Product A does not go through the game
Date: 2026-10-23
Status: accepted

**Context.** Early design assumed "client → game → server". This works for
Product B (browser) but is technically impossible and unnecessary for Product A
(OS app).

**Decision.** Product A connects directly from the OS-level client to
`game.example.com:443/tunnel/<SECRET>`. The game HTML is a **facade** served
from the same domain — it does not participate in the traffic path.

**Consequences.**
- ✅ OS app has no dependency on game JS, game state, or Yandex Games.
- ✅ Traffic path is minimal: app → edge → exit → internet.
- ✅ Game on the domain adds legitimacy (a real Phaser game is served at `/`).
- ⚠️ We must keep the game running and maintained — dead façade is suspicious.

**Alternatives.** Route OS traffic through the game JS via a local server
(rejected: no technical advantage, adds latency, requires a local proxy
service we don't need).