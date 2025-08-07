// src/services/mandiAPI.js
import axios from 'axios';

const API_KEY = import.meta.env.VITE_DATA_GOV_API_KEY;
const API_URL = 'https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070';

export const fetchMandiPrices = async () => {
  if (!API_KEY) {
    throw new Error("Mandi API key is missing.");
  }

  const params = {
    'api-key': API_KEY,
    'format': 'json',
    'limit': 10, // Get the 10 most recent entries
    'filters[market]': 'Indore(F&V)', // Filter for the Indore Fruit & Vegetable market
  };

  try {
    const response = await axios.get(API_URL, { params });

    // The API data is complex, so we need to transform it
    // into the simple format our component expects.
    if (response.data && response.data.records) {
      const transformedData = response.data.records.map(record => ({
        id: `${record.state}-${record.market}-${record.commodity}-${record.variety}`,
        name: record.commodity,
        price: record.modal_price, // The 'modal_price' is the most common price for the day
        unit: 'Quintal', // This API reports in Quintals (100 kg)
        trend: 'stable' // The API doesn't provide a trend, so we'll default to stable
      }));
      return { data: transformedData };
    } else {
      throw new Error("No records found in API response.");
    }

  } catch (error) {
    console.error("Error fetching mandi prices:", error);
    throw error; // Re-throw the error to be caught by the component
  }
};