# MoneyNote — облік особистих фінансів

Курсова робота з дисципліни «Розробка вебдодатків за допомогою фреймворків».
Пісковець Данііл, група ІПЗ-113К.

SPA на React + Redux Toolkit: додавання доходів і витрат, фільтрація за типом, категорією та датою,
статистика у вигляді діаграм (Chart.js), збереження даних у LocalStorage.

## Запуск

    npm install
    npm run dev       # http://localhost:5173/finance-app/

## Збірка

    npm run build     # папка dist

## Технології
React 19, Redux Toolkit, React Router, Chart.js + react-chartjs-2, Vite.

## Сайт

https://thezuti.github.io/finance-app/

Після кожного push у гілку main GitHub Actions збирає проєкт і публікує його на GitHub Pages.
Копія index.html з назвою 404.html потрібна, щоб працювали прямі посилання на сторінки.
