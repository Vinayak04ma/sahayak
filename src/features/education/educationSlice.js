// src/features/education/educationSlice.js
import { createSlice } from '@reduxjs/toolkit';
import { mockEducationContent } from '../../mockData/educationContent';

const initialState = {
  content: mockEducationContent,
  filter: 'all', // 'all', 'video', or 'article'
};

const educationSlice = createSlice({
  name: 'education',
  initialState,
  reducers: {
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

export const { setFilter } = educationSlice.actions;

export const selectFilteredContent = (state) => {
  const { content, filter } = state.education;
  if (filter === 'all') {
    return content;
  }
  return content.filter(item => item.type === filter);
};

export default educationSlice.reducer;