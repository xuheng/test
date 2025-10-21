<template>
  <div class="schedule">
    <el-card>
      <template #header>
        <span>定时发布任务</span>
      </template>

      <el-empty v-if="!scheduledVideos.length && !loading" description="暂无定时任务" />

      <el-table v-else :data="scheduledVideos" v-loading="loading">
        <el-table-column prop="title" label="视频标题" width="250" />
        <el-table-column label="账号">
          <template #default="{ row }">
            {{ row.account?.nickname }}
          </template>
        </el-table-column>
        <el-table-column label="定时时间" width="200">
          <template #default="{ row }">
            {{ new Date(row.scheduledAt).toLocaleString() }}
          </template>
        </el-table-column>
        <el-table-column label="剩余时间" width="150">
          <template #default="{ row }">
            {{ getTimeRemaining(row.scheduledAt) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150">
          <template #default="{ row }">
            <el-button size="small" type="danger" @click="handleCancel(row)">
              取消定时
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { videoAPI } from '@/api/video'

const scheduledVideos = ref([])
const loading = ref(false)

const loadScheduledVideos = async () => {
  loading.value = true
  try {
    const res = await videoAPI.getVideos({ status: 'scheduled' })
    scheduledVideos.value = res.data
  } catch (error) {
    console.error(error)
  } finally {
    loading.value = false
  }
}

const getTimeRemaining = (scheduledAt) => {
  const now = new Date()
  const scheduled = new Date(scheduledAt)
  const diff = scheduled - now

  if (diff < 0) return '即将发布'

  const hours = Math.floor(diff / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))

  return `${hours}小时${minutes}分钟`
}

const handleCancel = (row) => {
  ElMessageBox.confirm('确定要取消该定时任务吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await videoAPI.updateVideo(row._id, { status: 'draft', scheduledAt: null })
      ElMessage.success('已取消定时')
      loadScheduledVideos()
    } catch (error) {
      console.error(error)
    }
  })
}

onMounted(() => {
  loadScheduledVideos()
})
</script>
