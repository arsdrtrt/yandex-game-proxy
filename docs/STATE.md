## ✅ Works

- **Milestone v0.1-local (2026-10-23, commit `02a8581`):** local end-to-end
  tunnel works. CI green. All 4 containers up. Traffic flows through the full
  chain (proven: 101 + 5KB in edge log + stop/start xray).
- ... (остальное из прошлой версии)

## 🐛 Known issues

- ... (остальное)
- Yandex Games iframe integration: **not yet approved by support**. Required
  for Product B (browser extension).
- Product A (NekoBox fork): **not started**. Depends on v0.2 (real VPS).

## ⏭️ Next up

### v0.2 — server on VPS
1. Choose VPS provider (Hetzner / DO / Vultr).
2. Buy domain, set DNS A records for `game.` and `exit1.`.
3. Deploy exit node (`deploy-exit.sh`), verify `curl https://exit1/ws` → 404.
4. Deploy edge (`deploy-edge.sh`), TLS#1 via Let's Encrypt.
5. End-to-end from real device (Hiddify), `ifconfig.me` = exit IP.

### v0.3 — OS client (parallel after v0.2)
6. Fork NekoBox, rebrand, pre-provision profile.
7. Build APK, sign, install on Android.
8. One-tap connect, `ifconfig.me` = exit IP.

### v0.4 — browser extension
9. Deploy game on our domain (iframe-ready).
10. Submit iframe integration request to Yandex support.
11. Implement extension + game `postMessage` bridge.
12. Verify: browser traffic through game JS to edge.