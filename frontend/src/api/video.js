import request from './request'

export const videoAPI = {
  // 获取视频列表
  getVideos(params) {
    return request({
      url: '/videos',
      method: 'get',
      params
    })
  },

  // 获取视频详情
  getVideo(id) {
    return request({
      url: `/videos/${id}`,
      method: 'get'
    })
  },

  // 创建视频
  createVideo(data) {
    return request({
      url: '/videos',
      method: 'post',
      data
    })
  },

  // 更新视频
  updateVideo(id, data) {
    return request({
      url: `/videos/${id}`,
      method: 'put',
      data
    })
  },

  // 删除视频
  deleteVideo(id) {
    return request({
      url: `/videos/${id}`,
      method: 'delete'
    })
  },

  // 发布视频
  publishVideo(id) {
    return request({
      url: `/videos/${id}/publish`,
      method: 'post'
    })
  }
}
