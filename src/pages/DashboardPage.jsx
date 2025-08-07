// src/pages/DashboardPage.jsx

import WeatherWidget from '../components/dashboard/WeatherWidget';
import MarketPriceWidget from '../components/dashboard/MarketPriceWidget';
import FinanceWidget from '../components/dashboard/FinanceWidget';
import EducationWidget from '../components/dashboard/EducationWidget';

const DashboardPage = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Welcome, Farmer!</h1>
      
      {/* --- NEW & IMPROVED GRID LAYOUT --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-6">
          <WeatherWidget />
          <MarketPriceWidget />
        </div>

        {/* Side Column */}
        <div className="space-y-6">
          <FinanceWidget />
          <EducationWidget />
        </div>

      </div>
    </div>
  );
};

export default DashboardPage;