# slvklkv

Личный сайт-портфолио Вячеслава Куликова — **Fullstack-разработчик**.

**Постоянная ссылка:** [slvklkv.com](https://slvklkv.com)  
**Локальная разработка (DEV):** [http://localhost:5173](http://localhost:5173)

- **Стек:** Vite, React 19, TypeScript, Vitest, Nginx, Docker Compose (DEV / TEST / PROD).
- **Визуальная система:** монохромная палитра с семантическими CSS-токенами, переключение темы (`dark` / `light` / `system`) без вспышки при загрузке, SVG-логотип.
- **Контент:** опыт работы (Enterprise Docs Assistant, AI Automation Platform), избранные репозитории GitHub с фильтрацией по категориям, матрица навыков, образование и контакты.

## Окружения Docker

| Окружение | Compose-файлы | Env-файл | Порт по умолчанию | Назначение |
| --- | --- | --- | --- | --- |
| **DEV** | `base` + `environments/docker/dev/docker-compose.yml` | `environments/docker/dev/.env` | `5173` | Vite HMR + Compose Watch |
| **TEST** | `base` + `environments/docker/test/docker-compose.yml` | `environments/docker/test/.env` | — | Изолированный прогон `typecheck`, `vitest`, `build` |
| **PROD** | `base` + `environments/docker/prod/docker-compose.yml` | `environments/docker/prod/.env` | `8088` | Lean-образ `nginx:1.27-alpine` с gzip и `/healthz` |

## Быстрый старт

Инициализация локальных `.env` из шаблонов:

```bash
make env-init
```

Запуск DEV-окружения с Compose Watch (HMR):

```bash
make dev-watch
```

Запуск проверок и тестов в изолированном TEST-контейнере:

```bash
make test
```

Локальный запуск production-образа:

```bash
make prod
```

Деплой статической сборки на `hstns-nyc`:

```bash
make deploy
```

## Когда нужен restart, а когда rebuild в DEV

| Изменение | Действие |
| --- | --- |
| Правки в `src/`, `public/`, `index.html` | Ничего — Compose Watch синхронизирует файлы, Vite применяет HMR |
| Правки в `vite.config.ts` | Ничего — `sync+restart` перезапустит контейнер |
| Изменение `environments/docker/dev/.env` | `make dev-restart` (пересоздание без пересборки) |
| Изменение `package.json` или `Dockerfile` | Автоматический `rebuild` в Watch или `make dev-rebuild` |
| Изменение compose-файлов | `make dev-down && make dev` |
