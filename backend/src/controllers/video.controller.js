const Video = require('../models/Video');
const DouyinAccount = require('../models/DouyinAccount');

// 获取视频列表
exports.getVideos = async (req, res) => {
  try {
    const { accountId, status, page = 1, limit = 10 } = req.query;

    const query = {};

    if (accountId) {
      const account = await DouyinAccount.findOne({
        _id: accountId,
        user: req.user.id
      });

      if (!account) {
        return res.status(404).json({
          success: false,
          message: '账号不存在'
        });
      }

      query.account = accountId;
    } else {
      const accounts = await DouyinAccount.find({ user: req.user.id });
      query.account = { $in: accounts.map(acc => acc._id) };
    }

    if (status) {
      query.status = status;
    }

    const videos = await Video.find(query)
      .populate('account', 'nickname douyinId')
      .sort('-createdAt')
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await Video.countDocuments(query);

    res.json({
      success: true,
      count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      data: videos
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 获取视频详情
exports.getVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id)
      .populate('account', 'nickname douyinId avatar');

    if (!video) {
      return res.status(404).json({
        success: false,
        message: '视频不存在'
      });
    }

    const account = await DouyinAccount.findOne({
      _id: video.account._id,
      user: req.user.id
    });

    if (!account) {
      return res.status(403).json({
        success: false,
        message: '无权访问该视频'
      });
    }

    res.json({
      success: true,
      data: video
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 创建视频
exports.createVideo = async (req, res) => {
  try {
    const { accountId, title, description, videoUrl, coverUrl, tags, scheduledAt } = req.body;

    const account = await DouyinAccount.findOne({
      _id: accountId,
      user: req.user.id
    });

    if (!account) {
      return res.status(404).json({
        success: false,
        message: '账号不存在'
      });
    }

    const videoData = {
      account: accountId,
      title,
      description,
      videoUrl,
      coverUrl,
      tags,
      status: scheduledAt ? 'scheduled' : 'draft'
    };

    if (scheduledAt) {
      videoData.scheduledAt = scheduledAt;
    }

    const video = await Video.create(videoData);

    res.status(201).json({
      success: true,
      data: video
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 更新视频
exports.updateVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({
        success: false,
        message: '视频不存在'
      });
    }

    const account = await DouyinAccount.findOne({
      _id: video.account,
      user: req.user.id
    });

    if (!account) {
      return res.status(403).json({
        success: false,
        message: '无权修改该视频'
      });
    }

    const { title, description, tags, scheduledAt } = req.body;

    if (title) video.title = title;
    if (description !== undefined) video.description = description;
    if (tags) video.tags = tags;
    if (scheduledAt) {
      video.scheduledAt = scheduledAt;
      video.status = 'scheduled';
    }

    await video.save();

    res.json({
      success: true,
      data: video
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 删除视频
exports.deleteVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({
        success: false,
        message: '视频不存在'
      });
    }

    const account = await DouyinAccount.findOne({
      _id: video.account,
      user: req.user.id
    });

    if (!account) {
      return res.status(403).json({
        success: false,
        message: '无权删除该视频'
      });
    }

    await video.deleteOne();

    res.json({
      success: true,
      message: '视频已删除'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 发布视频
exports.publishVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({
        success: false,
        message: '视频不存在'
      });
    }

    const account = await DouyinAccount.findOne({
      _id: video.account,
      user: req.user.id
    });

    if (!account) {
      return res.status(403).json({
        success: false,
        message: '无权发布该视频'
      });
    }

    // 这里应该调用抖音API发布视频
    // 示例：模拟发布成功
    video.status = 'published';
    video.publishedAt = new Date();
    video.itemId = 'mock_item_' + Date.now();

    await video.save();

    res.json({
      success: true,
      data: video,
      message: '视频发布成功'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
