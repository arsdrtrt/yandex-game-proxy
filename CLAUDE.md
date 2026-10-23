# Claude entry point

Follow [AGENTS.md](./AGENTS.md). It is the source of truth.

## Task handoff

1. Read `AGENTS.md` fully.
2. Read `docs/DECISIONS.md`.
3. Read `docs/STATE.md`.
4. If touching data plane: write ADR in `docs/DECISIONS.md` first.
5. After: update `docs/STATE.md`.

## Golden rules (CI enforces)

- No data-plane proxy code in `server/src/`.
- No hardcoded secrets.
- Never disable TLS verification.
- Never log secrets.

Full details: [AGENTS.md](./AGENTS.md).
