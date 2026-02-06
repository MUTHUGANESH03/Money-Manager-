import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Transaction APIs
export const transactionAPI = {
  addTransaction: (data) => api.post('/transactions/add', data),
  getTransactions: (filters = {}) => api.get('/transactions', { params: filters }),
  getTransactionById: (id) => api.get(`/transactions/${id}`),
  updateTransaction: (id, data) => api.put(`/transactions/${id}`, data),
  deleteTransaction: (id) => api.delete(`/transactions/${id}`),
};

// Dashboard APIs
export const dashboardAPI = {
  getDashboardData: (period = 'monthly') => api.get('/dashboard/data', { params: { period } }),
  getExpenseSummary: (period = 'monthly') => api.get('/dashboard/expense-summary', { params: { period } }),
  getIncomeSummary: (period = 'monthly') => api.get('/dashboard/income-summary', { params: { period } }),
};

// Account APIs
export const accountAPI = {
  getAccounts: () => api.get('/accounts'),
  getAccount: (name) => api.get(`/accounts/${name}`),
  transferAmount: (data) => api.post('/accounts/transfer', data),
  getTransferHistory: () => api.get('/accounts/history/all'),
};

export default api;
