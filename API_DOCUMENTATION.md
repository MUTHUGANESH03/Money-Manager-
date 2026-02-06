# 📚 Money Manager - API Documentation

Complete reference for all API endpoints and their usage.

## 📍 Base URL

```
http://localhost:5000/api
```

---

## 💰 Transaction Endpoints

### 1. Add Transaction

**POST** `/transactions/add`

Add a new income or expense transaction.

**Request Body:**

```json
{
  "type": "expense",
  "amount": 500,
  "category": "food",
  "division": "Personal",
  "description": "Lunch at restaurant",
  "date": "2024-02-05T12:30:00",
  "account": "Cash"
}
```

**Required Fields:**

- `type` (string): "income" or "expense"
- `amount` (number): Transaction amount (> 0)
- `category` (string): One of predefined categories
- `division` (string): "Office" or "Personal"
- `date` (string): ISO date-time format
- `account` (string): "Cash", "Bank", or "Wallet"

**Optional Fields:**

- `description` (string): Additional notes

**Response (201 Created):**

```json
{
  "message": "Transaction created successfully",
  "transaction": {
    "_id": "507f1f77bcf86cd799439011",
    "type": "expense",
    "amount": 500,
    "category": "food",
    "division": "Personal",
    "description": "Lunch at restaurant",
    "date": "2024-02-05T12:30:00.000Z",
    "account": "Cash",
    "createdAt": "2024-02-05T15:30:00.000Z",
    "updatedAt": "2024-02-05T15:30:00.000Z"
  }
}
```

**Errors:**

- `400`: Missing required fields
- `500`: Server error

---

### 2. Get All Transactions

**GET** `/transactions`

Retrieve all transactions with optional filtering.

**Query Parameters:**

```
?category=food&division=Personal&startDate=2024-02-01&endDate=2024-02-05
```

**Parameters:**

- `category` (optional): Filter by category
- `division` (optional): Filter by "Office" or "Personal"
- `startDate` (optional): Start date (YYYY-MM-DD)
- `endDate` (optional): End date (YYYY-MM-DD)

**Response (200 OK):**

```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "type": "expense",
    "amount": 500,
    "category": "food",
    "division": "Personal",
    "description": "Lunch",
    "date": "2024-02-05T12:30:00.000Z",
    "account": "Cash",
    "createdAt": "2024-02-05T15:30:00.000Z",
    "updatedAt": "2024-02-05T15:30:00.000Z"
  }
]
```

---

### 3. Get Transaction by ID

**GET** `/transactions/:id`

Retrieve a specific transaction.

**URL Parameters:**

- `id` (string): Transaction ID

**Response (200 OK):**

```json
{
  "_id": "507f1f77bcf86cd799439011",
  "type": "expense",
  "amount": 500,
  "category": "food",
  "division": "Personal",
  "description": "Lunch",
  "date": "2024-02-05T12:30:00.000Z",
  "account": "Cash",
  "createdAt": "2024-02-05T15:30:00.000Z",
  "updatedAt": "2024-02-05T15:30:00.000Z"
}
```

**Errors:**

- `404`: Transaction not found
- `500`: Server error

---

### 4. Update Transaction

**PUT** `/transactions/:id`

Update an existing transaction (within 12 hours).

**URL Parameters:**

- `id` (string): Transaction ID

**Request Body:**

```json
{
  "amount": 600,
  "category": "food",
  "description": "Updated lunch",
  "date": "2024-02-05T12:30:00"
}
```

**Response (200 OK):**

```json
{
  "message": "Transaction updated successfully",
  "transaction": {
    "_id": "507f1f77bcf86cd799439011",
    "type": "expense",
    "amount": 600,
    "category": "food",
    "division": "Personal",
    "description": "Updated lunch",
    "date": "2024-02-05T12:30:00.000Z",
    "account": "Cash",
    "createdAt": "2024-02-05T15:30:00.000Z",
    "updatedAt": "2024-02-05T15:45:00.000Z"
  }
}
```

**Errors:**

- `403`: Edit time exceeded 12 hours
- `404`: Transaction not found
- `500`: Server error

---

### 5. Delete Transaction

**DELETE** `/transactions/:id`

Delete a transaction.

**URL Parameters:**

- `id` (string): Transaction ID

**Response (200 OK):**

```json
{
  "message": "Transaction deleted successfully"
}
```

**Errors:**

- `404`: Transaction not found
- `500`: Server error

---

## 📊 Dashboard Endpoints

### 1. Get Dashboard Data

**GET** `/dashboard/data`

Get summary data for a specific period.

**Query Parameters:**

```
?period=monthly
```

**Parameters:**

- `period` (optional): "weekly", "monthly", or "yearly" (default: monthly)

**Response (200 OK):**

```json
{
  "period": "monthly",
  "totalIncome": 50000,
  "totalExpense": 15000,
  "balance": 35000,
  "transactionCount": 25,
  "startDate": "2024-02-01T00:00:00.000Z",
  "endDate": "2024-02-05T15:30:00.000Z"
}
```

---

### 2. Get Expense Summary

**GET** `/dashboard/expense-summary`

Get category-wise expense breakdown.

**Query Parameters:**

```
?period=monthly
```

**Parameters:**

- `period` (optional): "weekly", "monthly", or "yearly"

**Response (200 OK):**

```json
{
  "period": "monthly",
  "summary": [
    {
      "category": "food",
      "amount": 5000
    },
    {
      "category": "fuel",
      "amount": 3000
    },
    {
      "category": "utilities",
      "amount": 2000
    }
  ],
  "totalExpense": 10000
}
```

---

### 3. Get Income Summary

**GET** `/dashboard/income-summary`

Get category-wise income breakdown.

**Query Parameters:**

```
?period=monthly
```

**Parameters:**

- `period` (optional): "weekly", "monthly", or "yearly"

**Response (200 OK):**

```json
{
  "period": "monthly",
  "summary": [
    {
      "category": "salary",
      "amount": 50000
    },
    {
      "category": "bonus",
      "amount": 10000
    }
  ],
  "totalIncome": 60000
}
```

---

## 💳 Account Endpoints

### 1. Get All Accounts

**GET** `/accounts`

Retrieve all accounts with their balances.

**Response (200 OK):**

```json
[
  {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Cash",
    "balance": 10000
  },
  {
    "_id": "507f1f77bcf86cd799439013",
    "name": "Bank",
    "balance": 50000
  },
  {
    "_id": "507f1f77bcf86cd799439014",
    "name": "Wallet",
    "balance": 5000
  }
]
```

---

### 2. Get Single Account

**GET** `/accounts/:name`

Get specific account details.

**URL Parameters:**

- `name` (string): "Cash", "Bank", or "Wallet"

**Response (200 OK):**

```json
{
  "_id": "507f1f77bcf86cd799439012",
  "name": "Cash",
  "balance": 10000
}
```

**Errors:**

- `404`: Account not found

---

### 3. Transfer Amount

**POST** `/accounts/transfer`

Transfer money between accounts.

**Request Body:**

```json
{
  "fromAccount": "Cash",
  "toAccount": "Bank",
  "amount": 5000,
  "description": "Transfer to savings"
}
```

**Required Fields:**

- `fromAccount` (string): Source account
- `toAccount` (string): Destination account
- `amount` (number): Amount to transfer (> 0)

**Optional Fields:**

- `description` (string): Reason for transfer

**Response (200 OK):**

```json
{
  "message": "Transfer completed successfully",
  "transfer": {
    "_id": "507f1f77bcf86cd799439015",
    "fromAccount": "Cash",
    "toAccount": "Bank",
    "amount": 5000,
    "description": "Transfer to savings",
    "createdAt": "2024-02-05T15:30:00.000Z"
  },
  "fromAccountBalance": 5000,
  "toAccountBalance": 55000
}
```

**Errors:**

- `400`: Same source and destination, insufficient balance, or invalid amount
- `404`: Account not found
- `500`: Server error

---

### 4. Get Transfer History

**GET** `/accounts/history/all`

Get all transfers between accounts.

**Response (200 OK):**

```json
[
  {
    "_id": "507f1f77bcf86cd799439015",
    "fromAccount": "Cash",
    "toAccount": "Bank",
    "amount": 5000,
    "description": "Transfer to savings",
    "createdAt": "2024-02-05T15:30:00.000Z"
  }
]
```

---

## 📋 Category Options

### Expense Categories

- `fuel` ⛽
- `food` 🍔
- `movie` 🎬
- `loan` 💳
- `medical` ⚕️
- `utilities` 💡
- `entertainment` 🎉
- `shopping` 🛍️
- `transport` 🚗
- `other` 📌

### Income Categories

- `salary` 💰
- `bonus` 🎁
- `investment` 📈
- `other` 📌

---

## 🔄 Common Response Patterns

### Success Response (200)

```json
{
  "message": "Operation successful",
  "data": {}
}
```

### Error Response (400/403/404/500)

```json
{
  "message": "Error description",
  "error": "Detailed error message"
}
```

---

## ⏰ Time Restrictions

- **Edit Window**: 12 hours from transaction creation
- **After 12 hours**: Edit button disabled, returns 403 error
- **Delete**: Always allowed
- **Timestamp**: All times in UTC

---

## 🧪 Example cURL Commands

### Add Transaction

```bash
curl -X POST http://localhost:5000/api/transactions/add \
  -H "Content-Type: application/json" \
  -d '{
    "type": "expense",
    "amount": 500,
    "category": "food",
    "division": "Personal",
    "description": "Lunch",
    "date": "2024-02-05T12:30:00",
    "account": "Cash"
  }'
```

### Get Dashboard Data

```bash
curl http://localhost:5000/api/dashboard/data?period=monthly
```

### Transfer Money

```bash
curl -X POST http://localhost:5000/api/accounts/transfer \
  -H "Content-Type: application/json" \
  -d '{
    "fromAccount": "Cash",
    "toAccount": "Bank",
    "amount": 5000
  }'
```

---

## 📞 Support

For issues or questions about the API, refer to the backend README.md file.
