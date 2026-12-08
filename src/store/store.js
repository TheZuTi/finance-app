import { configureStore } from "@reduxjs/toolkit";
import transactionsReducer from "./transactionsSlice";
import { saveTransactions } from "../utils/localStorage";

export const store = configureStore({
  reducer: {
    transactions: transactionsReducer,
  },
});

// при кожній зміні стану зберігаємо операції в LocalStorage
store.subscribe(() => {
  saveTransactions(store.getState().transactions.items);
});
