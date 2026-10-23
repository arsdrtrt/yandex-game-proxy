# Conventions

## Commits (Conventional Commits)

    type(scope): subject

Types: feat, fix, chore, docs, refactor, test, ci, perf, build.

## Branches

- `main` — always deployable.
- `feat/<slug>` — features.
- `adr/<slug>` — must also update docs/DECISIONS.md.

## TypeScript (server/)

- `strict: true`, no `any` in committed code.
- Prefer `node:` prefixed imports.
- Config in `src/config.ts`; no `process.env` reads elsewhere.
- Routes in `src/routes/`.

## Secrets

- Only in `.env` (gitignored). `.env.example` is the documented shape.
- Never echo secrets in logs.
- CI scans for hardcoded secrets.

## Testing

- Unit: `server/test/*.test.ts`, `tsx --test`.
- Every PR must pass `make typecheck && make test`.
