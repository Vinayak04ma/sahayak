import React, { useState, useEffect } from 'react';
import DashboardWidget from "../common/DashboardWidget";
import { fetchMandiPrices as fetchMarketPrices } from '../../services/mandiAPI';

const TrendIcon = ({ trend }) => {
  if (trend === 'up') return <span className="text-green-500">▲</span>;
  if (trend === 'down') return <span className="text-red-500">▼</span>;
  return <span className="text-gray-400">▬</span>;
};

const MarketPriceWidget = () => {
  const [prices, setPrices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getPrices = async () => {
      try {
        setLoading(true);
        const response = await fetchMarketPrices();
        setPrices(response.data);
      } catch (err){
        setError("Could not load market prices.");
        console.error(err);
      } finally{
        setLoading(false);
      }
    };
    getPrices();
  }, []);

  const renderContent = () => {
    if (loading) return <p className="text-gray-600">Loading prices...</p>;
    if (error) return <p className="text-red-500 font-semibold">{error}</p>;
    
    return (
      // Added max-height and scrollbar for longer lists
      <ul className="space-y-3 max-h-64 overflow-y-auto pr-2">
        {prices.map(item => (
          <li key={item.id} className="flex justify-between items-center">
            <span className="font-medium text-gray-700">{item.name}</span>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-gray-800">₹{item.price} / Quintal</span>
              <TrendIcon trend={item.trend} />
            </div>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <DashboardWidget title="Mandi Prices (Indore)">
      {renderContent()}
    </DashboardWidget>
  );
};

export default MarketPriceWidget;
