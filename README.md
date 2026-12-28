# GA-DEV

Лендинг-портфолио студии GA-DEV. Приложение: React, Vite, TypeScript, Tailwind, Framer Motion. Домен: [fl-app.ru](https://fl-app.ru).

## Разработка

```bash
cd website
npm install
npm run dev
```

Форма заявки локально ходит на `/api/lead`. Для реальной отправки в Telegram задайте переменные из `.env.example` в окружении процесса Vite.

## Сборка

```bash
cd website
npm run build
```

## Деплой на Vercel

Корень репозитория, сборка `npm run build`, вывод `website/dist`.

Обязательные Environment Variables:

- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`

Без них форма вернёт ошибку 503 и не отправит заявку.

**Важно:** в старом репозитории `ga-dev-portfolio` токен бота лежал в открытом виде. Его нужно отозвать в BotFather и выпустить новый — в этот репозиторий токен не копировался.

## Кейсы

Тексты кейсов собраны по материалам портфолио и публичным репозиториям GitHub. Если у проекта есть живой homepage, в карточке есть ссылка.
