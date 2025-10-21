const express = require('express');
const router = express.Router();
const {
  getAccounts,
  getAccount,
  addAccount,
  updateAccount,
  deleteAccount,
  syncAccount
} = require('../controllers/account.controller');
const { protect } = require('../middleware/auth');

router.use(protect);

router.route('/')
  .get(getAccounts)
  .post(addAccount);

router.route('/:id')
  .get(getAccount)
  .put(updateAccount)
  .delete(deleteAccount);

router.post('/:id/sync', syncAccount);

module.exports = router;
