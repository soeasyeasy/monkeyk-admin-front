/**
 * Vite 配置文件
 *
 * - 插件：@vitejs/plugin-vue 支持 Vue SFC
 * - 代理：/api 前缀的请求转发到 UAT 后端
 *   开发环境解决跨域问题
 */
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],

  /** 开发服务器配置 */
  server: {
    host: true,       // 允许通过 hosts 映射的域名访问
    port: 80,         // 开发服务器端口设为 80
    allowedHosts: true, // 允许该域名访问
    /**
     * API 代理配置
     * 将前端 /api/* 的请求代理到后端 UAT 环境
     * 前端代码中请求 /api/auth/login → 实际转发到
     * https://major-saas-uat.bewg.net.cn/api/auth/login
     */
    proxy: {
      '/api': {
        target: 'admin.monkeyk.cn:8080',
        changeOrigin: true, // 修改请求头中的 Origin 为目标域名
        secure: true,       // 后端使用 HTTPS
        rewrite: (path) => path, // 保持原始路径不变
      },
    },
  },
})
