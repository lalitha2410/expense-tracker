import { createSlice } from '@reduxjs/toolkit';
import { mockTransactions } from '../../data/mockTransactions';

const loadState = () => {
  try {
    const saved = localStorage.getItem('fd_transactions');
    return saved ? JSON.parse(saved) : mockTransactions;
  } catch {
    return mockTransactions;
  }
};

const saveState = (transactions) =>
  localStorage.setItem('fd_transactions', JSON.stringify(transactions));

const initialFilters = {
  search: '',
  category: 'All',
  type: 'All',
  sortBy: 'date',
  sortOrder: 'desc',
  dateRange: 'all',
};

const initialState = {
  items: loadState(),
  filters: { ...initialFilters },
  selectedTransaction: null,
  isFormOpen: false,
  newTransactionDefaults: null,
  formSessionId: 0,
};

const transactionsSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    addTransaction: (state, action) => {
      const newTx = { ...action.payload, id: Date.now() };
      state.items.unshift(newTx);
      saveState(state.items);
    },
    updateTransaction: (state, action) => {
      const idx = state.items.findIndex((t) => t.id === action.payload.id);
      if (idx !== -1) {
        state.items[idx] = action.payload;
        saveState(state.items);
      }
    },
    deleteTransaction: (state, action) => {
      state.items = state.items.filter((t) => t.id !== action.payload);
      saveState(state.items);
    },
    setFilter: (state, action) => {
      const { key, value } = action.payload;
      state.filters[key] = value;
    },
    resetFilters: (state) => {
      state.filters = { ...initialFilters };
    },
    openForm: (state, action) => {
      const p = action.payload;
      state.formSessionId += 1;
      state.isFormOpen = true;
      state.newTransactionDefaults = null;
      if (p != null && typeof p === 'object' && 'id' in p) {
        state.selectedTransaction = p;
      } else {
        state.selectedTransaction = null;
        if (
          p &&
          typeof p === 'object' &&
          (p.type === 'expense' || p.type === 'income')
        ) {
          state.newTransactionDefaults = { type: p.type };
        }
      }
    },
    closeForm: (state) => {
      state.isFormOpen = false;
      state.selectedTransaction = null;
      state.newTransactionDefaults = null;
    },
    resetToMockData: (state) => {
      state.items = mockTransactions;
      saveState(mockTransactions);
    },
  },
});

export const {
  addTransaction,
  updateTransaction,
  deleteTransaction,
  setFilter,
  resetFilters,
  openForm,
  closeForm,
  resetToMockData,
} = transactionsSlice.actions;

export default transactionsSlice.reducer;
