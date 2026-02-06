import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['income', 'expense'],
      required: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    category: {
      type: String,
      required: true,
      enum: ['fuel', 'food', 'movie', 'loan', 'medical', 'salary', 'bonus', 'investment', 'utilities', 'entertainment', 'shopping', 'transport', 'other'],
    },
    division: {
      type: String,
      enum: ['Office', 'Personal'],
      required: true,
    },
    description: {
      type: String,
      default: '',
    },
    date: {
      type: Date,
      required: true,
    },
    account: {
      type: String,
      enum: ['Cash', 'Bank', 'Wallet'],
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Transaction', transactionSchema);
