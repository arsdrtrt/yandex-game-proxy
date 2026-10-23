# Project state

_Last updated: 2026-01-01 by bootstrap.sh_



## ✅ Works

- Bootstrap выполнен, репо инициализировано (main).
- server/: typecheck проходит, 4/4 теста проходят.
- server/: GET /healthz возвращает `{"ok":true,"ts":<ms>}`.
- server/: GET /api/client/config выдаёт валидный vless:// URL (проверено curl).
- server/: .env загружается из корня репо (robust cwd discovery в config.ts).
- server/: fastify 5.x, cors 10.x, npm audit — 0 vulnerabilities.
- .env с реальными секретами сгенерирован (PROXY_SECRET, EXIT_UUID, PLAYER_SIGN_SECRET).


## 🚧 In progress

- (nothing)

## ⏭️ Next up

1. Пуш в приватный GitHub (`gh repo create ... --private --push`).
2. Exit-нода: VPS + DNS + `docker compose up` в exit/.
3. Edge-нода: VPS + DNS + Caddy + Fastify.
4. Сквозная проверка через v2rayN/Hiddify → ifconfig.me.
5. NekoBox форк (client/).

## 🐛 Known issues

- GAME_HOST=game.example.com в .env — плейсхолдер, нужен реальный домен.
- EXIT_HOST=exit1.example.org — плейсхолдер, exit-нода ещё не поднята.

## ❓ Open questions

- WS only for v0.1, or go straight to XHTTP?
- One shared UUID on exit, or per-user UUIDs for MVP?
