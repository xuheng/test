require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');

// 导入路由
const authRoutes = require('./routes/auth.routes');
const accountRoutes = require('./routes/account.routes');
const videoRoutes = require('./routes/video.routes');
const analyticsRoutes = require('./routes/analytics.routes');
const commentRoutes = require('./routes/comment.routes');
const scheduleRoutes = require('./routes/schedule.routes');

const app = express();

// 连接数据库
connectDB();

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 静态文件
app.use('/uploads', express.static('uploads'));

// 路由
app.use('/api/auth', authRoutes);
app.use('/api/accounts', accountRoutes);
app.use('/api/videos', videoRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/schedules', scheduleRoutes);

// 健康检查
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: '抖音运营平台API运行中' });
});

// 错误处理中间件
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: err.message || '服务器错误'
  });
});

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '0.0.0.0';

app.listen(PORT, HOST, () => {
  console.log(`服务器运行在 http://${HOST}:${PORT}`);
  if (HOST === '0.0.0.0') {
    console.log(`远程访问地址: http://<your-ip>:${PORT}`);
  }
});
