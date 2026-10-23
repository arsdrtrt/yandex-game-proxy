.PHONY: help install dev build typecheck test clean git-init git-push \
        tunnel-config tunnel-up tunnel-down tunnel-logs tunnel-status local-url

# ─── Server ────────────────────────────────────────────────────────
help:
	@echo "Beacon Tunnel commands:"
	@echo "  make install     Install server deps"
	@echo "  make dev         Run server in watch mode"
	@echo "  make build       Build server to dist/"
	@echo "  make typecheck   TypeScript typecheck (no emit)"
	@echo "  make test        Run tests"
	@echo "  make clean       Remove build artifacts"
	@echo "  make git-init    git init + first commit"
	@echo "  make git-push    git push -u origin main"
	@echo ""
	@echo "  Tunnel (local docker stack):"
	@echo "  make tunnel-up       Build + start server/edge/exit/xray"
	@echo "  make tunnel-down     Stop all"
	@echo "  make tunnel-logs     Tail logs"
	@echo "  make tunnel-status   Show container status"
	@echo "  make local-url       Print vless:// URL for v2rayN"

install:
	cd server && npm install

dev:
	cd server && npm run dev

build:
	cd server && npm run build

typecheck:
	cd server && npm run typecheck

test:
	cd server && npm run test

clean:
	rm -rf server/dist server/node_modules

git-init:
	git init -b main
	git add -A
	git commit -m "chore: initial bootstrap"

git-push:
	git push -u origin main

# ─── Tunnel (local docker) ─────────────────────────────────────────
tunnel-config:
	@EXIT_UUID=$$(grep '^EXIT_UUID=' .env | cut -d= -f2) && \
	 test -n "$$EXIT_UUID" || { echo "❌ EXIT_UUID not set in .env"; exit 1; } && \
	 sed "s/PLACEHOLDER-UUID/$$EXIT_UUID/" exit/xray.local.json > exit/xray.generated.json && \
	 echo "✅ exit/xray.generated.json ready"

tunnel-up: tunnel-config
	docker compose up -d --build

tunnel-down:
	docker compose down

tunnel-logs:
	docker compose logs -f --tail=100

tunnel-status:
	@docker compose ps
	@echo ""
	@echo "Endpoints:"
	@echo "  Fastify direct:   http://localhost:3000/healthz"
	@echo "  Edge (via Caddy): http://localhost:8443/healthz"
	@echo "  Exit direct:      http://localhost:8080/ws  (404 expected)"
	@echo "  Tunnel:           ws://localhost:8443/tunnel/<PROXY_SECRET>"

local-url:
	@EXIT_UUID=$$(grep '^EXIT_UUID=' .env | cut -d= -f2); \
	 PROXY_SECRET=$$(grep '^PROXY_SECRET=' .env | cut -d= -f2); \
	 echo "vless://$$EXIT_UUID@localhost:8443?encryption=none&security=none&type=ws&host=localhost&path=%2Ftunnel%2F$$PROXY_SECRET&hash=Beacon-Local"