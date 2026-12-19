.PHONY: install dev build start lint lint-fix test test-coverage

install:
	npm install

dev:
	npm run dev

build:
	npm run build

start:
	npx start-server -s ./dist

lint:
	npm run lint

lint-fix:
	npm run lint-fix

test:
	npx vitest run

test-coverage:
	npx vitest run --coverage
