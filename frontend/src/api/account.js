import request from './request'

export const accountAPI = {
  // 获取账号列表
  getAccounts() {
    return request({
      url: '/accounts',
      method: 'get'
    })
  },

  // 获取账号详情
  getAccount(id) {
    return request({
      url: `/accounts/${id}`,
      method: 'get'
    })
  },

  // 添加账号
  addAccount(data) {
    return request({
      url: '/accounts',
      method: 'post',
      data
    })
  },

  // 更新账号
  updateAccount(id, data) {
    return request({
      url: `/accounts/${id}`,
      method: 'put',
      data
    })
  },

  // 删除账号
  deleteAccount(id) {
    return request({
      url: `/accounts/${id}`,
      method: 'delete'
    })
  },

  // 同步账号数据
  syncAccount(id) {
    return request({
      url: `/accounts/${id}/sync`,
      method: 'post'
    })
  }
}
