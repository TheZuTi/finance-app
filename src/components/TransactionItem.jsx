import { useDispatch } from "react-redux";
import { deleteTransaction } from "../store/transactionsSlice";
import { formatMoney, formatDate } from "../utils/format";

function TransactionItem({ transaction, canDelete = true }) {
  const dispatch = useDispatch();
  const isIncome = transaction.type === "income";

  function handleDelete() {
    if (window.confirm("Видалити цю операцію?")) {
      dispatch(deleteTransaction(transaction.id));
    }
  }

  return (
    <li className="transaction">
      <div>
        <p className="transaction-category">{transaction.category}</p>
        <p className="transaction-info">
          {formatDate(transaction.date)}
          {transaction.comment && " · " + transaction.comment}
        </p>
      </div>
      <div className="transaction-right">
        <span className={isIncome ? "green" : "red"}>
          {isIncome ? "+" : "−"} {formatMoney(transaction.amount)}
        </span>
        {canDelete && (
          <button className="btn-delete" onClick={handleDelete} title="Видалити">
            ✕
          </button>
        )}
      </div>
    </li>
  );
}

export default TransactionItem;
