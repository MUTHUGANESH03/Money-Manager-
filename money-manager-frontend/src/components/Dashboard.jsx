import React from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { formatCurrency } from '../utils';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend);

export default function Dashboard({ dashboardData }) {
  const { totalIncome = 0, totalExpense = 0, balance = 0 } = dashboardData || {};

  // Mock data for chart - in real app this would come from API
  const chartData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'Income',
        data: [10000, 12000, 8000, 15000],
        backgroundColor: '#00B894',
      },
      {
        label: 'Expense',
        data: [5000, 6000, 7000, 4000],
        backgroundColor: '#FF6B6B',
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Income vs Expense',
        font: {
          size: 16,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-green-100 p-6 rounded-lg shadow">
          <h3 className="text-gray-600 text-sm font-medium">Total Income</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">{formatCurrency(totalIncome)}</p>
        </div>
        <div className="bg-red-100 p-6 rounded-lg shadow">
          <h3 className="text-gray-600 text-sm font-medium">Total Expense</h3>
          <p className="text-3xl font-bold text-red-600 mt-2">{formatCurrency(totalExpense)}</p>
        </div>
        <div className="bg-blue-100 p-6 rounded-lg shadow">
          <h3 className="text-gray-600 text-sm font-medium">Balance</h3>
          <p className={`text-3xl font-bold mt-2 ${balance >= 0 ? 'text-blue-600' : 'text-red-600'}`}>
            {formatCurrency(balance)}
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white p-6 rounded-lg shadow">
        <Bar data={chartData} options={chartOptions} />
      </div>
    </div>
  );
}
