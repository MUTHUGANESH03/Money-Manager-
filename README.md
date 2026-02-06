# Money Manager - Complete Application Setup Guide

A full-stack personal finance management application built with React, Node.js, and MongoDB.

## 🚀 Quick Start

### Prerequisites

- Node.js (v14+)
- npm or yarn
- MongoDB Atlas account

### Installation

#### Backend Setup

```bash
cd money-manager-backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI
npm run dev
```

Backend runs on: `http://localhost:5000`

#### Frontend Setup

```bash
cd money-manager-frontend
npm install
npm run dev
```

Frontend runs on: `http://localhost:3000`

## 📁 Project Structure

```
money-manager/
├── money-manager-backend/
│   ├── src/
│   │   ├── models/
│   │   │   ├── Transaction.js
│   │   │   ├── Account.js
│   │   │   └── Transfer.js
│   │   ├── controllers/
│   │   │   ├── transactionController.js
│   │   │   ├── dashboardController.js
│   │   │   └── accountController.js
│   │   ├── routes/
│   │   │   ├── transactionRoutes.js
│   │   │   ├── dashboardRoutes.js
│   │   │   └── accountRoutes.js
│   │   ├── config/
│   │   │   └── db.js
│   │   └── server.js
│   ├── package.json
│   ├── .env
│   └── README.md
│
└── money-manager-frontend/
    ├── src/
    │   ├── components/
    │   │   ├── AddTransactionModal.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── TransactionTable.jsx
    │   │   ├── Filters.jsx
    │   │   ├── AccountTransfer.jsx
    │   │   └── Summary.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Accounts.jsx
    │   │   └── SummaryPage.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   ├── utils.js
    │   ├── index.css
    │   └── App.css
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    ├── package.json
    ├── .env
    └── README.md
```

## ✨ Features

### Dashboard

- 📊 Real-time income/expense summary
- 📈 Period selector (Weekly/Monthly/Yearly)
- 📉 Income vs Expense chart
- 📋 Transaction history with filters

### Transactions

- ➕ Add income and expense transactions
- ✏️ Edit transactions (within 12 hours)
- 🗑️ Delete transactions
- 🔍 Filter by category, division, date range
- 🏷️ Categories: fuel, food, movie, loan, medical, salary, bonus, investment, utilities, entertainment, shopping, transport

### Accounts

- 💳 Multiple accounts (Cash, Bank, Wallet)
- 🔄 Transfer money between accounts
- 📜 Transfer history tracking
- ✅ Real-time balance updates

### Summary

- 📊 Category-wise expense breakdown
- 💰 Category-wise income breakdown
- 📈 Visual charts and tables
- 📅 Period-based analysis

## 🔧 Configuration

### Backend (.env)

```
MONGODB_URI=mongodb+srv://username:password@cluster0.mongodb.net/money-manager
PORT=5000
NODE_ENV=development
```

### Frontend (.env)

```
VITE_API_URL=http://localhost:5000/api
```

## 📚 API Endpoints

### Transactions

```
POST   /api/transactions/add
GET    /api/transactions
GET    /api/transactions/:id
PUT    /api/transactions/:id
DELETE /api/transactions/:id
```

### Dashboard

```
GET /api/dashboard/data?period=monthly
GET /api/dashboard/expense-summary?period=monthly
GET /api/dashboard/income-summary?period=monthly
```

### Accounts

```
GET    /api/accounts
GET    /api/accounts/:name
POST   /api/accounts/transfer
GET    /api/accounts/history/all
```

## 🛡️ Important Features

### 12-Hour Edit Restriction

- Transactions can only be edited within 12 hours of creation
- After 12 hours, editing is blocked with a 403 error
- Users receive a clear message about the restriction

### Account Balance Management

- Balances are automatically updated when transactions are added/edited/deleted
- Transfers between accounts are atomic and safe
- All monetary operations maintain data integrity

### Data Validation

- Required field validation on all endpoints
- Category validation (predefined categories only)
- Amount validation (must be greater than 0)
- Division validation (Office or Personal)

## 🎨 UI/UX Highlights

- **Responsive Design**: Works on mobile, tablet, and desktop
- **Dark Sidebar**: Professional navigation sidebar
- **Color-Coded Transactions**: Different colors for income/expense
- **Category Emojis**: Visual identification of transaction types
- **Modal Dialogs**: Clean modals for transactions
- **Real-time Updates**: Instant UI updates after API calls
- **Error Handling**: User-friendly error messages
- **Loading States**: Clear feedback during API calls

## 🚀 Deployment

### Backend (Heroku/Railway/Render)

```bash
npm install
npm run build  # if applicable
npm start
```

### Frontend (Vercel/Netlify)

```bash
npm run build
# Deploy the 'dist' folder
```

## 📝 Tech Stack Summary

**Backend:**

- Express.js (REST API)
- MongoDB (Database)
- Mongoose (ODM)
- CORS (Cross-origin requests)
- dotenv (Environment management)

**Frontend:**

- React.js (UI Library)
- Vite (Build Tool)
- Tailwind CSS (Styling)
- Axios (HTTP Client)
- React Router (Navigation)
- Chart.js (Data Visualization)
- Headless UI (Components)

## 🐛 Troubleshooting

### Connection Issues

- Verify MongoDB URI in backend .env
- Ensure backend is running before frontend
- Check CORS settings

### Chart Not Displaying

- Verify Chart.js and react-chartjs-2 are installed
- Check browser console for errors
- Ensure data format matches chart requirements

### Styling Issues

- Clear cache: `npm cache clean --force`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Restart dev server

## 📞 Support

Refer to individual README files in backend and frontend directories for detailed documentation.

## 📄 License

MIT License - Free to use for personal and commercial projects.

---

**Ready to use! No additional configuration needed beyond setting MongoDB URI.**
