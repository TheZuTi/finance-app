import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import Filters from "../components/Filters";
import TransactionList from "../components/TransactionList";
import { clearAll } from "../store/transactionsSlice";
import { formatMoney } from "../utils/format";

function TransactionsPage() {
  const transactions = useSelector((state) => state.transactions.items);
  const dispatch = useDispatch();
  const [filters, setFilters] = useState({ type: "all", category: "all", dateFrom: "", dateTo: "" });

  const filtered = transactions
    .filter((t) => filters.type === "all" || t.type === filters.type)
    .filter((t) => filters.category === "all" || t.category === filters.category)
    .filter((t) => !filters.dateFrom || t.date >= filters.dateFrom)
    .filter((t) => !filters.dateTo || t.date <= filters.dateTo)
    .sort((a, b) => b.date.localeCompare(a.date));

  // сума відфільтрованих операцій (доходи з плюсом, витрати з мінусом)
  const total = filtered.reduce((sum, t) => (t.type === "income" ? sum + t.amount : sum - t.amount), 0);

  function handleClear() {
    if (window.confirm("Видалити всі операції? Цю дію не можна скасувати.")) {
      dispatch(clearAll());
    }
  }

  return (
    <div>
      <h1>Операції</h1>
      <Filters filters={filters} setFilters={setFilters} />
      <p className="summary">
        Знайдено: {filtered.length} · Разом: <b>{formatMoney(total)}</b>
      </p>
      <TransactionList transactions={filtered} />
      {transactions.length > 0 && (
        <button className="btn btn-danger" onClick={handleClear}>Очистити все</button>
      )}
    </div>
  );
}

export default TransactionsPage;
