import request from '@/utils/http'

// 获取文章列表
export const getPostListAPI = ({ page = 1, pageSize = 10 } = {}) => {
    return request({
        url: '/post/postList',
        method: 'GET',
        params: {
            page,
            pageSize
        }
    })
}