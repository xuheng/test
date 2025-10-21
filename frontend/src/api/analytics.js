import request from './request'

export const analyticsAPI = {
  // 获取所有账号汇总数据
  getAllAccountsSummary() {
    return request({
      url: '/analytics/summary',
      method: 'get'
    })
  },

  // 获取账号分析数据
  getAccountAnalytics(params) {
    return request({
      url: '/analytics/account',
      method: 'get',
      params
    })
  },

  // 获取账号概览
  getAccountOverview(accountId) {
    return request({
      url: `/analytics/account/${accountId}/overview`,
      method: 'get'
    })
  }
}
