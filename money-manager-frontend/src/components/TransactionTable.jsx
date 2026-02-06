import React from 'react';
import { formatCurrency, formatDateTime, canEditTransaction, getCategoryEmoji } from '../utils';
import { transactionAPI } from '../services/api';

export default function TransactionTable({ transactions, onTransactionDeleted, onEdit }) {
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this transaction?')) return;

    try {
      await transactionAPI.deleteTransaction(id);
      onTransactionDeleted();
    } catch (error) {
      alert('Failed to delete transaction: ' + error.message);
    }
  };

  if (!transactions || transactions.length === 0) {
    return (
      <div className="bg-white p-6 rounded-lg shadow text-center text-gray-500">
        No transactions found
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-gray-100 border-b">
          <tr>
            <th className="px-4 py-3 text-left font-medium text-gray-700">Date</th>
            <th className="px-4 py-3 text-left font-medium text-gray-700">Category</th>
            <th className="px-4 py-3 text-left font-medium text-gray-700">Division</th>
            <th className="px-4 py-3 text-left font-medium text-gray-700">Amount</th>
            <th className="px-4 py-3 text-left font-medium text-gray-700">Account</th>
            <th className="px-4 py-3 text-left font-medium text-gray-700">Description</th>
            <th className="px-4 py-3 text-left font-medium text-gray-700">Actions</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction) => {
            const canEdit = canEditTransaction(transaction.createdAt);
            return (
              <tr key={transaction._id} className="border-b hover:bg-gray-50">
                <td className="px-4 py-3">{formatDateTime(transaction.date)}</td>
                <td className="px-4 py-3">
                  <span className="flex items-center gap-2">
                    {getCategoryEmoji(transaction.category)}
                    {transaction.category}
                  </span>
                </td>
                <td className="px-4 py-3">{transaction.division}</td>
                <td className={`px-4 py-3 font-medium ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                  {transaction.type === 'income' ? '+' : '-'} {formatCurrency(transaction.amount)}
                </td>
                <td className="px-4 py-3">{transaction.account}</td>
                <td className="px-4 py-3 text-gray-600">{transaction.description || '-'}</td>
                <td className="px-4 py-3 space-x-2 flex">
                  <button
                    onClick={() => onEdit(transaction)}
                    disabled={!canEdit}
                    className={`px-2 py-1 rounded text-sm ${
                      canEdit
                        ? 'bg-blue-500 text-white hover:bg-blue-600'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                    title={!canEdit ? 'Can only edit within 12 hours' : ''}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(transaction._id)}
                    className="px-2 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
