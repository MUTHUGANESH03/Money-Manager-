import express from 'express';
import {
  getAccounts,
  getAccount,
  transferAmount,
  getTransferHistory,
} from '../controllers/accountController.js';

const router = express.Router();

router.get('/', getAccounts);
router.get('/:name', getAccount);
router.post('/transfer', transferAmount);
router.get('/history/all', getTransferHistory);

export default router;
