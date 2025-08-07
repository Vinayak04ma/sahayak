// src/features/finance/financeSlice.js
import { createSlice } from '@reduxjs/toolkit';
import { mockSchemes } from '../../mockData/financialSchemes';

const initialState = {
  schemes: mockSchemes,
  searchTerm: '',
};

const financeSlice = createSlice({
  name: 'finance',
  initialState,
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
  },
});

export const { setSearchTerm } = financeSlice.actions;

export const selectFilteredSchemes = (state) => {
  const allSchemes = state.finance.schemes;
  const searchTerm = state.finance.searchTerm.toLowerCase();
  if (!searchTerm) {
    return allSchemes;
  }
  return allSchemes.filter(scheme =>
    scheme.name.toLowerCase().includes(searchTerm) ||
    scheme.description.toLowerCase().includes(searchTerm) ||
    scheme.category.toLowerCase().includes(searchTerm)
  );
};

export default financeSlice.reducer;