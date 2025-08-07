// src/pages/FinancePage.jsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectFilteredSchemes, setSearchTerm } from '../features/finance/financeSlice';

const FinancePage = () => {
  const dispatch = useDispatch();
  const schemes = useSelector(selectFilteredSchemes);
  const searchTerm = useSelector(state => state.finance.searchTerm);

  return (
    <div className="space-y-8">
      {/* Search and Filter Bar */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">Find Financial Schemes</h2>
        <input
          type="text"
          className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
          placeholder="Search by name, category, or description..."
          value={searchTerm}
          onChange={(e) => dispatch(setSearchTerm(e.target.value))}
        />
      </div>

      {/* Scheme List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {schemes.map(scheme => (
          <div key={scheme.id} className="bg-white p-6 rounded-lg shadow-md flex flex-col">
            <span className="inline-block bg-green-100 text-green-800 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full mb-2 self-start">
              {scheme.category}
            </span>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{scheme.name}</h3>
            <p className="text-gray-600 flex-grow mb-4">{scheme.description}</p>
            <a
              href={scheme.link}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-green-600 hover:text-green-800 self-end"
            >
              Learn More &rarr;
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FinancePage;