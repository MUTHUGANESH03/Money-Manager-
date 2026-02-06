import Transaction from '../models/Transaction.js';

// Get dashboard data (weekly, monthly, yearly)
export const getDashboardData = async (req, res) => {
  try {
    const { period } = req.query; // 'weekly', 'monthly', 'yearly'

    const now = new Date();
    let startDate = new Date();

    if (period === 'weekly') {
      startDate.setDate(now.getDate() - now.getDay());
    } else if (period === 'monthly') {
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    } else if (period === 'yearly') {
      startDate = new Date(now.getFullYear(), 0, 1);
    } else {
      startDate.setDate(now.getDate() - 30); // Default to last 30 days
    }

    const transactions = await Transaction.find({
      date: { $gte: startDate, $lte: now },
    });

    const totalIncome = transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpense = transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const balance = totalIncome - totalExpense;

    res.status(200).json({
      period: period || 'monthly',
      totalIncome,
      totalExpense,
      balance,
      transactionCount: transactions.length,
      startDate,
      endDate: now,
    });
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    res.status(500).json({ message: 'Error fetching dashboard data', error: error.message });
  }
};

// Get expense summary by category
export const getExpenseSummary = async (req, res) => {
  try {
    const { period } = req.query;

    const now = new Date();
    let startDate = new Date();

    if (period === 'weekly') {
      startDate.setDate(now.getDate() - now.getDay());
    } else if (period === 'monthly') {
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    } else if (period === 'yearly') {
      startDate = new Date(now.getFullYear(), 0, 1);
    } else {
      startDate.setDate(now.getDate() - 30);
    }

    const expenses = await Transaction.find({
      type: 'expense',
      date: { $gte: startDate, $lte: now },
    });

    const categoryWiseSummary = {};
    expenses.forEach((expense) => {
      if (!categoryWiseSummary[expense.category]) {
        categoryWiseSummary[expense.category] = 0;
      }
      categoryWiseSummary[expense.category] += expense.amount;
    });

    const summary = Object.entries(categoryWiseSummary).map(([category, amount]) => ({
      category,
      amount,
    }));

    res.status(200).json({
      period: period || 'monthly',
      summary,
      totalExpense: expenses.reduce((sum, e) => sum + e.amount, 0),
    });
  } catch (error) {
    console.error('Error fetching expense summary:', error);
    res.status(500).json({ message: 'Error fetching expense summary', error: error.message });
  }
};

// Get income summary by category
export const getIncomeSummary = async (req, res) => {
  try {
    const { period } = req.query;

    const now = new Date();
    let startDate = new Date();

    if (period === 'weekly') {
      startDate.setDate(now.getDate() - now.getDay());
    } else if (period === 'monthly') {
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    } else if (period === 'yearly') {
      startDate = new Date(now.getFullYear(), 0, 1);
    } else {
      startDate.setDate(now.getDate() - 30);
    }

    const incomes = await Transaction.find({
      type: 'income',
      date: { $gte: startDate, $lte: now },
    });

    const categoryWiseSummary = {};
    incomes.forEach((income) => {
      if (!categoryWiseSummary[income.category]) {
        categoryWiseSummary[income.category] = 0;
      }
      categoryWiseSummary[income.category] += income.amount;
    });

    const summary = Object.entries(categoryWiseSummary).map(([category, amount]) => ({
      category,
      amount,
    }));

    res.status(200).json({
      period: period || 'monthly',
      summary,
      totalIncome: incomes.reduce((sum, i) => sum + i.amount, 0),
    });
  } catch (error) {
    console.error('Error fetching income summary:', error);
    res.status(500).json({ message: 'Error fetching income summary', error: error.message });
  }
};
