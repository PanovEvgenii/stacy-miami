# Stacy landing

Статичный одностраничный сайт для GitHub Pages: открыл `index.html`, поменял ссылки/фото/тексты и залил в репозиторий.

## Что где менять

- `index.html` — базовая разметка страницы.
- `styles.css` — внешний вид, размеры кнопок, фон, анимация.
- `script.js` — ссылки, age-gate, мультиязык и счетчик.
- `assets/background.jpg` — фоновое фото.
- `assets/fanvue.jpg` — фото для кнопки Fanvue.
- `assets/telegram.jpg` — фото для кнопки Telegram.

## Ссылки

В `script.js` вверху:

```js
const FANVUE_URL = "https://www.fanvue.com/stacy_miami/fv-3";
const TELEGRAM_URL = "https://t.me/+sWIekAl0YBMxNWVh";
```

## Мультиязык

Язык выбирается автоматически по языку браузера. Сейчас есть `ru`, `en`, `es`, `de`, `fr`. Тексты лежат в объекте `translations` в `script.js`.

## Счетчик

На опубликованном сайте счетчик использует бесплатный внешний API `visitor.6developer.com`. Для локального предпросмотра работает fallback через `localStorage`.

Сброс идет по месяцам в таймзоне `Europe/Moscow`: на новый месяц создается новый ключ счетчика, а открытая вкладка в 00:00 по Москве показывает `0`.

## GitHub Pages

1. Создай публичный репозиторий на GitHub.
2. Загрузи в него эти файлы.
3. Открой `Settings` -> `Pages`.
4. В `Build and deployment` выбери `Deploy from a branch`.
5. Выбери ветку `main` и папку `/root`.
6. Сохрани. Через минуту GitHub даст ссылку на сайт.
