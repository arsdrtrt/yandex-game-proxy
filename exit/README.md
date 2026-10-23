# exit/

Exit node. Receives WSS from edge, parses VLESS, sends via freedom.

## Setup

1. Point DNS `exit1.example.org` → this VPS.
2. Replace `PLACEHOLDER-UUID` in `xray.json` with `EXIT_UUID` from `.env`.
3. Run:

       echo "EXIT_HOST=exit1.example.org" > .env
       docker compose up -d

4. Verify:

       curl -sI https://exit1.example.org/ws    # 404
       curl -sI https://exit1.example.org/foo   # 404

Edge must reach `exit1.example.org:443`. If not, edge returns 502.

## Multiple exits

Repeat on exit2, exit3. Then set in edge:

    EXIT_URLS="wss://exit1.example.org/ws wss://exit2.example.org/ws wss://exit3.example.org/ws"
