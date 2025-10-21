const DouyinAccount = require('../models/DouyinAccount');

// 获取所有抖音账号
exports.getAccounts = async (req, res) => {
  try {
    const accounts = await DouyinAccount.find({ user: req.user.id })
      .select('-accessToken -refreshToken')
      .sort('-createdAt');

    res.json({
      success: true,
      count: accounts.length,
      data: accounts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 获取单个账号详情
exports.getAccount = async (req, res) => {
  try {
    const account = await DouyinAccount.findOne({
      _id: req.params.id,
      user: req.user.id
    }).select('-accessToken -refreshToken');

    if (!account) {
      return res.status(404).json({
        success: false,
        message: '账号不存在'
      });
    }

    res.json({
      success: true,
      data: account
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 添加抖音账号
exports.addAccount = async (req, res) => {
  try {
    const { nickname, douyinId, accessToken, refreshToken } = req.body;

    const accountExists = await DouyinAccount.findOne({ douyinId });

    if (accountExists) {
      return res.status(400).json({
        success: false,
        message: '该抖音账号已添加'
      });
    }

    const tokenExpireAt = new Date();
    tokenExpireAt.setDate(tokenExpireAt.getDate() + 30);

    const account = await DouyinAccount.create({
      user: req.user.id,
      nickname,
      douyinId,
      accessToken,
      refreshToken,
      tokenExpireAt
    });

    const accountData = account.toObject();
    delete accountData.accessToken;
    delete accountData.refreshToken;

    res.status(201).json({
      success: true,
      data: accountData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 更新账号信息
exports.updateAccount = async (req, res) => {
  try {
    const account = await DouyinAccount.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!account) {
      return res.status(404).json({
        success: false,
        message: '账号不存在'
      });
    }

    const { nickname, description, isActive } = req.body;

    if (nickname) account.nickname = nickname;
    if (description !== undefined) account.description = description;
    if (isActive !== undefined) account.isActive = isActive;

    await account.save();

    const accountData = account.toObject();
    delete accountData.accessToken;
    delete accountData.refreshToken;

    res.json({
      success: true,
      data: accountData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 删除账号
exports.deleteAccount = async (req, res) => {
  try {
    const account = await DouyinAccount.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!account) {
      return res.status(404).json({
        success: false,
        message: '账号不存在'
      });
    }

    await account.deleteOne();

    res.json({
      success: true,
      message: '账号已删除'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 同步账号数据
exports.syncAccount = async (req, res) => {
  try {
    const account = await DouyinAccount.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!account) {
      return res.status(404).json({
        success: false,
        message: '账号不存在'
      });
    }

    // 这里应该调用抖音API获取最新数据
    // 示例：模拟数据更新
    account.followers = Math.floor(Math.random() * 10000);
    account.totalLikes = Math.floor(Math.random() * 100000);
    account.lastSyncAt = new Date();

    await account.save();

    const accountData = account.toObject();
    delete accountData.accessToken;
    delete accountData.refreshToken;

    res.json({
      success: true,
      data: accountData,
      message: '账号数据已同步'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
