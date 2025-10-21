const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema({
  account: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'DouyinAccount',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  metrics: {
    // 粉丝数据
    followersGained: { type: Number, default: 0 },
    followersLost: { type: Number, default: 0 },
    totalFollowers: { type: Number, default: 0 },

    // 视频数据
    videosPublished: { type: Number, default: 0 },
    totalViews: { type: Number, default: 0 },
    totalLikes: { type: Number, default: 0 },
    totalComments: { type: Number, default: 0 },
    totalShares: { type: Number, default: 0 },

    // 互动率
    engagementRate: { type: Number, default: 0 },
    averageViewDuration: { type: Number, default: 0 },

    // 热门视频
    topVideo: {
      videoId: { type: mongoose.Schema.Types.ObjectId, ref: 'Video' },
      views: Number
    }
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// 创建复合索引
analyticsSchema.index({ account: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('Analytics', analyticsSchema);
