# Money Manager Frontend

A modern, responsive React application for managing personal finances with beautiful UI and real-time data visualization.

## Tech Stack

- **React.js** (v18) - UI framework
- **Vite** - Build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **React Router** - Client-side routing
- **Chart.js** - Data visualization
- **Headless UI** - Unstyled, accessible components

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend server running on `http://localhost:5000`

### Setup Steps

1. **Navigate to frontend directory:**

   ```bash
   cd money-manager-frontend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Configure environment variables:**

   - Edit `.env` file
   - Set API URL (default: `http://localhost:5000/api`)

   Example `.env`:

   ```
   VITE_API_URL=http://localhost:5000/api
   ```

4. **Start development server:**

   ```bash
   npm run dev
   ```

   Frontend will run on `http://localhost:3000`

5. **Build for production:**
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── components/
│   ├── AddTransactionModal.jsx    - Modal for adding transactions
│   ├── Dashboard.jsx               - Dashboard summary cards
│   ├── TransactionTable.jsx        - Transaction history table
│   ├── Filters.jsx                 - Advanced filters
│   ├── AccountTransfer.jsx         - Account transfer interface
│   └── Summary.jsx                 - Category-wise summaries
├── pages/
│   ├── Home.jsx                    - Dashboard home page
│   ├── Accounts.jsx                - Accounts management page
│   └── SummaryPage.jsx             - Summary statistics page
├── services/
│   └── api.js                      - Axios API client
├── App.jsx                         - Main app component
├── main.jsx                        - React entry point
├── utils.js                        - Utility functions
└── index.css                       - Global styles
```

## Features

✨ **Dashboard**

- Real-time income/expense summary
- Period selector (Weekly/Monthly/Yearly)
- Income vs Expense chart
- Transaction history with filters

✨ **Transactions**

- Add income and expense transactions
- Edit transactions (within 12 hours)
- Delete transactions
- Filter by category, division, and date range

✨ **Accounts**

- View multiple account balances
- Transfer money between accounts
- View transfer history

✨ **Summary**

- Category-wise expense breakdown
- Category-wise income breakdown
- Visual charts and tables
- Period-based analysis

✨ **UI/UX**

- Responsive design (mobile, tablet, desktop)
- Dark sidebar navigation
- Color-coded transactions
- Modal dialogs for actions
- Real-time updates

## Components

### AddTransactionModal

Modal for adding income and expense transactions with:

- Two tabs (Income/Expense)
- Category selection
- Division (Office/Personal)
- Account selection
- Date/Time picker
- Description field

### Dashboard

Displays summary cards:

- Total Income (green)
- Total Expense (red)
- Balance (blue)
- Income vs Expense chart

### TransactionTable

Interactive transaction history with:

- Sortable columns
- Category and emoji display
- Edit/Delete buttons
- 12-hour edit restriction indicator

### AccountTransfer

Account management with:

- Account balance display
- Transfer form
- Transfer history
- Balance updates

### Summary

Category-wise breakdowns with:

- Pie charts for visualization
- Table summary with amounts
- Income and expense separated
- Period selection

## API Integration

All API calls are made through `src/services/api.js`:

```javascript
import { transactionAPI, dashboardAPI, accountAPI } from "./services/api";

// Transaction APIs
transactionAPI.addTransaction(data);
transactionAPI.getTransactions(filters);
transactionAPI.updateTransaction(id, data);
transactionAPI.deleteTransaction(id);

// Dashboard APIs
dashboardAPI.getDashboardData(period);
dashboardAPI.getExpenseSummary(period);
dashboardAPI.getIncomeSummary(period);

// Account APIs
accountAPI.getAccounts();
accountAPI.transferAmount(data);
accountAPI.getTransferHistory();
```

## Utilities

### `utils.js` provides:

- `formatCurrency()` - Format numbers as currency with ₹ symbol
- `formatDate()` - Format dates in DD/MM/YYYY format
- `formatDateTime()` - Format date and time
- `getCategoryColor()` - Get color for category
- `getCategoryEmoji()` - Get emoji for category
- `canEditTransaction()` - Check if transaction can be edited
- `getTimeElapsed()` - Calculate hours since creation

## Styling

- **Tailwind CSS** for all styling
- **Custom colors** for different transaction types
- **Responsive breakpoints** for all screen sizes
- **Dark mode sidebar** with white text
- **Color-coded categories** for better UX

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Tips

1. **Hot Reload**: Vite provides instant hot module replacement
2. **Debugging**: Use React DevTools browser extension
3. **API Debugging**: Use Network tab in browser DevTools
4. **Tailwind**: Use IntelliSense for class names

## Environment Variables

```
VITE_API_URL=http://localhost:5000/api
```

## Build & Deployment

### Local Build

```bash
npm run build
npm run preview
```

### Production Deployment

```bash
npm run build
# Deploy the 'dist' folder to your hosting service
```

## Performance

- Code splitting with Vite
- Lazy loading of routes
- Optimized re-renders with React hooks
- Efficient chart rendering

## Troubleshooting

**Issue**: API connection fails

- Ensure backend server is running on port 5000
- Check `.env` file API URL
- Verify CORS is enabled on backend

**Issue**: Styles not loading

- Clear node_modules and reinstall
- Restart dev server
- Check Tailwind CSS configuration

**Issue**: Charts not displaying

- Verify Chart.js is installed
- Check browser console for errors
- Ensure data is coming from API

## Support

For issues or questions, refer to the main project documentation.
