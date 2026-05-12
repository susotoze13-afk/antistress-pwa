# Antistress PWA — CLAUDE.md

## Команды

### Запуск (dev)
docker compose up              # Все сервисы локально
docker compose up pwa          # Только PWA (порт 5173)
docker compose up bot          # Только Telegram-бот (polling)

### Тесты
cd pwa && npx vitest           # Unit-тесты фронтенда
cd bot && npx vitest           # Unit-тесты бота
cd pwa && npx playwright test  # E2E-тесты

### Сборка
cd pwa && npm run build        # pwa/dist/
cd bot && npm run build        # bot/dist/

### Миграции БД
npx supabase db push           # Применить новые миграции
npx supabase db reset          # Сброс + все миграции + seed.sql
npx supabase migration new <name>

### Линтинг
cd pwa && npm run lint
cd bot && npm run lint

### Supabase локально
npx supabase start
npx supabase stop

## Переменные окружения (обязательные)

- `SUPABASE_URL` — URL Supabase
- `SUPABASE_ANON_KEY` — публичный ключ (безопасен для фронтенда)
- `SUPABASE_SERVICE_ROLE_KEY` — приватный ключ (только бот, никогда во фронтенд)
- `DATABASE_URL` — прямое подключение к PostgreSQL
- `TELEGRAM_BOT_TOKEN` — токен от @BotFather
- `TELEGRAM_BOT_SECRET` — секрет webhook
- `TELEGRAM_LOGIN_BOT_USERNAME` — username бота для Login Widget
- `VITE_SUPABASE_URL` — Supabase URL для PWA
- `VITE_SUPABASE_ANON_KEY` — anon key для PWA
- `VITE_TELEGRAM_BOT_USERNAME` — username бота для PWA
- `VITE_AUTH_MOCK` — (только dev) `true` = автологин с тестовым UUID, не требует Telegram Bot
- `VITE_SKIP_TELEGRAM` — (только dev) `true` = пропустить Telegram Login Widget
- `VAPID_PUBLIC_KEY` — публичный VAPID ключ для Web Push уведомлений
- `VAPID_PRIVATE_KEY` — приватный VAPID ключ (только бэкенд/бот)

## Структура проекта

Монорепозиторий: `pwa/` (React + Vite PWA), `bot/` (Telegraf), `supabase/` (миграции и Edge Functions). Supabase — единственный бэкенд для PWA через `@supabase/supabase-js` с Row Level Security. Бот работает независимо через service-role ключ. Health-данные (`health_records`, `diary_entries`, `checkins`) хранятся отдельно от `user_identities` для 152-ФЗ / GDPR.

## Частые задачи

### Добавить новый API эндпоинт
1. RLS-политика → `supabase/migrations/YYYYMMDD_policy_name.sql`
2. Если нужна логика → Edge Function в `supabase/functions/<name>/index.ts`
3. Типизированный метод в `pwa/src/api/<module>.api.ts`
4. Хук TanStack Query в `pwa/src/hooks/use<Feature>.ts`

### Добавить миграцию БД
1. `npx supabase migration new <описание>`
2. SQL в `supabase/migrations/YYYYMMDD_<name>.sql`
3. `npx supabase db push`
4. Проверить в Supabase Studio (порт 3000)

### Запустить один тест
cd pwa && npx vitest run src/utils/crisis-keywords.test.ts
cd bot && npx vitest run src/services/crisis.service.test.ts
cd pwa && npx playwright test tests/sos-flow.spec.ts

### Добавить новую технику SOS
1. Запись в `supabase/seed.sql`
2. Обновить `pwa/src/sw/sos-cache.ts`
3. Проверить размер SW-кеша ≤ 3 MB
