import { defineStore } from 'pinia'
import { authAPI } from '@/api/auth'

export const useUserStore = defineStore('user', {
  state: () => ({
    userInfo: null,
    token: localStorage.getItem('token') || ''
  }),

  actions: {
    // 登录
    async login(credentials) {
      const res = await authAPI.login(credentials)
      this.token = res.data.token
      this.userInfo = res.data
      localStorage.setItem('token', res.data.token)
      return res
    },

    // 注册
    async register(userData) {
      const res = await authAPI.register(userData)
      this.token = res.data.token
      this.userInfo = res.data
      localStorage.setItem('token', res.data.token)
      return res
    },

    // 获取用户信息
    async getUserInfo() {
      const res = await authAPI.getMe()
      this.userInfo = res.data
      return res
    },

    // 退出登录
    logout() {
      this.token = ''
      this.userInfo = null
      localStorage.removeItem('token')
    }
  }
})
