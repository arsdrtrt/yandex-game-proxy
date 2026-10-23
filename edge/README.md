# edge/

Caddy on public game domain. Terminates TLS#1 and routes:

- `/healthz`, `/api/*` → Fastify (:3000)
- `/tunnel/*`          → exit pool via reverse_proxy (WS upgrade preserved)

## Run

    GAME_HOST=game.example.com \
    EXIT_URLS="wss://exit1.example.org/ws wss://exit2.example.org/ws" \
    caddy run --config Caddyfile

For >5 Gbps per edge: put HAProxy (L4 TCP) in front of several Caddy nodes.
Not needed for v0.1.
