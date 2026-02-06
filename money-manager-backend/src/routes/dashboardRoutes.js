import express from 'express';
import {
  getDashboardData,
  getExpenseSummary,
  getIncomeSummary,
} from '../controllers/dashboardController.js';

const router = express.Router();

router.get('/data', getDashboardData);
router.get('/expense-summary', getExpenseSummary);
router.get('/income-summary', getIncomeSummary);

export default router;
