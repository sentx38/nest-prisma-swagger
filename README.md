# NestJS Prisma CRUD API

## Описание

Это REST API, созданное с использованием [NestJS](https://nestjs.com/), современного фреймворка на Node.js для разработки масштабируемых серверных приложений. Проект реализует CRUD операции (создание, получение, обновление, удаление) для сущности `User` с использованием Prisma ORM и PostgreSQL в качестве базы данных. API документировано с помощью Swagger, доступного по адресу `/api`.

**Особенности:**
- **Таблица `User`**: Поля `id` (уникальный идентификатор, автоинкремент), `name` (имя, строка), `email` (уникальный email).
- **CRUD операции**: Получение всех пользователей, получение пользователя по ID, создание, обновление и удаление пользователя.
- **Swagger UI**: Интерактивная документация API.
- **Валидация**: Используется `class-validator` для проверки входных данных.

## Требования

Для запуска проекта необходимо:
- [Node.js](https://nodejs.org/) (версия 16 или выше).
- [npm](https://www.npmjs.com/) (устанавливается вместе с Node.js).
- [Docker](https://www.docker.com/) (для запуска PostgreSQL).

## Установка и настройка

1. **Клонируйте репозиторий** (если используете Git):
   ```bash
   git clone <ссылка_на_репозиторий>
   cd nest-prisma-crud
   ```

2. **Установите зависимости**:
   ```bash
   npm install
   ```

3. **Настройте PostgreSQL**:
    - Убедитесь, что файл `docker-compose.yml` присутствует в корне проекта и содержит:
      ```yaml
      services:
        db:
          container_name: postgres
          image: postgres:17
          restart: always
          environment:
            - POSTGRES_USER=${POSTGRES_USER}
            - POSTGRES_PASSWORD=${POSTGRES_PASSWORD}
            - POSTGRES_DB=${POSTGRES_DB}
          ports:
            - 5433:5432
          volumes:
            - postgres_data:/var/lib/postgresql/data
      volumes:
        postgres_data:
      ```
    - Запустите контейнер PostgreSQL:
      ```bash
      docker-compose up -d
      ```
    - Проверьте логи для подтверждения запуска:
      ```bash
      docker-compose logs
      ```

4. **Настройте файл `.env`**:
    - Создайте файл `.env` в корне проекта и добавьте следующие переменные:
      ```env
      POSTGRES_USER=postgres
      POSTGRES_PASSWORD=029132561d
      POSTGRES_HOST=localhost
      POSTGRES_PORT=5433
      POSTGRES_DB=full-authorization
      DATABASE_URL=postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@${POSTGRES_HOST}:${POSTGRES_PORT}/${POSTGRES_DB}?schema=public
      ```
    - Убедитесь, что `POSTGRES_PORT` соответствует порту, указанному в `docker-compose.yml` (в вашем случае `5433`).

5. **Инициализируйте Prisma и примените миграции**:
    - Сгенерируйте Prisma Client:
      ```bash
      npx prisma generate
      ```
    - Примените миграции для создания таблицы `User` в базе данных `full-authorization`:
      ```bash
      npx prisma migrate dev --name init
      ```

6. **Запустите проект**:
    - Запустите приложение в режиме разработки:
      ```bash
      npm run start:dev
      ```
    - Приложение будет доступно по адресу: `http://localhost:3000`.

7. **Проверьте Swagger UI**:
    - Документация API доступна по адресу: `http://localhost:3000/api`.

## Маршруты API

API предоставляет следующие маршруты для управления пользователями. Все маршруты находятся под префиксом `/user` и задокументированы в Swagger UI (`/api`).

## Зависимости

Основные зависимости проекта (указаны в `package.json`):
- `@nestjs/core`, `@nestjs/common`, `@nestjs/platform-express` — ядро NestJS.
- `@prisma/client`, `prisma` — для работы с базой данных.
- `class-validator`, `class-transformer` — для валидации входных данных.
- `@nestjs/swagger` — для документации API.
- `reflect-metadata`, `rxjs` — дополнительные зависимости NestJS.

Для установки всех зависимостей выполните:
```bash
npm install
```

## Структура проекта

```
nest-prisma-crud/
├── prisma/
│   └── schema.prisma
├── src/
│   ├── prisma/
│   │   ├── prisma.module.ts
│   │   └── prisma.service.ts
│   ├── user/
│   │   ├── dto/
│   │   │   ├── create-user.dto.ts
│   │   │   └── update-user.dto.ts
│   │   ├── user.controller.ts
│   │   ├── user.module.ts
│   │   └── user.service.ts
│   ├── app.module.ts
│   └── main.ts
├── .env
├── docker-compose.yml
├── package.json
└── README.md
```