<template>
  <div class="analytics">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>数据分析</span>
          <el-select v-model="selectedAccount" placeholder="选择账号" @change="loadAnalytics">
            <el-option
              v-for="account in accounts"
              :key="account._id"
              :label="account.nickname"
              :value="account._id"
            />
          </el-select>
        </div>
      </template>

      <div v-if="selectedAccount">
        <el-row :gutter="20">
          <el-col :span="6">
            <div class="stat-box">
              <div class="stat-label">粉丝数</div>
              <div class="stat-value">{{ overview.account?.followers.toLocaleString() }}</div>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="stat-box">
              <div class="stat-label">获赞数</div>
              <div class="stat-value">{{ overview.account?.totalLikes.toLocaleString() }}</div>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="stat-box">
              <div class="stat-label">作品数</div>
              <div class="stat-value">{{ overview.account?.totalVideos }}</div>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="stat-box">
              <div class="stat-label">总播放量</div>
              <div class="stat-value">{{ getTotalViews().toLocaleString() }}</div>
            </div>
          </el-col>
        </el-row>

        <el-divider />

        <h3 style="margin-bottom: 20px">热门视频 TOP 5</h3>
        <el-table :data="overview.topVideos" v-loading="loading">
          <el-table-column type="index" label="#" width="60" />
          <el-table-column prop="title" label="视频标题" />
          <el-table-column label="播放量">
            <template #default="{ row }">
              {{ row.statistics.viewCount.toLocaleString() }}
            </template>
          </el-table-column>
          <el-table-column label="点赞">
            <template #default="{ row }">
              {{ row.statistics.likeCount.toLocaleString() }}
            </template>
          </el-table-column>
          <el-table-column label="评论">
            <template #default="{ row }">
              {{ row.statistics.commentCount.toLocaleString() }}
            </template>
          </el-table-column>
          <el-table-column label="发布时间">
            <template #default="{ row }">
              {{ new Date(row.publishedAt).toLocaleDateString() }}
            </template>
          </el-table-column>
        </el-table>
      </div>

      <el-empty v-else description="请选择账号查看数据分析" />
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { accountAPI } from '@/api/account'
import { analyticsAPI } from '@/api/analytics'

const accounts = ref([])
const selectedAccount = ref('')
const overview = ref({})
const loading = ref(false)

const loadAccounts = async () => {
  try {
    const res = await accountAPI.getAccounts()
    accounts.value = res.data
    if (accounts.value.length > 0) {
      selectedAccount.value = accounts.value[0]._id
      loadAnalytics()
    }
  } catch (error) {
    console.error(error)
  }
}

const loadAnalytics = async () => {
  if (!selectedAccount.value) return

  loading.value = true
  try {
    const res = await analyticsAPI.getAccountOverview(selectedAccount.value)
    overview.value = res.data
  } catch (error) {
    console.error(error)
  } finally {
    loading.value = false
  }
}

const getTotalViews = () => {
  if (!overview.value.topVideos) return 0
  return overview.value.topVideos.reduce((sum, video) => sum + video.statistics.viewCount, 0)
}

onMounted(() => {
  loadAccounts()
})
</script>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.stat-box {
  padding: 20px;
  background-color: #f5f7fa;
  border-radius: 8px;
  text-align: center;
}

.stat-label {
  font-size: 14px;
  color: #909399;
  margin-bottom: 10px;
}

.stat-value {
  font-size: 28px;
  font-weight: bold;
  color: #303133;
}
</style>
