# TechPoint

Учебный интернет-магазин техники (учебная практика, IntexSoft).
Фронтенд: HTML5, CSS3, JavaScript без фреймворков. Бэкенд: Node.js + Express. База данных: MySQL.

## Возможности

- каталог товаров и страница товара (данные берутся из базы);
- корзина: добавление, изменение количества, сумма, очистка (хранится в браузере, localStorage);
- регистрация и вход: пароли хранятся в базе в виде хеша (bcrypt), дата входа сохраняется;
- ссылка в шапке «Войти» меняется на «Выйти (имя)» после входа.

## Структура проекта

```
index.html, catalog.html, product.html,
cart.html, login.html, register.html   страницы сайта
css/                                   стили
js/                                    скрипты страниц
  products-data.js                     получение товаров с сервера (/api/products)
  products-render.js                   вывод карточек товаров
  product.js                           страница товара
  cart.js, cart-page.js                корзина
  auth.js                              регистрация, вход, выход, ссылка в шапке
  register-page.js, login-page.js      формы регистрации и входа
img/                                   изображения
data/products.json                     исходные данные товаров (для первичного заполнения базы)
server/
  schema.sql                           создание базы и таблиц
  db.js                                подключение к MySQL
  seed.js                              перенос товаров из products.json в базу
  server.js                            сервер и API
```

## База данных

База `techpoint`, две таблицы:

| Таблица | Поля |
|---|---|
| products | id, name, category, image, price, rating, description |
| users | id, name, email (уникальный), password (хеш), registeredAt, lastLogin |

## API

| Метод | Адрес | Назначение |
|---|---|---|
| GET | /api/products | список товаров |
| POST | /api/register | регистрация (201 — успех, 409 — email занят, 400 — не все поля) |
| POST | /api/login | вход (401 — неверный email или пароль); возвращает id, name, email |

## Запуск

Нужны Node.js и MySQL (в проекте используется OpenServer, модуль MySQL-8.4).

1. Включить MySQL в OpenServer.
2. Установить пакеты:
   ```
   npm install
   ```
3. Создать базу и таблицы: выполнить `server/schema.sql` (в phpMyAdmin, вкладка SQL).
4. Если MySQL не в OpenServer, поправить параметры подключения в `server/db.js` (host, user, password).
5. Заполнить таблицу товаров:
   ```
   node server/seed.js
   ```
6. Запустить сайт:
   ```
   node server/server.js
   ```
7. Открыть http://localhost:3000. Открывать страницы через Live Server или напрямую файлами нельзя: данные приходят от сервера.

## Планы

Заказы и личный кабинет, поиск и фильтры, админ-панель, отзывы, контактная форма.