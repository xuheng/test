const Comment = require('../models/Comment');
const Video = require('../models/Video');
const DouyinAccount = require('../models/DouyinAccount');

// 获取评论列表
exports.getComments = async (req, res) => {
  try {
    const { videoId, isReplied, page = 1, limit = 20 } = req.query;

    if (!videoId) {
      return res.status(400).json({
        success: false,
        message: '请提供视频ID'
      });
    }

    const video = await Video.findById(videoId).populate('account');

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
        message: '无权访问该视频的评论'
      });
    }

    const query = { video: videoId };
    if (isReplied !== undefined) {
      query.isReplied = isReplied === 'true';
    }

    const comments = await Comment.find(query)
      .sort('-createdAt')
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await Comment.countDocuments(query);

    res.json({
      success: true,
      count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      data: comments
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 回复评论
exports.replyComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { content } = req.body;

    const comment = await Comment.findById(id).populate({
      path: 'video',
      populate: { path: 'account' }
    });

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: '评论不存在'
      });
    }

    const account = await DouyinAccount.findOne({
      _id: comment.video.account._id,
      user: req.user.id
    });

    if (!account) {
      return res.status(403).json({
        success: false,
        message: '无权回复该评论'
      });
    }

    // 这里应该调用抖音API回复评论
    comment.isReplied = true;
    comment.reply = {
      content,
      repliedAt: new Date()
    };

    await comment.save();

    res.json({
      success: true,
      data: comment,
      message: '回复成功'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 删除评论
exports.deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id).populate({
      path: 'video',
      populate: { path: 'account' }
    });

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: '评论不存在'
      });
    }

    const account = await DouyinAccount.findOne({
      _id: comment.video.account._id,
      user: req.user.id
    });

    if (!account) {
      return res.status(403).json({
        success: false,
        message: '无权删除该评论'
      });
    }

    // 这里应该调用抖音API删除评论
    await comment.deleteOne();

    res.json({
      success: true,
      message: '评论已删除'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 同步视频评论
exports.syncVideoComments = async (req, res) => {
  try {
    const { videoId } = req.params;

    const video = await Video.findById(videoId).populate('account');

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
        message: '无权同步该视频的评论'
      });
    }

    // 这里应该调用抖音API获取最新评论
    // 示例：创建模拟评论数据
    const mockComments = [
      {
        video: videoId,
        commentId: 'comment_' + Date.now() + '_1',
        content: '这个视频太棒了！',
        author: {
          nickname: '用户' + Math.floor(Math.random() * 1000),
          avatar: '',
          userId: 'user_' + Math.floor(Math.random() * 10000)
        },
        likeCount: Math.floor(Math.random() * 100)
      }
    ];

    // 仅用于演示，实际应该批量插入从API获取的评论
    // await Comment.insertMany(mockComments);

    res.json({
      success: true,
      message: '评论同步成功',
      count: mockComments.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
