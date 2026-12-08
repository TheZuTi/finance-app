import { createSlice } from "@reduxjs/toolkit";
import { loadTransactions } from "../utils/localStorage";
import { demoTransactions } from "../data/demoData";

const initialState = {
  items: loadTransactions() || demoTransactions,
};

const transactionsSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {
    addTransaction(state, action) {
      state.items.push(action.payload);
    },
    deleteTransaction(state, action) {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
    clearAll(state) {
      state.items = [];
    },
  },
});

export const { addTransaction, deleteTransaction, clearAll } = transactionsSlice.actions;
export default transactionsSlice.reducer;
