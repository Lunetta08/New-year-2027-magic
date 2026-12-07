# A Little New Year Magic — 2027

## Что внутри
- Анимированная ёлка, гирлянды, подарки и снег.
- Поздравление с 2027 годом.
- Поле имени.
- Календарь с 30.12.2026 по 16.01.2027 и комментарий.
- Финальная страница.
- Отправка ответов в Telegram через защищённый сервер.

## Запуск локально
1. Установи Node.js 18 или новее.
2. В терминале в этой папке выполни `npm install`.
3. Создай Telegram-бота через `@BotFather` и скопируй токен.
4. Напиши своему боту `/start`, затем узнай свой chat ID (например, через `@userinfobot`).
5. Запусти сервер с переменными окружения:
   - `TELEGRAM_BOT_TOKEN` — токен бота
   - `TELEGRAM_CHAT_ID` — твой Telegram chat ID (уже указан в `.env.example`)
   - `npm start`
6. Открой `http://localhost:3000`.

## Публикация
Загрузи папку проекта в GitHub и создай Web Service на Render (или другой Node.js-хостинг).
Build command: `npm install`
Start command: `npm start`
Добавь `TELEGRAM_BOT_TOKEN` и `TELEGRAM_CHAT_ID` в Environment Variables сервиса.
После деплоя хостинг выдаст публичную HTTPS-ссылку.

ВАЖНО: не вставляй токен Telegram в `index.html`, не публикуй его в GitHub и не отправляй в открытый чат. Токен должен храниться только в Environment Variables на сервере.

## Telegram
Твой chat ID уже добавлен в `.env.example`. Скопируй значения в Environment Variables на Render.
Вставляй токен BotFather только в приватные Environment Variables на хостинге — не в HTML, не в GitHub и не в переписку.
