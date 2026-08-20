<!--
  登录页面组件 - SSO 单点登录模式

  本页面不再包含用户名/密码表单，而是：
  1. 展示品牌 Logo + 毛玻璃加载动画
  2. 自动跳转到 SSO 认证页面
     路径：/login/signin?tenantId=bewg_ws&productId=test&target=<base64(回调URL)>
  3. 认证成功后 SSO 回调带回 loginId，由 /auth/callback 路由处理
-->
<template>
  <div class="login-container">
    <!-- 登录卡片（毛玻璃风格，展示加载状态） -->
    <div class="login-card">
      <!-- 标题区域 -->
      <div class="login-header">
        <h1 class="login-title">MonkeyK Admin</h1>
        <p class="login-subtitle">正在跳转到统一认证中心...</p>
      </div>

      <!-- 加载动画：三个跳动的圆点 -->
      <div class="loading-dots">
        <span class="dot"></span>
        <span class="dot"></span>
        <span class="dot"></span>
      </div>

      <!-- 提示信息 -->
      <p class="loading-tip">如果页面没有自动跳转，请点击下方按钮</p>

      <!-- 手动跳转按钮 -->
      <el-button
        type="primary"
        class="login-button"
        @click="goToSSO"
      >
        立即登录
      </el-button>

      <!-- 底部说明 -->
      <div class="login-footer">
        <p class="footer-text">
          由统一身份认证中心提供安全保障
        </p>
      </div>
    </div>

    <!-- 背景装饰：三个浮动光球，与首页风格统一 -->
    <div class="orb orb-1"></div>
    <div class="orb orb-2"></div>
    <div class="orb orb-3"></div>
  </div>
</template>

<script setup lang="ts">
/**
 * 登录页面逻辑
 *
 * 页面加载后自动跳转到 SSO 认证中心：
 * 1. 构建回调地址（当前页面地址）
 * 2. Base64 编码后拼接到 SSO 登录 URL
 * 3. window.location 跳转
 */
import { onMounted } from 'vue'
import { getSSOLoginUrl } from '../api/auth'

/**
 * 跳转到 SSO 统一认证中心
 * target 参数为当前页面地址的 Base64 编码
 */
function goToSSO() {
  // 当前页面地址作为回调地址
  const callbackUrl = window.location.origin + '/auth/callback'
  const ssoUrl = getSSOLoginUrl(callbackUrl)

  // 跳转到 SSO 登录页
  window.location.href = ssoUrl
}

/**
 * 页面加载后自动触发跳转
 * 给用户 2 秒看到加载动画，再跳转
 */
onMounted(() => {
  setTimeout(() => {
    goToSSO()
  }, 2000)
})
</script>

<!--
  登录页面样式 - Apple Glassmorphism 风格
  与首页保持统一的毛玻璃设计语言：
  - 渐变背景 + 浮动光球装饰
  - 毛玻璃登录卡片（backdrop-filter: blur）
  - 跳动圆点加载动画
-->
<style scoped>

/* ========== 外层容器 ========== */

.login-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  /* 与首页一致的浅色渐变背景 */
  background: linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 50%, #f5d0fe 100%);
  position: relative;
  overflow: hidden;
  padding: 20px;
  box-sizing: border-box;
  font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', Helvetica, Arial, sans-serif;
}

/* ========== 浮动光球（与首页风格一致） ========== */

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
  background: rgba(147, 197, 253, 0.5);
  top: 20%;
  right: -8%;
  animation-delay: -5s;
  animation-duration: 25s;
}

.orb-3 {
  width: 300px;
  height: 300px;
  background: rgba(249, 168, 212, 0.4);
  bottom: 10%;
  left: 20%;
  animation-delay: -10s;
  animation-duration: 22s;
}

/* 光球漂浮动画 */
@keyframes float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  25% { transform: translate(30px, -30px) scale(1.05); }
  50% { transform: translate(-20px, 20px) scale(0.95); }
  75% { transform: translate(20px, 10px) scale(1.02); }
}

/* ========== 登录卡片（毛玻璃效果） ========== */

.login-card {
  width: 420px;
  max-width: 100%;
  /* 毛玻璃：半透明背景 + 模糊 */
  background: rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 24px;
  padding: 60px 40px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
  position: relative;
  z-index: 1;
  text-align: center;
}

/* 标题区域 */
.login-header {
  margin-bottom: 40px;
}

.login-title {
  font-size: 28px;
  font-weight: 700;
  color: #1e1b4b;
  margin: 0 0 12px;
  letter-spacing: -0.5px;
}

.login-subtitle {
  font-size: 15px;
  color: #6b7280;
  margin: 0;
}

/* ========== 加载动画：跳动的圆点 ========== */

.loading-dots {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-bottom: 24px;
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: linear-gradient(135deg, #7c3aed, #2563eb);
  animation: bounce 1.4s ease-in-out infinite;
}

.dot:nth-child(1) { animation-delay: 0s; }
.dot:nth-child(2) { animation-delay: 0.16s; }
.dot:nth-child(3) { animation-delay: 0.32s; }

/* 圆点弹跳动画 */
@keyframes bounce {
  0%, 80%, 100% {
    transform: scale(0.6);
    opacity: 0.4;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
}

/* 提示文字 */
.loading-tip {
  font-size: 13px;
  color: #9ca3af;
  margin: 0 0 28px;
}

/* 登录按钮 */
.login-button {
  width: 100%;
  height: 48px;
  font-size: 16px;
  border-radius: 12px;
  letter-spacing: 2px;
  transition: all 0.3s ease;
}

.login-button:hover {
  transform: translateY(-2px);
}

/* ========== 底部说明 ========== */

.login-footer {
  margin-top: 32px;
}

.footer-text {
  font-size: 12px;
  color: #b0b0b0;
  margin: 0;
}

/* ========== 响应式：移动端适配 ========== */

@media (max-width: 480px) {
  .login-card {
    padding: 48px 24px;
    border-radius: 16px;
  }

  .login-title {
    font-size: 24px;
  }
}
</style>
