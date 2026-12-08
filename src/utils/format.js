// Форматування суми у гривнях, наприклад 12 000 ₴
export function formatMoney(value) {
  return value.toLocaleString("uk-UA") + " ₴";
}

export function formatDate(dateStr) {
  const [y, m, d] = dateStr.split("-");
  return `${d}.${m}.${y}`;
}
