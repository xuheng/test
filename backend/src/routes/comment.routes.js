const express = require('express');
const router = express.Router();
const {
  getComments,
  replyComment,
  deleteComment,
  syncVideoComments
} = require('../controllers/comment.controller');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/', getComments);
router.post('/:id/reply', replyComment);
router.delete('/:id', deleteComment);
router.post('/sync/:videoId', syncVideoComments);

module.exports = router;
