import Transaction from '../models/Transaction.js';
import Account from '../models/Account.js';

// Add transaction
export const addTransaction = async (req, res) => {
  try {
    const { type, amount, category, division, description, date, account } = req.body;

    // Validate required fields
    if (!type || !amount || !category || !division || !date || !account) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Create transaction
    const transaction = new Transaction({
      type,
      amount,
      category,
      division,
      description,
      date: new Date(date),
      account,
    });

    const savedTransaction = await transaction.save();

    // Update account balance
    const accountDoc = await Account.findOne({ name: account });
    if (accountDoc) {
      if (type === 'income') {
        accountDoc.balance += amount;
      } else if (type === 'expense') {
        accountDoc.balance -= amount;
      }
      await accountDoc.save();
    }

    res.status(201).json({
      message: 'Transaction created successfully',
      transaction: savedTransaction,
    });
  } catch (error) {
    console.error('Error adding transaction:', error);
    res.status(500).json({ message: 'Error creating transaction', error: error.message });
  }
};

// Get all transactions with filters
export const getTransactions = async (req, res) => {
  try {
    const { category, division, startDate, endDate } = req.query;
    const filter = {};

    if (category) filter.category = category;
    if (division) filter.division = division;

    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        filter.date.$lte = end;
      }
    }

    const transactions = await Transaction.find(filter).sort({ date: -1 });
    res.status(200).json(transactions);
  } catch (error) {
    console.error('Error fetching transactions:', error);
    res.status(500).json({ message: 'Error fetching transactions', error: error.message });
  }
};

// Get transaction by ID
export const getTransactionById = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }
    res.status(200).json(transaction);
  } catch (error) {
    console.error('Error fetching transaction:', error);
    res.status(500).json({ message: 'Error fetching transaction', error: error.message });
  }
};

// Update transaction (only within 12 hours)
export const updateTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    // Check if transaction is within 12 hours
    const now = new Date();
    const createdTime = new Date(transaction.createdAt);
    const diffMs = now - createdTime;
    const diffHours = diffMs / (1000 * 60 * 60);

    if (diffHours > 12) {
      return res.status(403).json({
        message: 'Cannot edit transaction. It has been more than 12 hours since creation.',
        createdAt: transaction.createdAt,
        hoursElapsed: diffHours.toFixed(2),
      });
    }

    // Revert old balance changes
    const oldAccount = await Account.findOne({ name: transaction.account });
    if (oldAccount) {
      if (transaction.type === 'income') {
        oldAccount.balance -= transaction.amount;
      } else if (transaction.type === 'expense') {
        oldAccount.balance += transaction.amount;
      }
      await oldAccount.save();
    }

    // Update transaction
    const { type, amount, category, division, description, date, account } = req.body;
    transaction.type = type || transaction.type;
    transaction.amount = amount || transaction.amount;
    transaction.category = category || transaction.category;
    transaction.division = division || transaction.division;
    transaction.description = description || transaction.description;
    transaction.date = date ? new Date(date) : transaction.date;
    transaction.account = account || transaction.account;

    const updatedTransaction = await transaction.save();

    // Update new account balance
    const newAccount = await Account.findOne({ name: updatedTransaction.account });
    if (newAccount) {
      if (updatedTransaction.type === 'income') {
        newAccount.balance += updatedTransaction.amount;
      } else if (updatedTransaction.type === 'expense') {
        newAccount.balance -= updatedTransaction.amount;
      }
      await newAccount.save();
    }

    res.status(200).json({
      message: 'Transaction updated successfully',
      transaction: updatedTransaction,
    });
  } catch (error) {
    console.error('Error updating transaction:', error);
    res.status(500).json({ message: 'Error updating transaction', error: error.message });
  }
};

// Delete transaction
export const deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    // Revert balance changes
    const account = await Account.findOne({ name: transaction.account });
    if (account) {
      if (transaction.type === 'income') {
        account.balance -= transaction.amount;
      } else if (transaction.type === 'expense') {
        account.balance += transaction.amount;
      }
      await account.save();
    }

    await Transaction.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: 'Transaction deleted successfully' });
  } catch (error) {
    console.error('Error deleting transaction:', error);
    res.status(500).json({ message: 'Error deleting transaction', error: error.message });
  }
};
