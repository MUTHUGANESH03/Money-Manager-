import React, { useState, useEffect } from 'react';
import { accountAPI } from '../services/api';
import { formatCurrency } from '../utils';

export default function AccountTransfer() {
  const [accounts, setAccounts] = useState([]);
  const [transfers, setTransfers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    fromAccount: 'Cash',
    toAccount: 'Bank',
    amount: '',
    description: '',
  });

  useEffect(() => {
    fetchAccounts();
    fetchTransfers();
  }, []);

  const fetchAccounts = async () => {
    try {
      const response = await accountAPI.getAccounts();
      setAccounts(response.data);
    } catch (err) {
      setError('Failed to fetch accounts');
    }
  };

  const fetchTransfers = async () => {
    try {
      const response = await accountAPI.getTransferHistory();
      setTransfers(response.data);
    } catch (err) {
      console.error('Failed to fetch transfers');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (!formData.amount || formData.amount <= 0) {
        setError('Please enter a valid amount');
        setLoading(false);
        return;
      }

      if (formData.fromAccount === formData.toAccount) {
        setError('Cannot transfer to the same account');
        setLoading(false);
        return;
      }

      await accountAPI.transferAmount(formData);
      setSuccess('Transfer completed successfully!');
      setFormData({
        fromAccount: 'Cash',
        toAccount: 'Bank',
        amount: '',
        description: '',
      });
      fetchAccounts();
      fetchTransfers();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Transfer failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Account Balances */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {accounts.map((account) => (
          <div key={account._id} className="bg-white p-4 rounded-lg shadow">
            <h3 className="text-gray-600 font-medium">{account.name}</h3>
            <p className="text-2xl font-bold text-blue-600 mt-2">{formatCurrency(account.balance)}</p>
          </div>
        ))}
      </div>

      {/* Transfer Form */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-bold mb-4">Transfer Amount</h3>
        {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
        {success && <div className="bg-green-100 text-green-700 p-3 rounded mb-4">{success}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">From Account</label>
              <select
                name="fromAccount"
                value={formData.fromAccount}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {accounts.map((account) => (
                  <option key={account._id} value={account.name}>
                    {account.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">To Account</label>
              <select
                name="toAccount"
                value={formData.toAccount}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {accounts.map((account) => (
                  <option key={account._id} value={account.name}>
                    {account.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="0.00"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              step="0.01"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description (Optional)</label>
            <input
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Transfer details"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 disabled:bg-gray-400"
          >
            {loading ? 'Processing...' : 'Transfer'}
          </button>
        </form>
      </div>

      {/* Transfer History */}
      {transfers.length > 0 && (
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-bold mb-4">Transfer History</h3>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {transfers.map((transfer) => (
              <div key={transfer._id} className="flex justify-between items-center p-3 bg-gray-50 rounded border-l-4 border-blue-500">
                <div>
                  <p className="font-medium">{transfer.fromAccount} → {transfer.toAccount}</p>
                  <p className="text-sm text-gray-500">{transfer.description || 'No description'}</p>
                </div>
                <p className="font-bold text-blue-600">{formatCurrency(transfer.amount)}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
