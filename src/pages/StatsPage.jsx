import { useSelector } from "react-redux";
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Doughnut, Bar } from "react-chartjs-2";

// реєструємо потрібні елементи Chart.js
ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const COLORS = ["#4e79a7", "#f28e2b", "#e15759", "#76b7b2", "#59a14f", "#edc948", "#b07aa1", "#9c755f"];

const MONTHS = ["Січ", "Лют", "Бер", "Кві", "Тра", "Чер", "Лип", "Сер", "Вер", "Жов", "Лис", "Гру"];

function StatsPage() {
  const transactions = useSelector((state) => state.transactions.items);

  // 1) витрати по категоріях
  const byCategory = {};
  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
    });

  const doughnutData = {
    labels: Object.keys(byCategory),
    datasets: [{ data: Object.values(byCategory), backgroundColor: COLORS }],
  };

  // 2) доходи і витрати по місяцях
  const byMonth = {};
  transactions.forEach((t) => {
    const month = t.date.slice(0, 7); // "2026-11"
    if (!byMonth[month]) byMonth[month] = { income: 0, expense: 0 };
    byMonth[month][t.type] += t.amount;
  });
  const months = Object.keys(byMonth).sort();

  const barData = {
    labels: months.map((m) => MONTHS[Number(m.slice(5)) - 1] + " " + m.slice(0, 4)),
    datasets: [
      { label: "Доходи", data: months.map((m) => byMonth[m].income), backgroundColor: "#59a14f" },
      { label: "Витрати", data: months.map((m) => byMonth[m].expense), backgroundColor: "#e15759" },
    ],
  };

  if (transactions.length === 0) {
    return (
      <div>
        <h1>Статистика</h1>
        <p className="empty">Немає даних для статистики. Додайте хоча б одну операцію.</p>
      </div>
    );
  }

  return (
    <div>
      <h1>Статистика</h1>
      <div className="charts">
        <div className="chart-box">
          <h2>Витрати за категоріями</h2>
          {Object.keys(byCategory).length > 0 ? <Doughnut data={doughnutData} /> : <p className="empty">Витрат немає</p>}
        </div>
        <div className="chart-box">
          <h2>Доходи та витрати по місяцях</h2>
          <Bar data={barData} />
        </div>
      </div>
    </div>
  );
}

export default StatsPage;
