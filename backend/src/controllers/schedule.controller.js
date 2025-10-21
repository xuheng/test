const Video = require('../models/Video');
const DouyinAccount = require('../models/DouyinAccount');

// 获取所有定时任务
exports.getScheduledVideos = async (req, res) => {
  try {
    const { accountId } = req.query;

    const query = { status: 'scheduled' };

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

    const scheduledVideos = await Video.find(query)
      .populate('account', 'nickname douyinId')
      .sort('scheduledAt');

    res.json({
      success: true,
      count: scheduledVideos.length,
      data: scheduledVideos
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 取消定时发布
exports.cancelSchedule = async (req, res) => {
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

    if (video.status !== 'scheduled') {
      return res.status(400).json({
        success: false,
        message: '该视频不是定时发布状态'
      });
    }

    video.status = 'draft';
    video.scheduledAt = undefined;
    await video.save();

    res.json({
      success: true,
      data: video,
      message: '已取消定时发布'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 执行定时发布（此函数应由定时任务调用）
exports.executeScheduledPublish = async () => {
  try {
    const now = new Date();

    const videosToPublish = await Video.find({
      status: 'scheduled',
      scheduledAt: { $lte: now }
    }).populate('account');

    for (const video of videosToPublish) {
      try {
        // 这里应该调用抖音API发布视频
        video.status = 'published';
        video.publishedAt = new Date();
        video.itemId = 'auto_published_' + Date.now();
        await video.save();

        console.log(`视频 ${video.title} 已自动发布`);
      } catch (error) {
        video.status = 'failed';
        await video.save();
        console.error(`视频 ${video.title} 发布失败:`, error);
      }
    }

    return {
      success: true,
      published: videosToPublish.length
    };
  } catch (error) {
    console.error('执行定时发布失败:', error);
    return {
      success: false,
      error: error.message
    };
  }
};
