import mongoose from 'mongoose';

const transferSchema = new mongoose.Schema(
  {
    fromAccount: {
      type: String,
      enum: ['Cash', 'Bank', 'Wallet'],
      required: true,
    },
    toAccount: {
      type: String,
      enum: ['Cash', 'Bank', 'Wallet'],
      required: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    description: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

export default mongoose.model('Transfer', transferSchema);
