# MoneyNote — облік особистих фінансів

Курсова робота з дисципліни «Розробка вебдодатків за допомогою фреймворків».
Пісковець Данііл, група ІПЗ-113К.

SPA на React + Redux Toolkit: додавання доходів і витрат, фільтрація за типом, категорією та датою,
статистика у вигляді діаграм (Chart.js), збереження даних у LocalStorage.

## Запуск

    npm install
    npm run dev       # http://localhost:5173

## Збірка

    npm run build     # папка dist

## Технології
React 19, Redux Toolkit, React Router, Chart.js + react-chartjs-2, Vite.

Для Netlify: команда збірки `npm run build`, папка публікації `dist`
(файл `public/_redirects` потрібен, щоб працювали прямі посилання на сторінки).
