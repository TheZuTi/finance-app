const KEY = "moneynote_transactions";

export function loadTransactions() {
  try {
    const data = localStorage.getItem(KEY);
    return data ? JSON.parse(data) : null;
  } catch (e) {
    console.log("Помилка читання з LocalStorage", e);
    return null;
  }
}

export function saveTransactions(transactions) {
  try {
    localStorage.setItem(KEY, JSON.stringify(transactions));
  } catch (e) {
    console.log("Помилка запису в LocalStorage", e);
  }
}
