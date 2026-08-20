/**
 * 路由配置文件
 *
 * 定义应用的所有页面路由：
 *  - /login          → 登录页（SSO 跳转）
 *  - /auth/callback  → SSO 认证回调（处理 loginId → token）
 *  - /               → 首页（需要登录后才能访问）
 *
 * 路由守卫：
 *  - 需要鉴权的页面：无 token 则跳转登录页
 *  - 已登录访问登录页：重定向到首页
 *  - /auth/callback 不需要鉴权（因为是 SSO 回调入口）
 */
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: () => import('../views/LoginView.vue'),
    },
    {
      path: '/auth/callback',
      name: 'AuthCallback',
      component: () => import('../views/AuthCallback.vue'),
      meta: { requiresAuth: false }, // SSO 回调不需要鉴权
    },
    {
      path: '/',
      name: 'Home',
      component: () => import('../views/HomePage.vue'),
      meta: { requiresAuth: true },
    },
  ],
})

/**
 * 全局前置路由守卫
 * 每次路由跳转前检查登录状态：
 *  - 需要鉴权的页面（meta.requiresAuth）：无 token 则跳转登录页
 *  - 已登录访问登录页：重定向到首页
 *  - SSO 回调页面：不拦截，允许未登录访问
 */
router.beforeEach((to, _from, next) => {
  // 从 localStorage 读取 token（真实鉴权凭证）
  const token = localStorage.getItem('token')
  const isLoggedIn = !!token

  // SSO 回调页面：直接放行，不做鉴权拦截
  if (to.name === 'AuthCallback') {
    next()
    return
  }

  if (to.meta.requiresAuth && !isLoggedIn) {
    // 未登录 → 跳转登录页
    next({ name: 'Login' })
  } else if (to.name === 'Login' && isLoggedIn) {
    // 已登录访问登录页 → 重定向首页
    next({ name: 'Home' })
  } else {
    next()
  }
})

export default router
