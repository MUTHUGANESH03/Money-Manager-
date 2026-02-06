import './App.css'

const categoryColors = {
  fuel: '#FF6B6B',
  food: '#4ECDC4',
  movie: '#45B7D1',
  loan: '#FFA07A',
  medical: '#98D8C8',
  salary: '#6C5CE7',
  bonus: '#00B894',
  investment: '#FDCB6E',
  utilities: '#E17055',
  entertainment: '#0984E3',
  shopping: '#A29BFE',
  transport: '#FF7675',
  other: '#95A5A6',
};

const categoryEmojis = {
  fuel: '⛽',
  food: '🍔',
  movie: '🎬',
  loan: '💳',
  medical: '⚕️',
  salary: '💰',
  bonus: '🎁',
  investment: '📈',
  utilities: '💡',
  entertainment: '🎉',
  shopping: '🛍️',
  transport: '🚗',
  other: '📌',
};

export const getCategoryColor = (category) => categoryColors[category] || '#95A5A6';
export const getCategoryEmoji = (category) => categoryEmojis[category] || '📌';

export const formatCurrency = (amount) => {
  return `₹${amount?.toFixed(2) || '0.00'}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

export const formatDate = (date) => {
  const d = new Date(date);
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};

export const formatDateTime = (date) => {
  const d = new Date(date);
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const getTimeElapsed = (createdAt) => {
  const now = new Date();
  const created = new Date(createdAt);
  const diffMs = now - created;
  const diffHours = diffMs / (1000 * 60 * 60);
  return diffHours;
};

export const canEditTransaction = (createdAt) => {
  return getTimeElapsed(createdAt) <= 12;
};
