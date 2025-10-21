const mongoose = require('mongoose');

const douyinAccountSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  nickname: {
    type: String,
    required: [true, '请提供抖音账号昵称']
  },
  douyinId: {
    type: String,
    required: [true, '请提供抖音ID'],
    unique: true
  },
  avatar: {
    type: String,
    default: ''
  },
  description: {
    type: String,
    default: ''
  },
  accessToken: {
    type: String,
    required: true,
    select: false
  },
  refreshToken: {
    type: String,
    required: true,
    select: false
  },
  tokenExpireAt: {
    type: Date,
    required: true
  },
  followers: {
    type: Number,
    default: 0
  },
  following: {
    type: Number,
    default: 0
  },
  totalLikes: {
    type: Number,
    default: 0
  },
  totalVideos: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  },
  lastSyncAt: {
    type: Date,
    default: Date.now
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('DouyinAccount', douyinAccountSchema);
