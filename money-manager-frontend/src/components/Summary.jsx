import React, { useState, useEffect } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';
import { dashboardAPI } from '../services/api';
import { formatCurrency, getCategoryColor } from '../utils';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function Summary({ period = 'monthly' }) {
  const [expenseSummary, setExpenseSummary] = useState([]);
  const [incomeSummary, setIncomeSummary] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSummaries();
  }, [period]);

  const fetchSummaries = async () => {
    try {
      setLoading(true);
      const [expenseRes, incomeRes] = await Promise.all([
        dashboardAPI.getExpenseSummary(period),
        dashboardAPI.getIncomeSummary(period),
      ]);
      setExpenseSummary(expenseRes.data.summary || []);
      setIncomeSummary(incomeRes.data.summary || []);
    } catch (error) {
      console.error('Failed to fetch summaries:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center text-gray-500">Loading...</div>;
  }

  // Create chart data for expenses
  const expenseChartData = {
    labels: expenseSummary.map((item) => item.category),
    datasets: [
      {
        data: expenseSummary.map((item) => item.amount),
        backgroundColor: expenseSummary.map((item) => getCategoryColor(item.category)),
        borderColor: '#fff',
        borderWidth: 2,
      },
    ],
  };

  // Create chart data for income
  const incomeChartData = {
    labels: incomeSummary.map((item) => item.category),
    datasets: [
      {
        data: incomeSummary.map((item) => item.amount),
        backgroundColor: incomeSummary.map((item) => getCategoryColor(item.category)),
        borderColor: '#fff',
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
      },
    },
  };

  const totalExpense = expenseSummary.reduce((sum, item) => sum + item.amount, 0);
  const totalIncome = incomeSummary.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="space-y-6">
      {/* Expense Summary */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-bold mb-4">Expense Summary - {period}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {expenseSummary.length > 0 ? (
            <>
              <div className="flex justify-center items-center">
                <Pie data={expenseChartData} options={chartOptions} />
              </div>
              <div className="space-y-2">
                <div className="mb-4 p-3 bg-red-100 rounded">
                  <p className="text-gray-600 text-sm">Total Expense</p>
                  <p className="text-2xl font-bold text-red-600">{formatCurrency(totalExpense)}</p>
                </div>
                {expenseSummary.map((item) => (
                  <div key={item.category} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="font-medium">{item.category}</span>
                    <span className="text-red-600 font-bold">{formatCurrency(item.amount)}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="col-span-2 text-center text-gray-500">No expense data available</p>
          )}
        </div>
      </div>

      {/* Income Summary */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-bold mb-4">Income Summary - {period}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {incomeSummary.length > 0 ? (
            <>
              <div className="flex justify-center items-center">
                <Pie data={incomeChartData} options={chartOptions} />
              </div>
              <div className="space-y-2">
                <div className="mb-4 p-3 bg-green-100 rounded">
                  <p className="text-gray-600 text-sm">Total Income</p>
                  <p className="text-2xl font-bold text-green-600">{formatCurrency(totalIncome)}</p>
                </div>
                {incomeSummary.map((item) => (
                  <div key={item.category} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="font-medium">{item.category}</span>
                    <span className="text-green-600 font-bold">{formatCurrency(item.amount)}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="col-span-2 text-center text-gray-500">No income data available</p>
          )}
        </div>
      </div>
    </div>
  );
}
