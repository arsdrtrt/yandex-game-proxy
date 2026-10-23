# Project state

_Last updated: 2026-01-01 by bootstrap.sh_



## ✅ Works

- Bootstrap выполнен, репо инициализировано (main).
- server/: typecheck проходит, 4/4 теста проходят.
- server/: GET /healthz возвращает `{"ok":true,"ts":<ms>}`.
- server/: GET /api/client/config выдаёт валидный vless:// URL (проверено curl).
- server/: .env загружается из корня репо (robust cwd discovery в config.ts).
- server/: fastify 5.x, cors 10.x, npm audit — 0 vulnerabilities.
- server/: `npm start` → `dist/src/index.js` (соответствует tsconfig rootDir).
- server/: `npm test` → `tsx --test test/*.test.ts` (оболочка раскрывает глоб, CI-совместимо).
- CI: server + boundaries + infra зелёные на main; commitlint на PR.
- .env с реальными секретами сгенерирован (PROXY_SECRET, EXIT_UUID, PLAYER_SIGN_SECRET).
- **Локальный сквозной туннель работает**: curl через socks5 → vless → edge → exit → xray → ifconfig.me.
- `docker compose up` поднимает 4 сервиса (server, edge, exit, xray) без ручных шагов.
- `make tunnel-up` / `tunnel-status` / `local-url` — рабочие.
- `make tunnel-config` генерирует `exit/xray.generated.json` из `.env`.
- Bootstrap выполнен, репо инициализировано.
- server/: typecheck + 4/4 tests + audit 0 + работает через edge.
- **Локальный сквозной туннель доказан:**
  - `curl -x socks5h://127.0.0.1:1080 https://ifconfig.me` → реальный IP
  - `docker compose stop xray` → curl падает (туннель не работает)
  - `docker compose start xray` → curl возвращает IP (через туннель)
  - Логи edge: `status:101`, `size:5060` для `/tunnel/<SECRET>`
- `make tunnel-up` / `tunnel-config` / `tunnel-status` / `local-url` — работают.
- Вся цепочка в Docker: 4 контейнера (server, edge, exit, xray).


## 🚧 In progress

- (nothing)

## ⏭️ Next up

1. VPS: exit-нода (Hetzner/DigitalOcean), реальный домен, Let's Encrypt.
2. VPS: edge-нода, реальный домен, `wss://`.
3. Сквозной тест с реального устройства (не localhost).
4. NekoBox форк с предустановленным профилем.
## 🐛 Known issues
- GAME_HOST/EXIT_HOST — плейсхолдеры; нужны реальные домены для VPS.
- Локальный тест без TLS (`security=none`); на VPS — `security=tls` через Caddy.
- GAME_HOST/EXIT_HOST — плейсхолдеры, нужны реальные домены для VPS.
- Локальный тест без TLS (`security=none`).
- На macOS локальный тест иногда флапает (Docker Desktop), на Linux VPS не будет.
- Нет тестов на `/api/client/config` с реальным `requireSignature=true` (но они есть с `false`).
- NekoBox-форк не начат.

## 🐛 Known issues

- GAME_HOST=game.example.com в .env — плейсхолдер, нужен реальный домен.
- EXIT_HOST=exit1.example.org — плейсхолдер, exit-нода ещё не поднята.
- Нет теста на GET /api/client/config (только health + auth).
