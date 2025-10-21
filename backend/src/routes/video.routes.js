const express = require('express');
const router = express.Router();
const {
  getVideos,
  getVideo,
  createVideo,
  updateVideo,
  deleteVideo,
  publishVideo
} = require('../controllers/video.controller');
const { protect } = require('../middleware/auth');

router.use(protect);

router.route('/')
  .get(getVideos)
  .post(createVideo);

router.route('/:id')
  .get(getVideo)
  .put(updateVideo)
  .delete(deleteVideo);

router.post('/:id/publish', publishVideo);

module.exports = router;
