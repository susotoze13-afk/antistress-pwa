# Antistress PWA

Бесплатное open-source приложение для управления тревогой и стрессом. Работает как Progressive Web App прямо в браузере — без регистрации по email и пароля, только Telegram-авторизация. Дневник мыслей хранится с клиентским шифрованием, данные соответствуют требованиям 152-ФЗ и GDPR.

## Возможности

- Авторизация через Telegram — без паролей
- Ежедневный чек-ин: трекер настроения и самочувствия
- ABC-дневник мыслей с когнитивным рефреймингом
- SOS-режим: техники быстрого снятия тревоги (работают офлайн, кешируются в Service Worker)
- Еженедельный отчёт с SVG-графиком настроения
- Экспорт дневника в PDF прямо на устройстве (клиентская генерация)
- Онбординг с PHQ-9 скринингом и маршрутизацией к кризисным ресурсам
- Telegram-бот: команда /SOS, кризисный middleware, push-уведомления
- Row Level Security — каждый пользователь видит только свои данные
- Offline-first: Service Worker + Workbox

## Технологический стек

- **Фронтенд:** React 19, TypeScript, Vite 8, TanStack Router, TanStack Query, Zustand, Tailwind CSS, Framer Motion, vite-plugin-pwa
- **Бэкенд:** Supabase (PostgREST v12), PostgreSQL 15, Edge Functions
- **Telegram-бот:** Node.js, Telegraf 4, TypeScript
- **Тесты:** Vitest, Playwright, Testing Library
- **Контейнеризация:** Docker + Docker Compose
- **CI:** GitHub Actions (lint, unit tests, build, E2E)

## Требования

- Node.js 20+
- Docker и Docker Compose (рекомендуется для локального запуска)
- Telegram-бот (токен от [@BotFather](https://t.me/BotFather))
- Git

## Быстрый старт

### Клонирование репозитория

```bash
git clone https://github.com/RobITgood/antistress-pwa.git
cd antistress-pwa
```

### Настройка переменных окружения

```bash
cp .env.example .env
# Открой .env и заполни реальными значениями
```

### Запуск с Docker (рекомендуется)

```bash
docker compose up -d
```

Сервисы будут доступны:

| Сервис | Адрес |
|--------|-------|
| PWA (фронтенд) | `http://localhost:5173` |
| PostgREST API | `http://localhost:3000` |
| Telegram-бот | polling (нет HTTP-порта) |
| PostgreSQL | `localhost:5432` |

### Запуск без Docker

Установи зависимости монорепозитория:

```bash
npm install
```

#### Фронтенд (PWA)

```bash
cd pwa
npm run dev
# http://localhost:5173
```

#### Telegram-бот

```bash
cd bot
npm run dev
```

> При локальной разработке без Telegram установи в `.env`:
> `VITE_AUTH_MOCK=true` и `VITE_SKIP_TELEGRAM=true` — автологин с тестовым UUID.

## Конфигурация

| Переменная | Описание | Пример |
| ---------- | -------- | ------ |
| `SUPABASE_URL` | URL Supabase (или локального PostgREST) | `http://localhost:8000` |
| `SUPABASE_ANON_KEY` | Публичный anon-ключ Supabase | `your-anon-key` |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role ключ (только бот, не фронтенд) | `your-service-role-key` |
| `DATABASE_URL` | Строка подключения к PostgreSQL | `postgresql://postgres:postgres@localhost:5432/postgres` |
| `TELEGRAM_BOT_TOKEN` | Токен бота от @BotFather | `123456:ABC-DEF...` |
| `TELEGRAM_BOT_SECRET` | Секрет для Webhook верификации | `random-32-char-string` |
| `TELEGRAM_LOGIN_BOT_USERNAME` | Username бота (без @) | `mystress_bot` |
| `VITE_SUPABASE_URL` | Supabase URL для PWA (фронтенд) | `http://localhost:8000` |
| `VITE_SUPABASE_ANON_KEY` | Anon-ключ для PWA | `your-anon-key` |
| `VITE_TELEGRAM_BOT_USERNAME` | Username бота для PWA | `mystress_bot` |
| `VAPID_PUBLIC_KEY` | Публичный VAPID ключ (Web Push) | `your-vapid-public-key` |
| `VAPID_PRIVATE_KEY` | Приватный VAPID ключ (только бэкенд) | `your-vapid-private-key` |
| `VITE_AUTH_MOCK` | Dev-режим: автологин без Telegram | `true` |
| `VITE_SKIP_TELEGRAM` | Dev-режим: пропустить Login Widget | `true` |
| `POSTGRES_PASSWORD` | Пароль PostgreSQL | `postgres` |
| `PGRST_JWT_SECRET` | JWT-секрет PostgREST (минимум 32 символа) | `super-secret-jwt-token-with-at-least-32-characters` |

## Разработка

### Структура проекта

```
antistress-pwa/
├── pwa/                  # Фронтенд — React + Vite PWA
│   ├── src/
│   │   ├── api/          # Методы Supabase (typesafe)
│   │   ├── components/   # UI-компоненты
│   │   ├── hooks/        # TanStack Query хуки
│   │   ├── pages/        # Страницы (чек-ин, дневник, SOS, отчёт, настройки)
│   │   ├── store/        # Zustand стор
│   │   └── utils/        # Утилиты (шифрование, кризисные ключевые слова)
│   └── tests/            # Playwright E2E тесты
├── bot/                  # Telegram-бот — Telegraf + TypeScript
│   └── src/
│       ├── commands/     # Команды /start, /sos
│       ├── middleware/   # Кризисный middleware
│       └── services/     # Сервисы (кризис, пуш-уведомления)
├── supabase/
│   ├── migrations/       # SQL-миграции (PostgreSQL)
│   └── seed.sql          # Начальные данные (техники SOS)
├── docker-compose.yml    # Локальная разработка
├── docker-compose.prod.yml
├── .env.example          # Шаблон переменных окружения
└── package.json          # Монорепозиторий (npm workspaces)
```

### Запуск тестов

```bash
# Все тесты
npm test

# Unit-тесты фронтенда
cd pwa && npx vitest

# Unit-тесты бота
cd bot && npx vitest

# E2E тесты (Playwright)
cd pwa && npx playwright test

# Один конкретный тест
cd pwa && npx vitest run src/utils/crisis-keywords.test.ts
cd pwa && npx playwright test tests/sos-flow.spec.ts
```

### Миграции базы данных

```bash
# Применить новые миграции
npx supabase db push

# Сброс БД и применение всех миграций + seed
npx supabase db reset

# Создать новую миграцию
npx supabase migration new <название>
```

### Генерация VAPID-ключей (Web Push)

```bash
npx web-push generate-vapid-keys
# Скопируй Public Key -> VAPID_PUBLIC_KEY
# Скопируй Private Key -> VAPID_PRIVATE_KEY
```

## Вклад в проект

1. Форкни репозиторий
2. Создай ветку для функции (`git checkout -b feature/amazing-feature`)
3. Зафиксируй изменения (`git commit -m 'feat: add amazing feature'`)
4. Отправь ветку (`git push origin feature/amazing-feature`)
5. Открой Pull Request

## Лицензия

MIT License — см. файл [LICENSE](LICENSE)

## Создано с помощью

[AI-RobITgood](https://github.com/RobITgood) — агентная система для создания open-source альтернатив платным сервисам.
