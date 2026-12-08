import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import BalanceCards from "../components/BalanceCards";
import TransactionList from "../components/TransactionList";

function HomePage() {
  const transactions = useSelector((state) => state.transactions.items);

  let income = 0;
  let expense = 0;
  transactions.forEach((t) => {
    if (t.type === "income") income += t.amount;
    else expense += t.amount;
  });

  // останні 5 операцій (спочатку нові)
  const lastTransactions = [...transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  return (
    <div>
      <h1>Мої фінанси</h1>
      <BalanceCards income={income} expense={expense} />

      <div className="section-header">
        <h2>Останні операції</h2>
        <Link to="/add" className="btn">+ Додати операцію</Link>
      </div>
      <TransactionList transactions={lastTransactions} canDelete={false} />
      <Link to="/transactions" className="link-more">Усі операції →</Link>
    </div>
  );
}

export default HomePage;
