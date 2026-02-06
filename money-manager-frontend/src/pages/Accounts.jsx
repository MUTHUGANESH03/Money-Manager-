import React, { useState } from 'react';
import AccountTransfer from '../components/AccountTransfer';

export default function Accounts() {
  const [activeTab, setActiveTab] = useState('transfer');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Accounts & Transfers</h1>
        <p className="text-gray-500 mt-1">Manage your accounts and transfer money</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b">
        <button
          onClick={() => setActiveTab('transfer')}
          className={`px-4 py-2 font-medium border-b-2 ${
            activeTab === 'transfer'
              ? 'border-blue-500 text-blue-600'
              : 'border-transparent text-gray-600 hover:text-gray-900'
          }`}
        >
          Transfer Money
        </button>
      </div>

      {/* Content */}
      <div>
        {activeTab === 'transfer' && <AccountTransfer />}
      </div>
    </div>
  );
}
