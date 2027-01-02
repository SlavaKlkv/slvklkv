SHELL := /bin/bash
ROOT_DIR := $(CURDIR)

BASE_COMPOSE := environments/docker/base/docker-compose.yml
DEV_COMPOSE := environments/docker/dev/docker-compose.yml
TEST_COMPOSE := environments/docker/test/docker-compose.yml
PROD_COMPOSE := environments/docker/prod/docker-compose.yml

DEV_ENV := environments/docker/dev/.env
TEST_ENV := environments/docker/test/.env
PROD_ENV := environments/docker/prod/.env
HOST_ENV := environments/host/.env

DC_DEV := docker compose --project-directory $(ROOT_DIR) --env-file $(DEV_ENV) -f $(BASE_COMPOSE) -f $(DEV_COMPOSE)
DC_TEST := docker compose --project-directory $(ROOT_DIR) --env-file $(TEST_ENV) -f $(BASE_COMPOSE) -f $(TEST_COMPOSE)
DC_PROD := docker compose --project-directory $(ROOT_DIR) --env-file $(PROD_ENV) -f $(BASE_COMPOSE) -f $(PROD_COMPOSE)

DEPLOY_HOST ?= hstns-nyc
DEPLOY_PATH ?= /var/www/slvklkv

.PHONY: env-init dev dev-watch dev-down dev-restart dev-rebuild dev-ps dev-logs test prod prod-down prod-ps deploy

env-init:
	@for f in $(DEV_ENV) $(TEST_ENV) $(PROD_ENV) $(HOST_ENV); do \
		if [ ! -f "$$f" ]; then cp "$$f.example" "$$f" && echo "Created $$f"; fi; \
	done

dev: env-init
	$(DC_DEV) up --watch

dev-watch: env-init
	$(DC_DEV) watch

dev-down: env-init
	$(DC_DEV) down

dev-restart: env-init
	$(DC_DEV) up --watch --force-recreate --no-build

dev-rebuild: env-init
	$(DC_DEV) up --watch --build

dev-ps: env-init
	$(DC_DEV) ps

dev-logs: env-init
	$(DC_DEV) logs -f

test: env-init
	$(DC_TEST) run --rm --build web

prod: env-init
	$(DC_PROD) up -d --build

prod-down: env-init
	$(DC_PROD) down

prod-ps: env-init
	$(DC_PROD) ps

deploy: env-init
	$(DC_PROD) build web
	@cid=$$(docker create slvklkv-prod-web:latest) && \
		rm -rf dist && \
		docker cp "$$cid:/usr/share/nginx/html" dist && \
		docker rm "$$cid" >/dev/null
	ssh $(DEPLOY_HOST) "mkdir -p $(DEPLOY_PATH)"
	rsync -az --delete dist/ $(DEPLOY_HOST):$(DEPLOY_PATH)/
	@echo "Deployed dist/ to $(DEPLOY_HOST):$(DEPLOY_PATH)"
