/**
 * HTTP 请求工具类
 *
 * 基于 axios 封装，提供统一的请求/响应拦截：
 *  - 请求拦截：自动携带 token
 *  - 响应拦截：统一处理错误码、401 跳转登录
 *  - 基础 URL 通过环境变量或 Vite 代理配置
 */
import axios from 'axios'
import { ElMessage } from 'element-plus'
import router from '../router'
// 从独立工具模块导入，避免与 auth.ts 循环依赖
import { isTokenExpired, clearAuthState } from './token'

/** 创建 axios 实例 */
const request = axios.create({
  baseURL: '', // 不设置 baseURL，API 路径在各模块中完整定义
  // 开发环境通过 Vite proxy 将 /api/* 转发到后端 UAT 环境
  // 生产环境可通过 nginx 反向代理处理
  timeout: 15000, // 请求超时时间：15 秒
  headers: {
    'Content-Type': 'application/json',
  },
})

/**
 * 请求拦截器
 * 每次请求自动从 localStorage 读取 token 并附加到 Header
 */
request.interceptors.request.use(
  (config) => {
    // token 已过期：清除登录态并跳转登录页，直接取消本次请求
    if (isTokenExpired()) {
      clearAuthState()
      router.push({ name: 'Login' })
      return Promise.reject(new Error('登录已过期，请重新登录'))
    }

    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

/**
 * 响应拦截器
 * 统一处理后端返回的错误码：
 *  - code !== 200 → 提示错误信息
 *  - 401 → token 失效，清除登录状态并跳转登录页
 */
request.interceptors.response.use(
  (response) => {
    const res = response.data

    // 如果后端返回的 code 不是成功码，视为业务错误
    if (res.code !== undefined && res.code !== 200 && res.code !== 0) {
      ElMessage.error(res.message || '请求失败')
      return Promise.reject(new Error(res.message || '请求失败'))
    }

    return res
  },
  (error) => {
    // HTTP 状态码错误处理
    if (error.response) {
      const { status } = error.response

      if (status === 401) {
        // token 过期或无效：清除状态，跳转登录页
        localStorage.removeItem('token')
        localStorage.removeItem('isLoggedIn')
        router.push({ name: 'Login' })
        ElMessage.error('登录已过期，请重新登录')
      } else if (status === 403) {
        ElMessage.error('没有权限访问')
      } else if (status === 500) {
        ElMessage.error('服务器内部错误')
      } else {
        ElMessage.error(error.response.data?.message || `请求失败 (${status})`)
      }
    } else if (error.code === 'ECONNABORTED') {
      ElMessage.error('请求超时，请稍后重试')
    } else {
      ElMessage.error('网络异常，请检查网络连接')
    }

    return Promise.reject(error)
  },
)

export default request
