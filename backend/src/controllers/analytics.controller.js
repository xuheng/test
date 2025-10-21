const Analytics = require('../models/Analytics');
const DouyinAccount = require('../models/DouyinAccount');
const Video = require('../models/Video');

// 获取账号数据分析
exports.getAccountAnalytics = async (req, res) => {
  try {
    const { accountId, startDate, endDate } = req.query;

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

    const query = { account: accountId };

    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    const analytics = await Analytics.find(query)
      .sort('date')
      .populate('metrics.topVideo.videoId', 'title');

    res.json({
      success: true,
      data: analytics
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 获取账号概览统计
exports.getAccountOverview = async (req, res) => {
  try {
    const { accountId } = req.params;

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

    // 获取视频总数和各状态视频数
    const videoStats = await Video.aggregate([
      { $match: { account: account._id } },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
          totalViews: { $sum: '$statistics.viewCount' },
          totalLikes: { $sum: '$statistics.likeCount' },
          totalComments: { $sum: '$statistics.commentCount' }
        }
      }
    ]);

    // 获取最近7天的趋势
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const recentAnalytics = await Analytics.find({
      account: accountId,
      date: { $gte: sevenDaysAgo }
    }).sort('date');

    // 获取表现最好的视频
    const topVideos = await Video.find({
      account: accountId,
      status: 'published'
    })
      .sort('-statistics.viewCount')
      .limit(5)
      .select('title statistics publishedAt');

    res.json({
      success: true,
      data: {
        account: {
          nickname: account.nickname,
          followers: account.followers,
          totalLikes: account.totalLikes,
          totalVideos: account.totalVideos
        },
        videoStats,
        recentTrends: recentAnalytics,
        topVideos
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 创建每日分析数据
exports.createDailyAnalytics = async (req, res) => {
  try {
    const { accountId, date, metrics } = req.body;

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

    const analytics = await Analytics.create({
      account: accountId,
      date,
      metrics
    });

    res.status(201).json({
      success: true,
      data: analytics
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 获取所有账号的汇总数据
exports.getAllAccountsSummary = async (req, res) => {
  try {
    const accounts = await DouyinAccount.find({ user: req.user.id });
    const accountIds = accounts.map(acc => acc._id);

    const totalVideos = await Video.countDocuments({
      account: { $in: accountIds }
    });

    const publishedVideos = await Video.countDocuments({
      account: { $in: accountIds },
      status: 'published'
    });

    const videoStats = await Video.aggregate([
      { $match: { account: { $in: accountIds } } },
      {
        $group: {
          _id: null,
          totalViews: { $sum: '$statistics.viewCount' },
          totalLikes: { $sum: '$statistics.likeCount' },
          totalComments: { $sum: '$statistics.commentCount' },
          totalShares: { $sum: '$statistics.shareCount' }
        }
      }
    ]);

    const totalFollowers = accounts.reduce((sum, acc) => sum + acc.followers, 0);

    res.json({
      success: true,
      data: {
        totalAccounts: accounts.length,
        totalFollowers,
        totalVideos,
        publishedVideos,
        statistics: videoStats[0] || {
          totalViews: 0,
          totalLikes: 0,
          totalComments: 0,
          totalShares: 0
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
