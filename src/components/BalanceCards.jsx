import { formatMoney } from "../utils/format";

function BalanceCards({ income, expense }) {
  const balance = income - expense;

  return (
    <div className="cards">
      <div className="card">
        <p className="card-title">Баланс</p>
        <p className={balance >= 0 ? "card-value" : "card-value red"}>{formatMoney(balance)}</p>
      </div>
      <div className="card">
        <p className="card-title">Доходи</p>
        <p className="card-value green">{formatMoney(income)}</p>
      </div>
      <div className="card">
        <p className="card-title">Витрати</p>
        <p className="card-value red">{formatMoney(expense)}</p>
      </div>
    </div>
  );
}

export default BalanceCards;
