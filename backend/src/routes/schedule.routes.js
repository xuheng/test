const express = require('express');
const router = express.Router();
const {
  getScheduledVideos,
  cancelSchedule
} = require('../controllers/schedule.controller');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/', getScheduledVideos);
router.post('/:id/cancel', cancelSchedule);

module.exports = router;
