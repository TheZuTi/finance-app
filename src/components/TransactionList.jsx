import TransactionItem from "./TransactionItem";

function TransactionList({ transactions, canDelete }) {
  if (transactions.length === 0) {
    return <p className="empty">Операцій не знайдено</p>;
  }

  return (
    <ul className="transactions">
      {transactions.map((t) => (
        <TransactionItem key={t.id} transaction={t} canDelete={canDelete} />
      ))}
    </ul>
  );
}

export default TransactionList;
