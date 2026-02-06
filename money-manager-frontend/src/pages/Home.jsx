import React, { useState, useEffect } from 'react';
import { dashboardAPI, transactionAPI } from '../services/api';
import Dashboard from '../components/Dashboard';
import TransactionTable from '../components/TransactionTable';
import AddTransactionModal from '../components/AddTransactionModal';
import Filters from '../components/Filters';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [period, setPeriod] = useState('monthly');
  const [dashboardData, setDashboardData] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [filters, setFilters] = useState({
    category: '',
    division: '',
    startDate: '',
    endDate: '',
  });
  const [loading, setLoading] = useState(true);
  const [editingTransaction, setEditingTransaction] = useState(null);

  useEffect(() => {
    fetchDashboardData();
    fetchTransactions();
  }, [period]);

  const fetchDashboardData = async () => {
    try {
      const response = await dashboardAPI.getDashboardData(period);
      setDashboardData(response.data);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    }
  };

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const response = await transactionAPI.getTransactions();
      setTransactions(response.data);
      setFilteredTransactions(response.data);
    } catch (error) {
      console.error('Failed to fetch transactions:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = async (newFilters) => {
    setFilters(newFilters);
    try {
      const response = await transactionAPI.getTransactions(newFilters);
      setFilteredTransactions(response.data);
    } catch (error) {
      console.error('Failed to apply filters:', error);
    }
  };

  const handleTransactionAdded = () => {
    fetchDashboardData();
    fetchTransactions();
  };

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleDeleteTransaction = () => {
    fetchDashboardData();
    fetchTransactions();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Money Manager</h1>
          <p className="text-gray-500 mt-1">Track your income and expenses</p>
        </div>
        <button
          onClick={() => {
            setEditingTransaction(null);
            setIsModalOpen(true);
          }}
          className="bg-purple-500 text-white px-6 py-2 rounded-lg hover:bg-purple-600 font-medium"
        >
          + Add Transaction
        </button>
      </div>

      {/* Period Selector */}
      <div className="bg-white p-4 rounded-lg shadow flex gap-4">
        <label className="font-medium text-gray-700">Select Period:</label>
        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
          <option value="yearly">Yearly</option>
        </select>
      </div>

      {/* Dashboard */}
      {dashboardData && <Dashboard dashboardData={dashboardData} />}

      {/* Filters */}
      <Filters onFilterChange={applyFilters} />

      {/* Transaction Table */}
      <div>
        <h2 className="text-xl font-bold mb-4 text-gray-800">Transaction History</h2>
        {loading ? (
          <div className="text-center text-gray-500">Loading transactions...</div>
        ) : (
          <TransactionTable
            transactions={filteredTransactions}
            onTransactionDeleted={handleDeleteTransaction}
            onEdit={handleEdit}
          />
        )}
      </div>

      {/* Modal */}
      <AddTransactionModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTransaction(null);
        }}
        onTransactionAdded={handleTransactionAdded}
      />
    </div>
  );
}
