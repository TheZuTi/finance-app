import { INCOME_CATEGORIES, EXPENSE_CATEGORIES } from "../data/categories";

// усі категорії без повторів ("Інше" є в обох списках)
const allCategories = [...new Set([...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES])];

function Filters({ filters, setFilters }) {
  function handleChange(e) {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  }

  function resetFilters() {
    setFilters({ type: "all", category: "all", dateFrom: "", dateTo: "" });
  }

  return (
    <div className="filters">
      <label>
        Тип
        <select name="type" value={filters.type} onChange={handleChange}>
          <option value="all">Усі</option>
          <option value="income">Доходи</option>
          <option value="expense">Витрати</option>
        </select>
      </label>
      <label>
        Категорія
        <select name="category" value={filters.category} onChange={handleChange}>
          <option value="all">Усі</option>
          {allCategories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </label>
      <label>
        Від
        <input type="date" name="dateFrom" value={filters.dateFrom} onChange={handleChange} />
      </label>
      <label>
        До
        <input type="date" name="dateTo" value={filters.dateTo} onChange={handleChange} />
      </label>
      <button className="btn btn-light" onClick={resetFilters}>Скинути</button>
    </div>
  );
}

export default Filters;
