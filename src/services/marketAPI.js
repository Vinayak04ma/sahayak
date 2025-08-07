// src/services/marketAPI.js

import { mockMarketPrices } from '../mockData/marketPrices';

export const fetchMarketPrices = () => {
  return new Promise((resolve) => {
    console.log("Fetching market prices from mock API...");
    setTimeout(() => {
      console.log("Data fetched.");
      resolve({ data: mockMarketPrices });
    }, 1000); // Simulate a 1-second network delay
  });
};