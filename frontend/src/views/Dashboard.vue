<template>
  <div class="dashboard">
    <el-row :gutter="20">
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon" style="background-color: #409eff">
              <el-icon :size="30"><User /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ summary.totalAccounts || 0 }}</div>
              <div class="stat-label">管理账号数</div>
            </div>
          </div>
        </el-card>
      </el-col>

      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon" style="background-color: #67c23a">
              <el-icon :size="30"><UserFilled /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ formatNumber(summary.totalFollowers) }}</div>
              <div class="stat-label">总粉丝数</div>
            </div>
          </div>
        </el-card>
      </el-col>

      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon" style="background-color: #e6a23c">
              <el-icon :size="30"><VideoCamera /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ summary.publishedVideos || 0 }}</div>
              <div class="stat-label">已发布视频</div>
            </div>
          </div>
        </el-card>
      </el-col>

      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon" style="background-color: #f56c6c">
              <el-icon :size="30"><View /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ formatNumber(summary.statistics?.totalViews) }}</div>
              <div class="stat-label">总播放量</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px">
      <el-col :span="12">
        <el-card>
          <template #header>
            <span>互动数据</span>
          </template>
          <div class="data-grid">
            <div class="data-item">
              <div class="data-label">点赞数</div>
              <div class="data-value">{{ formatNumber(summary.statistics?.totalLikes) }}</div>
            </div>
            <div class="data-item">
              <div class="data-label">评论数</div>
              <div class="data-value">{{ formatNumber(summary.statistics?.totalComments) }}</div>
            </div>
            <div class="data-item">
              <div class="data-label">分享数</div>
              <div class="data-value">{{ formatNumber(summary.statistics?.totalShares) }}</div>
            </div>
          </div>
        </el-card>
      </el-col>

      <el-col :span="12">
        <el-card>
          <template #header>
            <span>视频统计</span>
          </template>
          <div class="data-grid">
            <div class="data-item">
              <div class="data-label">总视频数</div>
              <div class="data-value">{{ summary.totalVideos || 0 }}</div>
            </div>
            <div class="data-item">
              <div class="data-label">已发布</div>
              <div class="data-value">{{ summary.publishedVideos || 0 }}</div>
            </div>
            <div class="data-item">
              <div class="data-label">草稿箱</div>
              <div class="data-value">{{ (summary.totalVideos || 0) - (summary.publishedVideos || 0) }}</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row style="margin-top: 20px">
      <el-col :span="24">
        <el-card>
          <template #header>
            <span>快速操作</span>
          </template>
          <div class="quick-actions">
            <el-button type="primary" icon="Plus" @click="$router.push('/accounts')">
              添加账号
            </el-button>
            <el-button type="success" icon="Upload" @click="$router.push('/videos')">
              上传视频
            </el-button>
            <el-button type="warning" icon="Clock" @click="$router.push('/schedule')">
              定时发布
            </el-button>
            <el-button type="info" icon="TrendCharts" @click="$router.push('/analytics')">
              查看分析
            </el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { analyticsAPI } from '@/api/analytics'

const summary = ref({})

const formatNumber = (num) => {
  if (!num) return 0
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + 'w'
  }
  return num
}

const loadSummary = async () => {
  try {
    const res = await analyticsAPI.getAllAccountsSummary()
    summary.value = res.data
  } catch (error) {
    console.error(error)
  }
}

onMounted(() => {
  loadSummary()
})
</script>

<style scoped>
.stat-card {
  height: 120px;
}

.stat-content {
  display: flex;
  align-items: center;
  gap: 20px;
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
}

.stat-info {
  flex: 1;
}

.stat-value {
  font-size: 28px;
  font-weight: bold;
  color: #333;
}

.stat-label {
  font-size: 14px;
  color: #999;
  margin-top: 5px;
}

.data-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.data-item {
  text-align: center;
}

.data-label {
  font-size: 14px;
  color: #999;
  margin-bottom: 10px;
}

.data-value {
  font-size: 24px;
  font-weight: bold;
  color: #333;
}

.quick-actions {
  display: flex;
  gap: 15px;
}
</style>
