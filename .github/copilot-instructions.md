# Copilot instructions

Follow [AGENTS.md](../AGENTS.md). It is the source of truth.

## Golden rules (CI enforces)

1. No data-plane proxy code in `server/src/`.
2. No hardcoded secrets. Read from env.
3. Never disable TLS verification.
4. Never log `PROXY_SECRET`, `EXIT_UUID`, or `Authorization`.

## Task handoff

Before starting: read `docs/DECISIONS.md` and `docs/STATE.md`.
After finishing: update `docs/STATE.md`.
If touching data plane: write an ADR first.
