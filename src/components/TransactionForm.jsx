import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addTransaction } from "../store/transactionsSlice";
import { INCOME_CATEGORIES, EXPENSE_CATEGORIES } from "../data/categories";

// сьогоднішня дата у форматі РРРР-ММ-ДД (за місцевим часом)
const now = new Date();
const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

function TransactionForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [type, setType] = useState("expense");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(today);
  const [comment, setComment] = useState("");
  const [errors, setErrors] = useState({});

  const categories = type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  function validate() {
    const newErrors = {};
    const num = Number(amount);

    if (!amount) newErrors.amount = "Введіть суму";
    else if (isNaN(num) || num <= 0) newErrors.amount = "Сума повинна бути більше 0";
    else if (num > 1000000) newErrors.amount = "Занадто велика сума";

    if (!category) newErrors.category = "Оберіть категорію";

    if (!date) newErrors.date = "Вкажіть дату";
    else if (date > today) newErrors.date = "Дата не може бути в майбутньому";

    if (comment.length > 100) newErrors.comment = "Коментар не довше 100 символів";

    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    dispatch(
      addTransaction({
        id: Date.now().toString(),
        type,
        amount: Number(amount),
        category,
        date,
        comment: comment.trim(),
      })
    );
    navigate("/transactions");
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="type-switch">
        <button
          type="button"
          className={type === "expense" ? "active-expense" : ""}
          onClick={() => { setType("expense"); setCategory(""); }}
        >
          Витрата
        </button>
        <button
          type="button"
          className={type === "income" ? "active-income" : ""}
          onClick={() => { setType("income"); setCategory(""); }}
        >
          Дохід
        </button>
      </div>

      <label>
        Сума, грн
        <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0" />
        {errors.amount && <span className="error">{errors.amount}</span>}
      </label>

      <label>
        Категорія
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">-- оберіть --</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        {errors.category && <span className="error">{errors.category}</span>}
      </label>

      <label>
        Дата
        <input type="date" value={date} max={today} onChange={(e) => setDate(e.target.value)} />
        {errors.date && <span className="error">{errors.date}</span>}
      </label>

      <label>
        Коментар (необов'язково)
        <input type="text" value={comment} onChange={(e) => setComment(e.target.value)} />
        {errors.comment && <span className="error">{errors.comment}</span>}
      </label>

      <button type="submit" className="btn">Зберегти</button>
    </form>
  );
}

export default TransactionForm;
