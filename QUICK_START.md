# 🚀 Money Manager - Quick Start Guide

## ⚡ 5-Minute Setup

### Step 1: Setup MongoDB Atlas

1. Go to [mongodb.com/atlas](https://mongodb.com/atlas)
2. Create free account and cluster
3. Copy connection string (replace `<password>` and `username`)
4. Keep it ready for next step

### Step 2: Setup Backend

```bash
# Navigate to backend folder
cd money-manager-backend

# Install dependencies
npm install

# Update .env file
# Edit the MONGODB_URI with your MongoDB connection string
# Example:
# MONGODB_URI=mongodb+srv://myuser:mypass@cluster0.abc123.mongodb.net/money-manager?retryWrites=true&w=majority

# Start backend server
npm run dev
```

✅ Backend will start on **http://localhost:5000**

### Step 3: Setup Frontend

```bash
# Open new terminal/command prompt
cd money-manager-frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

✅ Frontend will start on **http://localhost:3000**

## 🎯 What's Included

### Backend Features ✨

✅ Complete REST API with Express.js
✅ MongoDB integration with Mongoose
✅ Transaction management (CRUD operations)
✅ 12-hour edit restriction
✅ Account balance tracking
✅ Money transfer between accounts
✅ Dashboard analytics (Weekly/Monthly/Yearly)
✅ Category-wise summaries
✅ CORS enabled for frontend

### Frontend Features 🎨

✅ Modern React.js application with Vite
✅ Responsive Tailwind CSS styling
✅ Interactive dashboard with charts
✅ Modal for adding transactions
✅ Transaction filters and search
✅ Account management interface
✅ Real-time balance updates
✅ Category-wise expense/income breakdown
✅ Professional navigation sidebar

## 📊 Default Accounts

The system automatically creates 3 accounts:

- **Cash** - ₹0
- **Bank** - ₹0
- **Wallet** - ₹0

## 💰 Transaction Categories

**Expense Categories:**

- Fuel ⛽
- Food 🍔
- Movie 🎬
- Loan 💳
- Medical ⚕️
- Utilities 💡
- Entertainment 🎉
- Shopping 🛍️
- Transport 🚗
- Other 📌

**Income Categories:**

- Salary 💰
- Bonus 🎁
- Investment 📈
- Other 📌

## 🔑 Key Features Explained

### 12-Hour Edit Restriction

- You can edit any transaction within 12 hours of creating it
- After 12 hours, the Edit button becomes disabled
- This prevents accidental changes to old records
- You can still delete transactions at any time

### Account Transfers

- Transfer money between Cash, Bank, and Wallet
- Balances update automatically
- Complete transfer history is maintained
- Cannot transfer to the same account

### Dashboard Analytics

- **Weekly**: Last 7 days (Sunday to Saturday)
- **Monthly**: Current month only
- **Yearly**: Current year only
- Shows Income, Expense, and Balance
- Visual chart comparison

### Category Summary

- See how much you spend/earn by category
- Visual pie charts for better understanding
- Breakdown by period (Weekly/Monthly/Yearly)
- Helps identify spending patterns

## 🗂️ Project Files Location

```
Backend: c:\Users\muthu\OneDrive\Desktop\Project\money-manager-backend\
Frontend: c:\Users\muthu\OneDrive\Desktop\Project\money-manager-frontend\
```

## 📱 Using the Application

### Home Page

1. Click "+ Add Transaction" button
2. Select Income or Expense tab
3. Fill in: Amount, Category, Division, Account, Date, Description
4. Click "Add Income/Expense"
5. Transaction appears in history table below

### Filtering Transactions

1. Use "Filter Transactions" section
2. Select Category (optional)
3. Select Division (optional)
4. Enter Date Range (optional)
5. Click "Reset Filters" to clear

### Editing Transaction

1. Find transaction in history table
2. Click "Edit" button (only within 12 hours)
3. Modal opens with current data
4. Update fields and save
5. Transaction updates immediately

### Transferring Money

1. Go to "Accounts" page
2. View current account balances
3. Select "From Account" and "To Account"
4. Enter amount
5. Click "Transfer"
6. View transfer in history below

### Viewing Summary

1. Go to "Summary" page
2. Select period (Weekly/Monthly/Yearly)
3. See pie charts for income and expense
4. View category-wise breakdown

## 🔐 Environment Variables

### Backend (.env)

```
MONGODB_URI=your_mongodb_connection_string
PORT=5000
NODE_ENV=development
```

### Frontend (.env)

```
VITE_API_URL=http://localhost:5000/api
```

## ✅ Verification Checklist

- [ ] MongoDB Atlas account created
- [ ] Connection string copied
- [ ] Backend .env updated
- [ ] Backend dependencies installed (`npm install`)
- [ ] Backend running on port 5000
- [ ] Frontend dependencies installed (`npm install`)
- [ ] Frontend running on port 3000
- [ ] Can access http://localhost:3000 in browser
- [ ] Can add a transaction
- [ ] Can see transaction in history
- [ ] Can transfer money between accounts

## 🆘 Troubleshooting

### Backend Won't Start

```bash
# Clear node_modules and reinstall
rm -r node_modules
npm install
npm run dev
```

### MongoDB Connection Error

- Check MongoDB URI in .env
- Verify username/password are correct
- Check IP whitelist in MongoDB Atlas (should include 0.0.0.0)
- Test connection with MongoDB Compass

### Frontend Shows Blank Page

- Check browser console (F12)
- Verify backend is running
- Check .env VITE_API_URL
- Clear cache: Ctrl+Shift+Delete

### API Connection Fails

- Verify backend is running: http://localhost:5000/api/health
- Check CORS settings in backend
- Verify frontend .env has correct API URL

## 📖 Next Steps

1. **Explore Features**: Add some test transactions
2. **Review Code**: Check the well-commented source files
3. **Customize**: Modify colors, categories, or styling
4. **Deploy**: Follow deployment guides in individual READMEs
5. **Extend**: Add more features as needed

## 🎓 Learning Resources

- **React.js**: https://react.dev
- **Express.js**: https://expressjs.com
- **MongoDB**: https://mongodb.com/docs
- **Tailwind CSS**: https://tailwindcss.com
- **Vite**: https://vitejs.dev

## 📞 Need Help?

1. Check individual README files in backend and frontend folders
2. Review error messages carefully
3. Check browser console (F12) for client-side errors
4. Check terminal for server-side errors
5. Verify all ports are not in use

## 🎉 You're Ready!

The application is now ready to use. Start managing your finances! 💰

**Happy Money Managing! 🚀**
