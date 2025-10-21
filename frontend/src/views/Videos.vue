<template>
  <div class="videos">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>视频列表</span>
          <el-button type="primary" icon="Plus" @click="handleAdd">
            上传视频
          </el-button>
        </div>
      </template>

      <div class="filters">
        <el-select v-model="filters.accountId" placeholder="选择账号" clearable @change="loadVideos">
          <el-option
            v-for="account in accounts"
            :key="account._id"
            :label="account.nickname"
            :value="account._id"
          />
        </el-select>

        <el-select v-model="filters.status" placeholder="状态" clearable @change="loadVideos">
          <el-option label="草稿" value="draft" />
          <el-option label="定时" value="scheduled" />
          <el-option label="已发布" value="published" />
          <el-option label="失败" value="failed" />
        </el-select>
      </div>

      <el-table :data="videos" v-loading="loading" style="margin-top: 20px">
        <el-table-column prop="title" label="标题" width="200" />
        <el-table-column label="账号" width="150">
          <template #default="{ row }">
            {{ row.account?.nickname }}
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="播放" width="100">
          <template #default="{ row }">
            {{ row.statistics.viewCount.toLocaleString() }}
          </template>
        </el-table-column>
        <el-table-column label="点赞" width="100">
          <template #default="{ row }">
            {{ row.statistics.likeCount.toLocaleString() }}
          </template>
        </el-table-column>
        <el-table-column label="评论" width="100">
          <template #default="{ row }">
            {{ row.statistics.commentCount.toLocaleString() }}
          </template>
        </el-table-column>
        <el-table-column label="发布时间" width="180">
          <template #default="{ row }">
            {{ row.publishedAt ? new Date(row.publishedAt).toLocaleString() : '-' }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="250">
          <template #default="{ row }">
            <el-button
              v-if="row.status === 'draft'"
              size="small"
              type="success"
              @click="handlePublish(row)"
            >
              发布
            </el-button>
            <el-button size="small" type="primary" @click="handleEdit(row)">
              编辑
            </el-button>
            <el-button size="small" type="danger" @click="handleDelete(row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <el-pagination
        v-model:current-page="pagination.page"
        v-model:page-size="pagination.limit"
        :total="pagination.total"
        layout="total, prev, pager, next"
        @current-change="loadVideos"
        style="margin-top: 20px; justify-content: center"
      />
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { videoAPI } from '@/api/video'
import { accountAPI } from '@/api/account'

const videos = ref([])
const accounts = ref([])
const loading = ref(false)

const filters = ref({
  accountId: '',
  status: ''
})

const pagination = ref({
  page: 1,
  limit: 10,
  total: 0
})

const loadAccounts = async () => {
  try {
    const res = await accountAPI.getAccounts()
    accounts.value = res.data
  } catch (error) {
    console.error(error)
  }
}

const loadVideos = async () => {
  loading.value = true
  try {
    const res = await videoAPI.getVideos({
      ...filters.value,
      page: pagination.value.page,
      limit: pagination.value.limit
    })
    videos.value = res.data
    pagination.value.total = res.count
  } catch (error) {
    console.error(error)
  } finally {
    loading.value = false
  }
}

const handleAdd = () => {
  ElMessage.info('请使用表单上传视频（功能开发中）')
}

const handleEdit = (row) => {
  ElMessage.info('编辑功能开发中')
}

const handlePublish = (row) => {
  ElMessageBox.confirm('确定要立即发布该视频吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await videoAPI.publishVideo(row._id)
      ElMessage.success('发布成功')
      loadVideos()
    } catch (error) {
      console.error(error)
    }
  })
}

const handleDelete = (row) => {
  ElMessageBox.confirm('确定要删除该视频吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await videoAPI.deleteVideo(row._id)
      ElMessage.success('删除成功')
      loadVideos()
    } catch (error) {
      console.error(error)
    }
  })
}

const getStatusType = (status) => {
  const map = {
    draft: 'info',
    scheduled: 'warning',
    published: 'success',
    failed: 'danger'
  }
  return map[status]
}

const getStatusText = (status) => {
  const map = {
    draft: '草稿',
    scheduled: '定时',
    published: '已发布',
    failed: '失败'
  }
  return map[status]
}

onMounted(() => {
  loadAccounts()
  loadVideos()
})
</script>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.filters {
  display: flex;
  gap: 15px;
}
</style>
