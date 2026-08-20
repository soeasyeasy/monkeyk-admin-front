/**
 * 应用入口文件
 *
 * 1. 创建 Vue 应用实例
 * 2. 注册路由（vue-router）
 * 3. 注册 Element Plus 全局组件库（含样式）
 * 4. 挂载到 #app 根节点
 */
import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import App from './App.vue'
import router from './router'

const app = createApp(App)

// 注册路由系统
app.use(router)

// 全局注册 Element Plus 所有组件
app.use(ElementPlus)

// 挂载到 index.html 中的 #app 容器
app.mount('#app')