# Product B — Yandex Games iframe integration

## Why iframe, not ZIP

Yandex Games supports two integration modes:

| Mode | CSP | Server-side control |
|---|---|---|
| **ZIP upload** | Injected by Yandex into our `index.html`. Cannot be changed. | ❌ |
| **iframe** (recommended) | Set by **us** on our own domain. | ✅ |

We need iframe mode so we can specify:
Content-Security-Policy:
connect-src 'self' https://game.example.com wss://game.example.com;

This allows the game's JS to open WSS connections to our edge server. With ZIP
mode, Yandex's default CSP would block that.

## Requirements from Yandex

- iframe integration needs **explicit approval** from support before launch.
- Request must justify the external host (game logic, API, multiplayer, etc.).
- Yandex rejects games that load "significant part" of resources (scripts,
  graphics) from external servers. Our case is different: the game itself is
  self-contained; only the WebSocket tunnel uses an external host.

## What we ask support for

A template request (send via Yandex Games developer console → support):

> Здравствуйте.
>
> Игра "<Название>" использует собственную серверную инфраструктуру для
> [мультиплеера / сохранения прогресса / API]. Просим одобрить iframe-
> интеграцию, чтобы иметь возможность задать Content-Security-Policy на
> нашем домене и разрешить подключение к серверу <game.example.com>.
>
> С внешнего хоста загружаются только API-ответы и WebSocket-соединение
> для игровой логики. Все ресурсы игры (скрипты, графика, звуки) хостятся
> на серверах Яндекс Игр / нашего статического CDN.
>
> Домен: <game.example.com>
> Назначение: API и realtime-соединение для игровой логики.

## Game-side protocol (browser extension ↔ game)

The extension talks to the game via `window.postMessage`. The game JS
forwards frames to the server over WebSocket.
┌──────────────┐ postMessage ┌──────────────┐ WebSocket ┌──────────┐
│ Extension │◀───────────────▶│ Game (in │◀─────────────▶│ Edge │
│ (content │ │ iframe on │ │ Caddy │
│ script) │ │ yandex.ru) │ │ │
└──────────────┘ └──────────────┘ └──────────┘

Protocol (JSON over postMessage):
- `{type: "beacon:hello", version: 1}`
- `{type: "beacon:frame", seq: N, payload: "<base64>"}` — both directions.
- `{type: "beacon:error", code, message}`

The extension intercepts requests via `chrome.webRequest` (or a
`chrome.declarativeNetRequest` rule set) and forwards them as `beacon:frame`
messages. Responses come back the same way.

## Not in scope for Product B

- System-wide traffic (that's Product A).
- Non-browser apps.
- Bypassing extension's own request interception limits (documented in browser
  APIs).