import React, { useState } from 'react';
import Summary from '../components/Summary';

export default function SummaryPage() {
  const [period, setPeriod] = useState('monthly');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Summary</h1>
        <p className="text-gray-500 mt-1">Category-wise income and expense summary</p>
      </div>

      {/* Period Selector */}
      <div className="bg-white p-4 rounded-lg shadow flex gap-4">
        <label className="font-medium text-gray-700">Select Period:</label>
        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
          <option value="yearly">Yearly</option>
        </select>
      </div>

      {/* Summary Component */}
      <Summary period={period} />
    </div>
  );
}
