const express = require('express');
const router = express.Router();
const {
  getAccountAnalytics,
  getAccountOverview,
  createDailyAnalytics,
  getAllAccountsSummary
} = require('../controllers/analytics.controller');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/summary', getAllAccountsSummary);
router.get('/account', getAccountAnalytics);
router.get('/account/:accountId/overview', getAccountOverview);
router.post('/daily', createDailyAnalytics);

module.exports = router;
