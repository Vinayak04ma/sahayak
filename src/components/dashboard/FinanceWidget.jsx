// src/components/dashboard/FinanceWidget.jsx
import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import DashboardWidget from "../common/DashboardWidget";

const FinanceWidget = () => {
  // We get all schemes, but we'll only use the first one.
  const allSchemes = useSelector(state => state.finance.schemes);
  const latestScheme = allSchemes.length > 0 ? allSchemes[0] : null;

  return (
    <DashboardWidget title="Latest Scheme">
      {latestScheme ? (
        <div className="flex flex-col h-full">
          <p className="text-gray-700 font-semibold flex-grow">{latestScheme.name}</p>
          <Link to="/finance" className="font-bold text-green-600 hover:text-green-800 self-start mt-4">
            View All Schemes &rarr;
          </Link>
        </div>
      ) : (
        <p className="text-gray-600">No schemes available.</p>
      )}
    </DashboardWidget>
  );
};

export default FinanceWidget;