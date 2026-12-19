# Чат (Slack)

[![hexlet-check](https://github.com/pashathelooser/react-urfu-project-12/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/pashathelooser/react-urfu-project-12/actions)

Напишите real-time приложение на React, используя AJAX, REST, websockets, React (с хуками) + Zustand + TanStack Query + @mantine/form

Учебный проект Хекслета: https://ru.hexlet.io/
Как это должно работать: https://files.hexlet.app/a/ose685


## Стек

- React (хуки), Vite
- Zustand + TanStack Query + @mantine/form + Mantine
- Socket.IO (websocket), REST API
- i18next (локаль ru)
- @hexlet/chat-server (серверная часть: статика + API + сокеты)
- leo-profanity (фильтрация нецензурных слов)

## Установка

```bash
git clone https://github.com/pashathelooser/react-urfu-project-12.git
cd react-urfu-project-12
make install
```

Переменные окружения:

- `VITE_SENTRY_DSN` — DSN коллектора ошибок (Sentry-совместимый SDK; подходит и Bugsink). Без неё сборка ошибок отключена.

## Использование

Задеплоенное приложение: https://react-urfu-project-12-813k.onrender.com

Тестовый пользователь: `admin` / `admin`.

Локальный запуск:

```bash
make build   # собрать фронтенд в dist
make start   # запустить сервер со статикой и API на порту 5001
```

или режим разработки с проксированием API на сервер:

```bash
make dev
```

---

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.
