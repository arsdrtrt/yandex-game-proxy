.PHONY: help install dev build typecheck test clean git-init git-push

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
