# Money Manager Backend API

A complete REST API for managing personal finances with transactions, accounts, and transfers.

## Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **dotenv** - Environment variables
- **CORS** - Cross-Origin Resource Sharing

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (or local MongoDB)

### Setup Steps

1. **Navigate to backend directory:**

   ```bash
   cd money-manager-backend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Configure environment variables:**

   - Edit `.env` file
   - Update `MONGODB_URI` with your MongoDB connection string
   - Set `PORT` (default: 5000)

   Example:

   ```
   MONGODB_URI=mongodb+srv://username:password@cluster0.mongodb.net/money-manager?retryWrites=true&w=majority
   PORT=5000
   NODE_ENV=development
   ```

4. **Start the server:**

   ```bash
   npm run dev
   ```

   Server will run on `http://localhost:5000`

## API Endpoints

### Transactions

- `POST /api/transactions/add` - Add new transaction
- `GET /api/transactions` - Get all transactions (with filters)
- `GET /api/transactions/:id` - Get transaction by ID
- `PUT /api/transactions/:id` - Update transaction (within 12 hours)
- `DELETE /api/transactions/:id` - Delete transaction

### Dashboard

- `GET /api/dashboard/data?period=monthly` - Get dashboard data (weekly/monthly/yearly)
- `GET /api/dashboard/expense-summary?period=monthly` - Get expense summary by category
- `GET /api/dashboard/income-summary?period=monthly` - Get income summary by category

### Accounts

- `GET /api/accounts` - Get all accounts
- `GET /api/accounts/:name` - Get single account
- `POST /api/accounts/transfer` - Transfer money between accounts
- `GET /api/accounts/history/all` - Get transfer history

## Database Schema

### Transaction

```javascript
{
  type: 'income' | 'expense',
  amount: Number,
  category: String,
  division: 'Office' | 'Personal',
  description: String,
  date: Date,
  account: 'Cash' | 'Bank' | 'Wallet',
  createdAt: Date,
  updatedAt: Date
}
```

### Account

```javascript
{
  name: 'Cash' | 'Bank' | 'Wallet',
  balance: Number
}
```

### Transfer

```javascript
{
  fromAccount: String,
  toAccount: String,
  amount: Number,
  description: String,
  createdAt: Date
}
```

## Features

✅ Add/Edit/Delete transactions
✅ 12-hour edit restriction
✅ Multiple accounts with balance tracking
✅ Transfer money between accounts
✅ Dashboard with weekly/monthly/yearly summaries
✅ Category-wise expense and income summaries
✅ Filter transactions by category, division, date range
✅ CORS enabled for frontend communication

## Error Handling

The API returns appropriate HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `403` - Forbidden (e.g., edit after 12 hours)
- `404` - Not Found
- `500` - Server Error

All errors include a descriptive message.

## Notes

- Edit transactions are restricted to 12 hours from creation time
- Account balances are automatically updated on transaction add/edit/delete
- All monetary values are stored as numbers (no string formatting)
- Timestamps are UTC

## Support

For issues or questions, please check the main project documentation.
