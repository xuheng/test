# 抖音运营平台

一个功能完善的抖音运营管理平台，帮助您高效管理多个抖音账号、内容发布、数据分析等。

## 功能特性

### 核心功能

- **多账号管理** - 支持管理多个抖音账号，统一管理粉丝、作品数据
- **内容管理** - 视频上传、编辑、发布，支持草稿箱
- **定时发布** - 设置视频定时发布，自动化内容运营
- **数据分析** - 实时查看播放量、点赞、评论等数据指标
- **评论管理** - 查看和回复视频评论，提升互动率
- **数据概览** - 直观的数据看板，一目了然掌握运营状况

### 技术栈

**后端**
- Node.js + Express - 服务端框架
- MongoDB + Mongoose - 数据库
- JWT - 身份认证
- BCrypt - 密码加密

**前端**
- Vue 3 - 渐进式 JavaScript 框架
- Element Plus - UI 组件库
- Pinia - 状态管理
- Vue Router - 路由管理
- Axios - HTTP 客户端
- Vite - 构建工具

## 项目结构

```
.
├── backend/                 # 后端代码
│   ├── src/
│   │   ├── config/         # 配置文件
│   │   ├── controllers/    # 控制器
│   │   ├── models/         # 数据模型
│   │   ├── routes/         # 路由
│   │   ├── middleware/     # 中间件
│   │   ├── utils/          # 工具函数
│   │   └── index.js        # 入口文件
│   ├── uploads/            # 文件上传目录
│   ├── package.json
│   └── .env.example        # 环境变量示例
│
└── frontend/               # 前端代码
    ├── src/
    │   ├── api/           # API 接口
    │   ├── components/    # 组件
    │   ├── views/         # 页面视图
    │   ├── router/        # 路由配置
    │   ├── store/         # 状态管理
    │   ├── assets/        # 静态资源
    │   ├── App.vue        # 根组件
    │   └── main.js        # 入口文件
    ├── public/
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## 快速开始

### 环境要求

- Node.js >= 14.0
- MongoDB >= 4.0
- npm 或 yarn

### 安装步骤

#### 1. 克隆项目

```bash
git clone <repository-url>
cd test
```

#### 2. 安装后端依赖

```bash
cd backend
npm install
```

#### 3. 配置环境变量

复制 `.env.example` 为 `.env` 并配置：

```bash
cp .env.example .env
```

编辑 `.env` 文件：

```env
PORT=3000
HOST=0.0.0.0
MONGODB_URI=mongodb://localhost:27017/douyin_operation
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRE=7d
NODE_ENV=development

# 抖音开放平台配置（可选）
DOUYIN_CLIENT_KEY=your_client_key
DOUYIN_CLIENT_SECRET=your_client_secret
```

#### 4. 启动后端服务

```bash
# 开发模式
npm run dev

# 生产模式
npm start
```

后端服务将在 `http://localhost:3000` 启动

#### 5. 安装前端依赖

```bash
cd ../frontend
npm install
```

#### 6. 配置前端环境变量（可选）

```bash
cp .env.example .env
```

编辑 `.env` 文件（如需远程访问后端）：

```env
# 本地开发
VITE_API_URL=http://localhost:3000

# 远程访问（将 <your-ip> 替换为实际的服务器 IP）
# VITE_API_URL=http://<your-ip>:3000
```

#### 7. 启动前端开发服务器

```bash
npm run dev
```

前端服务将在 `http://localhost:8080` 启动

## API 文档

### 认证接口

- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 用户登录
- `GET /api/auth/me` - 获取当前用户信息
- `PUT /api/auth/profile` - 更新用户信息

### 账号管理

- `GET /api/accounts` - 获取账号列表
- `POST /api/accounts` - 添加抖音账号
- `GET /api/accounts/:id` - 获取账号详情
- `PUT /api/accounts/:id` - 更新账号信息
- `DELETE /api/accounts/:id` - 删除账号
- `POST /api/accounts/:id/sync` - 同步账号数据

### 视频管理

- `GET /api/videos` - 获取视频列表
- `POST /api/videos` - 创建视频
- `GET /api/videos/:id` - 获取视频详情
- `PUT /api/videos/:id` - 更新视频
- `DELETE /api/videos/:id` - 删除视频
- `POST /api/videos/:id/publish` - 发布视频

### 数据分析

- `GET /api/analytics/summary` - 获取所有账号汇总
- `GET /api/analytics/account` - 获取账号分析数据
- `GET /api/analytics/account/:id/overview` - 获取账号概览

### 评论管理

- `GET /api/comments` - 获取评论列表
- `POST /api/comments/:id/reply` - 回复评论
- `DELETE /api/comments/:id` - 删除评论
- `POST /api/comments/sync/:videoId` - 同步视频评论

### 定时发布

- `GET /api/schedules` - 获取定时任务列表
- `POST /api/schedules/:id/cancel` - 取消定时任务

## 远程访问配置

本项目已配置支持远程访问，可以通过局域网或公网 IP 访问应用。

### 获取访问地址

#### 1. 获取服务器 IP 地址

**Linux/Mac:**
```bash
# 获取局域网 IP
ip addr show | grep inet

# 或者
ifconfig | grep inet
```

**Windows:**
```cmd
ipconfig
```

#### 2. 访问地址

启动服务后，可以通过以下地址访问：

- **前端访问地址**: `http://<your-ip>:8080`
- **后端 API 地址**: `http://<your-ip>:3000`
- **健康检查**: `http://<your-ip>:3000/health`

将 `<your-ip>` 替换为你的服务器 IP 地址，例如：
- 局域网访问: `http://192.168.1.100:8080`
- 公网访问: `http://123.45.67.89:8080`

### 配置说明

#### 后端配置

后端默认监听 `0.0.0.0`，允许所有网络接口访问。可在 `.env` 中配置：

```env
HOST=0.0.0.0  # 允许远程访问
# HOST=127.0.0.1  # 仅本地访问
```

#### 前端配置

前端开发服务器已配置 `host: '0.0.0.0'`，支持远程访问。

如需从远程客户端访问远程服务器的后端，需配置 `.env`:

```env
VITE_API_URL=http://<your-server-ip>:3000
```

### 防火墙配置

如果无法访问，请检查防火墙设置：

**Linux (UFW):**
```bash
sudo ufw allow 3000
sudo ufw allow 8080
```

**Linux (firewalld):**
```bash
sudo firewall-cmd --permanent --add-port=3000/tcp
sudo firewall-cmd --permanent --add-port=8080/tcp
sudo firewall-cmd --reload
```

**云服务器**: 在安全组/防火墙规则中开放 3000 和 8080 端口

### 注意事项

1. **安全性**: 生产环境建议配置 HTTPS 和访问控制
2. **CORS**: 后端已配置 CORS，支持跨域访问
3. **网络**: 确保客户端和服务器在同一网络或服务器有公网 IP
4. **端口占用**: 确保 3000 和 8080 端口未被占用

## 使用说明

### 1. 注册/登录

首次使用需要注册账号，然后使用邮箱和密码登录。

### 2. 添加抖音账号

在"账号管理"页面添加您的抖音账号，需要提供：
- 抖音昵称
- 抖音ID
- Access Token（从抖音开放平台获取）
- Refresh Token

### 3. 管理视频内容

在"内容管理"页面可以：
- 查看所有视频
- 上传新视频
- 编辑视频信息
- 设置定时发布
- 立即发布视频

### 4. 查看数据分析

在"数据分析"页面可以查看：
- 粉丝增长趋势
- 视频播放数据
- 热门视频排行
- 互动数据统计

## 部署说明

### 后端部署

1. 安装依赖：`npm install`
2. 配置环境变量
3. 构建：`npm run build`（如果有构建步骤）
4. 启动：`npm start`
5. 建议使用 PM2 进行进程管理

### 前端部署

1. 安装依赖：`npm install`
2. 构建：`npm run build`
3. 将 `dist` 目录部署到静态服务器（Nginx、Apache等）

### Docker 部署（可选）

```bash
# 构建镜像
docker-compose build

# 启动服务
docker-compose up -d
```

## 注意事项

1. **安全性**
   - 请务必修改 `.env` 中的 `JWT_SECRET`
   - 生产环境建议使用 HTTPS
   - 定期更新依赖包以修复安全漏洞

2. **抖音API**
   - 本项目需要对接抖音开放平台API
   - 请先在抖音开放平台注册应用获取凭证
   - 参考文档：https://developer.open-douyin.com/

3. **数据库**
   - 定期备份 MongoDB 数据
   - 生产环境建议启用副本集

## 开发计划

- [ ] 视频上传功能完善
- [ ] 数据可视化图表
- [ ] 批量操作功能
- [ ] 导出数据报表
- [ ] 移动端适配
- [ ] 微信公众号集成

## 贡献指南

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License

## 联系方式

如有问题或建议，请提交 Issue。