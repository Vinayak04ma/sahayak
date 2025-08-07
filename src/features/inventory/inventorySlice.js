// src/features/inventory/inventorySlice.js
import { createSlice, nanoid } from '@reduxjs/toolkit';

// ... initialState definition is the same ...
const initialState = {
  items: [
    { id: '1', name: 'Tomatoes', quantity: 100, unit: 'kg' },
    { id: '2', name: 'Potatoes', quantity: 250, unit: 'kg' },
  ],
};

export const inventorySlice = createSlice({
  name: 'inventory',
  initialState,
  reducers: {
     addItem: {
      reducer: (state, action) => {
        state.items.push(action.payload);
      },
      prepare: (name, quantity, unit) => {
        return { payload: { id: nanoid(), name, quantity, unit } };
      },
    },
    removeItem: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    // Add this new reducer
    updateItem: (state, action) => {
      const { id, name, quantity } = action.payload;
      const existingItem = state.items.find(item => item.id === id);
      if (existingItem) {
        existingItem.name = name;
        existingItem.quantity = quantity;
      }
    },
  },
});

// Export the new action along with the old ones
export const { addItem, removeItem, updateItem } = inventorySlice.actions;

export const selectAllItems = state => state.inventory.items;
export default inventorySlice.reducer;