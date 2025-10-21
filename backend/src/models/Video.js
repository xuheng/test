const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema({
  account: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'DouyinAccount',
    required: true
  },
  title: {
    type: String,
    required: [true, '请提供视频标题'],
    maxlength: [100, '标题不能超过100个字符']
  },
  description: {
    type: String,
    maxlength: [500, '描述不能超过500个字符']
  },
  videoUrl: {
    type: String,
    required: true
  },
  coverUrl: {
    type: String,
    default: ''
  },
  duration: {
    type: Number,
    default: 0
  },
  itemId: {
    type: String,
    unique: true,
    sparse: true
  },
  status: {
    type: String,
    enum: ['draft', 'scheduled', 'published', 'failed'],
    default: 'draft'
  },
  publishedAt: {
    type: Date
  },
  scheduledAt: {
    type: Date
  },
  // 数据统计
  statistics: {
    viewCount: { type: Number, default: 0 },
    likeCount: { type: Number, default: 0 },
    commentCount: { type: Number, default: 0 },
    shareCount: { type: Number, default: 0 },
    downloadCount: { type: Number, default: 0 }
  },
  tags: [{
    type: String
  }],
  location: {
    name: String,
    latitude: Number,
    longitude: Number
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

videoSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Video', videoSchema);
