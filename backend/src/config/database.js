const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`MongoDB 连接成功: ${conn.connection.host}`);
  } catch (error) {
    console.error(`数据库连接错误: ${error.message}`);
    console.warn('警告: 应用将在没有数据库连接的情况下继续运行（仅用于演示）');
    // process.exit(1); // 暂时注释掉，用于演示
  }
};

module.exports = connectDB;
