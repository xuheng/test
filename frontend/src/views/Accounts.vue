<template>
  <div class="accounts">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>账号列表</span>
          <el-button type="primary" icon="Plus" @click="handleAdd">
            添加账号
          </el-button>
        </div>
      </template>

      <el-table :data="accounts" v-loading="loading">
        <el-table-column prop="nickname" label="昵称" />
        <el-table-column prop="douyinId" label="抖音ID" />
        <el-table-column prop="followers" label="粉丝数">
          <template #default="{ row }">
            {{ row.followers.toLocaleString() }}
          </template>
        </el-table-column>
        <el-table-column prop="totalLikes" label="获赞数">
          <template #default="{ row }">
            {{ row.totalLikes.toLocaleString() }}
          </template>
        </el-table-column>
        <el-table-column prop="totalVideos" label="作品数" />
        <el-table-column prop="isActive" label="状态">
          <template #default="{ row }">
            <el-tag :type="row.isActive ? 'success' : 'danger'">
              {{ row.isActive ? '正常' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="250">
          <template #default="{ row }">
            <el-button size="small" @click="handleSync(row)">同步</el-button>
            <el-button size="small" type="primary" @click="handleEdit(row)">
              编辑
            </el-button>
            <el-button size="small" type="danger" @click="handleDelete(row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="500px"
    >
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">
        <el-form-item label="昵称" prop="nickname">
          <el-input v-model="form.nickname" />
        </el-form-item>
        <el-form-item label="抖音ID" prop="douyinId">
          <el-input v-model="form.douyinId" :disabled="isEdit" />
        </el-form-item>
        <el-form-item label="描述" prop="description">
          <el-input v-model="form.description" type="textarea" />
        </el-form-item>
        <el-form-item label="Access Token" prop="accessToken" v-if="!isEdit">
          <el-input v-model="form.accessToken" type="textarea" />
        </el-form-item>
        <el-form-item label="Refresh Token" prop="refreshToken" v-if="!isEdit">
          <el-input v-model="form.refreshToken" type="textarea" />
        </el-form-item>
        <el-form-item label="状态" prop="isActive" v-if="isEdit">
          <el-switch v-model="form.isActive" />
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit" :loading="submitting">
          确定
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { accountAPI } from '@/api/account'

const accounts = ref([])
const loading = ref(false)
const dialogVisible = ref(false)
const dialogTitle = ref('')
const isEdit = ref(false)
const submitting = ref(false)

const form = ref({
  nickname: '',
  douyinId: '',
  description: '',
  accessToken: '',
  refreshToken: '',
  isActive: true
})

const rules = {
  nickname: [{ required: true, message: '请输入昵称', trigger: 'blur' }],
  douyinId: [{ required: true, message: '请输入抖音ID', trigger: 'blur' }],
  accessToken: [{ required: true, message: '请输入Access Token', trigger: 'blur' }],
  refreshToken: [{ required: true, message: '请输入Refresh Token', trigger: 'blur' }]
}

const formRef = ref(null)

const loadAccounts = async () => {
  loading.value = true
  try {
    const res = await accountAPI.getAccounts()
    accounts.value = res.data
  } catch (error) {
    console.error(error)
  } finally {
    loading.value = false
  }
}

const handleAdd = () => {
  isEdit.value = false
  dialogTitle.value = '添加账号'
  form.value = {
    nickname: '',
    douyinId: '',
    description: '',
    accessToken: '',
    refreshToken: '',
    isActive: true
  }
  dialogVisible.value = true
}

const handleEdit = (row) => {
  isEdit.value = true
  dialogTitle.value = '编辑账号'
  form.value = { ...row }
  dialogVisible.value = true
}

const handleSubmit = async () => {
  await formRef.value.validate()
  submitting.value = true

  try {
    if (isEdit.value) {
      await accountAPI.updateAccount(form.value._id, {
        nickname: form.value.nickname,
        description: form.value.description,
        isActive: form.value.isActive
      })
      ElMessage.success('更新成功')
    } else {
      await accountAPI.addAccount(form.value)
      ElMessage.success('添加成功')
    }
    dialogVisible.value = false
    loadAccounts()
  } catch (error) {
    console.error(error)
  } finally {
    submitting.value = false
  }
}

const handleSync = async (row) => {
  try {
    await accountAPI.syncAccount(row._id)
    ElMessage.success('同步成功')
    loadAccounts()
  } catch (error) {
    console.error(error)
  }
}

const handleDelete = (row) => {
  ElMessageBox.confirm('确定要删除该账号吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await accountAPI.deleteAccount(row._id)
      ElMessage.success('删除成功')
      loadAccounts()
    } catch (error) {
      console.error(error)
    }
  })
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
</style>
