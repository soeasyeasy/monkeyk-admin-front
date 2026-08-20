<!--
  SSO 认证回调页面

  SSO 认证成功后会跳转到此页面，URL 中携带 loginId 参数
  本页面负责：
  1. 从 URL 参数中提取 loginId
  2. 调用 /api/v1/login/retrieveToken 获取 accessToken
  3. 存储 token 并跳转到首页
-->
<template>
  <div class="callback-container">
    <!-- 毛玻璃卡片：展示回调处理状态 -->
    <div class="callback-card">
      <!-- 成功/失败图标 -->
      <div v-if="!errorMsg" class="status-icon success">
        ✓
      </div>
      <div v-else class="status-icon error">
        ✗
      </div>

      <!-- 状态文字 -->
      <h2 class="status-title">{{ errorMsg ? '认证失败' : '认证成功' }}</h2>
      <p class="status-desc">{{ statusText }}</p>
    </div>

    <!-- 背景装饰光球 -->
    <div class="orb orb-1"></div>
    <div class="orb orb-2"></div>
  </div>
</template>

<script setup lang="ts">
/**
 * SSO 回调处理逻辑
 *
 * 流程：
 * 1. 从 URL query 中读取 loginId
 * 2. 调用 retrieveToken(loginId) 获取 accessToken
 * 3. 调用 getUserInfo() 获取用户信息
 * 4. 存储到 localStorage，跳转首页
 */
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { retrieveToken, getUserInfo } from '../api/auth'

/** 路由实例 */
const router = useRouter()

/** 当前路由（用于读取 URL 参数） */
const route = useRoute()

/** 状态描述文字 */
const statusText = ref('正在验证身份...')

/** 错误信息（为空表示成功） */
const errorMsg = ref('')

/**
 * 处理 SSO 回调
 *
 * 从 URL 中提取 loginId，然后：
 * 1. retrieveToken → 获取 accessToken
 * 2. getUserInfo → 获取用户详情
 * 3. 存储并跳转首页
 */
async function handleCallback() {
  // 从 URL query 中提取 loginId（兼容不同参数名：loginId / login_id）
  const loginId = (route.query.loginId || route.query.login_id || '') as string

  if (!loginId) {
    errorMsg.value = '未找到认证凭证（loginId）'
    statusText.value = '请重新登录'
    ElMessage.error('认证回调缺少 loginId 参数')
    return
  }

  try {
    statusText.value = '正在获取访问令牌...'

    // 步骤 1：用 loginId 换取 Token
    const tokenRes = await retrieveToken(loginId)

    if (!tokenRes?.data?.accessToken) {
      throw new Error('未获取到 accessToken')
    }

    const { accessToken, idToken } = tokenRes.data

    // 存储 Token
    localStorage.setItem('token', accessToken)
    if (idToken) {
      localStorage.setItem('idToken', idToken)
    }
    localStorage.setItem('isLoggedIn', 'true')

    statusText.value = '正在获取用户信息...'

    // 步骤 2：获取用户信息
    const userRes = await getUserInfo()

    if (userRes?.data) {
      // 存储用户信息（JSON 字符串）
      localStorage.setItem('userInfo', JSON.stringify(userRes.data))
    }

    statusText.value = '登录成功，正在跳转...'
    ElMessage.success(`欢迎回来，${userRes?.data?.name || '用户'}！`)

    // 步骤 3：跳转到首页
    setTimeout(() => {
      router.push({ name: 'Home' })
    }, 1000)
  } catch (err: any) {
    console.error('SSO 回调处理失败：', err)
    errorMsg.value = err.message || '认证处理异常'
    statusText.value = '请重新尝试登录'
  }
}

/** 页面加载时自动处理回调 */
onMounted(() => {
  handleCallback()
})
</script>

<!--
  SSO 回调页面样式 - Apple Glassmorphism 风格
  与登录页/首页保持统一设计语言
-->
<style scoped>

/* ========== 外层容器 ========== */

.callback-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 50%, #f5d0fe 100%);
  position: relative;
  overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Helvetica Neue', Helvetica, Arial, sans-serif;
}

/* ========== 浮动光球 ========== */

.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.5;
  z-index: 0;
  animation: float 20s ease-in-out infinite;
}

.orb-1 {
  width: 400px;
  height: 400px;
  background: rgba(167, 139, 250, 0.5);
  top: -10%;
  left: -5%;
}

.orb-2 {
  width: 350px;
  height: 350px;
  background: rgba(249, 168, 212, 0.4);
  bottom: 10%;
  right: -8%;
  animation-delay: -7s;
}

@keyframes float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  25% { transform: translate(30px, -30px) scale(1.05); }
  50% { transform: translate(-20px, 20px) scale(0.95); }
  75% { transform: translate(20px, 10px) scale(1.02); }
}

/* ========== 回调卡片（毛玻璃效果） ========== */

.callback-card {
  width: 400px;
  max-width: 90%;
  background: rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 24px;
  padding: 60px 40px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
  text-align: center;
  position: relative;
  z-index: 1;
}

/* 状态图标：成功/失败 */
.status-icon {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 24px;
  font-size: 32px;
  font-weight: 700;
  color: #fff;
  animation: popIn 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

.status-icon.success {
  background: linear-gradient(135deg, #22c55e, #16a34a);
}

.status-icon.error {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

/* 图标弹入动画 */
@keyframes popIn {
  0% {
    transform: scale(0);
    opacity: 0;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

/* 状态标题 */
.status-title {
  font-size: 22px;
  font-weight: 700;
  color: #1e1b4b;
  margin: 0 0 12px;
}

/* 状态描述 */
.status-desc {
  font-size: 14px;
  color: #6b7280;
  margin: 0;
}
</style>
