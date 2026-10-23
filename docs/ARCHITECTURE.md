# Architecture — Beacon Tunnel

## Two products, one backend

Beacon Tunnel ships **two independent clients** that share the same edge
infrastructure and exit pool:
┌─────────────────────────────────────────────────────────────────┐
│ Beacon backend │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ │
│ │ Fastify │ │ Edge │ │ Exit │ │
│ │ control │ │ Caddy │───▶│ Caddy │───▶ Internet │
│ │ plane │ │ :443 │ │ + Xray │ │
│ └──────────┘ └────┬─────┘ └──────────┘ │
│ ▲ ▲ │
└────────┼──────────────┼──────────────────────────────────────────┘
│ │
│ ┌──────┴──────────────────────┐
│ │ │
┌────┴───────┴────┐ ┌──────────┴──────────┐
│ A. OS-клиент │ │ B. Browser ext. │
│ (NekoBox fork) │ │ + Yandex iframe │
└─────────────────┘ └─────────────────────┘



### Product A — OS-level client

- **Target:** Android first (NekoBox fork), desktop later.
- **Traffic path:** `App → game.example.com:443/tunnel/<SECRET> → edge → exit → Internet`
- **What the game is:** a **facade**. The domain `game.example.com` also serves
  a real Phaser game at `/`. Anyone who opens the domain in a browser sees a
  game; anyone who knows the secret path can use it as a tunnel.
- **Yandex Games:** not required technically. Publishing the game on Yandex
  Games **adds legitimacy** to the domain (helps with DPI, gives a plausible
  referrer), but is not part of the traffic path.
- **System-wide:** yes. All apps' traffic goes through the OS-level VPN.

### Product B — Browser extension + Yandex iframe

- **Target:** Chromium/Firefox extension (Manifest V3).
- **Traffic path:** `Browser requests → ext. intercepts → game JS → WebSocket → edge → exit → Internet`
- **What the game is:** an actual **proxy**. The extension talks to the game's
  JavaScript (via `postMessage` or `content-script` bridge), the game opens the
  WebSocket to the server, and both exchange obfuscated frames.
- **Yandex Games:** **required**. The game is published on Yandex Games as an
  **iframe** integration (not a ZIP upload), so we control the CSP headers on
  our own domain.
- **System-wide:** no. Only browser traffic that the extension can intercept.

### Shared backend

Both products use the same:

- **Edge** (Caddy on `game.example.com:443`, TLS#1 termination).
- **Exit pool** (Caddy + Xray, VLESS inbound → freedom).
- **Control plane** (Fastify — auth, config delivery, per-user secrets).

The difference is only **where** the WebSocket originates:

- Product A: from the OS-level client process.
- Product B: from the game's JS inside the browser tab.