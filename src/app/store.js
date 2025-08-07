// src/app/store.js
import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // defaults to localStorage for web
import inventoryReducer from '../features/inventory/inventorySlice';
import calendarReducer from '../features/calender/calendarSlice'; 
import financeReducer from '../features/finance/financeSlice'; 
import educationReducer from '../features/education/educationSlice';
// Persistence configuration
const persistConfig = {
  key: 'root', // The key for the root of the storage
  storage, // The storage engine to use (localStorage)
 
   whitelist: ['inventory', 'calendar','finance', 'education'] //// Only the 'inventory' slice will be persisted
};

// Combine our reducers
const rootReducer = combineReducers({
  inventory: inventoryReducer,
   calendar: calendarReducer,
    finance: financeReducer, 
    education: educationReducer,
});

// Create a persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  // Middleware is needed to avoid a non-serializable value error with redux-persist
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE', 'persist/PURGE'],
      },
    }),
});

// Export the persistor
export const persistor = persistStore(store);