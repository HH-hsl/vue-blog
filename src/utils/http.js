// axios基础封装 
import axios from 'axios'
// import { ElMessage } from 'element-plus'
import router from '../router'

const server = axios.create({
    baseURL: 'http://127.0.0.1:3000',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json;charset=utf-8'
    }
})
// 请求拦截器
server.interceptors.request.use(config => {
    // 用户校验 token 1从pinia中获取token，2拼接token，3判断
    return config
}), e => {
    return Promise.reject(e)
}
// 响应拦截器
server.interceptors.response.use(res => res.data, e => {
    // ElMessage.error('请求失败')
    // if (e.response.status === 401) {
    //     router.push('/login')
    // }

    return Promise.reject(e)


})
export default server;