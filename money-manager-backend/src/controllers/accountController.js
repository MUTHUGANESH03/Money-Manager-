import Account from '../models/Account.js';
import Transfer from '../models/Transfer.js';

// Get all accounts
export const getAccounts = async (req, res) => {
  try {
    const accounts = await Account.find();
    if (accounts.length === 0) {
      // Initialize default accounts
      const defaultAccounts = [
        { name: 'Cash', balance: 0 },
        { name: 'Bank', balance: 0 },
        { name: 'Wallet', balance: 0 },
      ];
      const createdAccounts = await Account.insertMany(defaultAccounts);
      return res.status(200).json(createdAccounts);
    }
    res.status(200).json(accounts);
  } catch (error) {
    console.error('Error fetching accounts:', error);
    res.status(500).json({ message: 'Error fetching accounts', error: error.message });
  }
};

// Get single account
export const getAccount = async (req, res) => {
  try {
    const account = await Account.findOne({ name: req.params.name });
    if (!account) {
      return res.status(404).json({ message: 'Account not found' });
    }
    res.status(200).json(account);
  } catch (error) {
    console.error('Error fetching account:', error);
    res.status(500).json({ message: 'Error fetching account', error: error.message });
  }
};

// Transfer amount between accounts
export const transferAmount = async (req, res) => {
  try {
    const { fromAccount, toAccount, amount, description } = req.body;

    if (!fromAccount || !toAccount || !amount) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    if (amount <= 0) {
      return res.status(400).json({ message: 'Amount must be greater than 0' });
    }

    if (fromAccount === toAccount) {
      return res.status(400).json({ message: 'Cannot transfer to the same account' });
    }

    const from = await Account.findOne({ name: fromAccount });
    const to = await Account.findOne({ name: toAccount });

    if (!from || !to) {
      return res.status(404).json({ message: 'One or both accounts not found' });
    }

    if (from.balance < amount) {
      return res.status(400).json({
        message: 'Insufficient balance in source account',
        availableBalance: from.balance,
      });
    }

    // Perform transfer
    from.balance -= amount;
    to.balance += amount;

    await from.save();
    await to.save();

    // Log transfer
    const transfer = new Transfer({
      fromAccount,
      toAccount,
      amount,
      description,
    });
    await transfer.save();

    res.status(200).json({
      message: 'Transfer completed successfully',
      transfer,
      fromAccountBalance: from.balance,
      toAccountBalance: to.balance,
    });
  } catch (error) {
    console.error('Error transferring amount:', error);
    res.status(500).json({ message: 'Error transferring amount', error: error.message });
  }
};

// Get transfer history
export const getTransferHistory = async (req, res) => {
  try {
    const transfers = await Transfer.find().sort({ createdAt: -1 });
    res.status(200).json(transfers);
  } catch (error) {
    console.error('Error fetching transfer history:', error);
    res.status(500).json({ message: 'Error fetching transfer history', error: error.message });
  }
};
