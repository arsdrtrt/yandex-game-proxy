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
