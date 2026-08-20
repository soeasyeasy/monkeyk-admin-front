<!--
  首页组件 - Apple 玻璃半透明风格（Glassmorphism）
  设计特点：
  1. 模糊渐变背景 + 浮动光球装饰
  2. 半透明毛玻璃卡片（backdrop-filter: blur）
  3. 微妙的边框高光（模拟玻璃边缘反光）
  4. 大量留白、圆角、柔和阴影
  5. 悬停时卡片微微上浮
-->
<template>
  <div class="home-container">
    <!-- ========== 背景层：渐变底色 + 浮动光球 ========== -->
    <div class="bg-layer">
      <!-- 渐变背景 -->
      <div class="bg-gradient"></div>
      <!-- 浮动光球装饰（通过 CSS 动画缓慢移动） -->
      <div class="orb orb-1"></div>
      <div class="orb orb-2"></div>
      <div class="orb orb-3"></div>
      <div class="orb orb-4"></div>
    </div>

    <!-- ========== 主内容区 ========== -->
    <div class="home-content">
      <!-- 顶部导航栏（毛玻璃风格） -->
      <nav class="glass-nav">
        <div class="nav-brand">
          <!-- 品牌 Logo 占位 -->
          <span class="brand-icon">◆</span>
          <span class="brand-text">MonkeyK Admin</span>
        </div>
        <div class="nav-links">
          <a href="#" class="nav-link active">首页</a>
          <a href="#" class="nav-link">功能</a>
          <a href="#" class="nav-link">文档</a>
          <a href="#" class="nav-link">关于</a>
        </div>
        <div class="nav-actions">
          <!-- 用户头像 + 名称 -->
          <div class="user-info" v-if="userInfo">
            <img v-if="avatarUrl" :src="avatarUrl" class="user-avatar" :alt="displayName" />
            <span class="user-name">{{ displayName }}</span>
          </div>
          <el-button type="primary" round size="small" @click="handleLogout">
            退出登录
          </el-button>
        </div>
      </nav>

      <!-- Hero 区域：大标题 + 副标题 -->
      <section class="hero-section">
        <div class="hero-badge">🚀 全新管理后台</div>
        <h1 class="hero-title">
          <span class="gradient-text">MonkeyK Admin</span>
        </h1>
        <p class="hero-desc" v-if="userInfo">
          欢迎回来，<strong>{{ displayName }}</strong>
          <template v-if="userTitle"> · {{ userTitle }}</template>
          <template v-if="orgName"> · {{ orgName }}</template>
        </p>
        <p class="hero-desc" v-else>
          基于 Vue 3 + Element Plus 构建的现代化管理后台<br>
          采用 Apple Glassmorphism 设计语言，优雅而高效
        </p>
        <div class="hero-actions">
          <el-button type="primary" size="large" round>
            开始使用
          </el-button>
          <el-button size="large" round class="glass-btn">
            查看文档
          </el-button>
        </div>
      </section>

      <!-- 功能卡片区域：三列毛玻璃卡片 -->
      <section class="features-section">
        <div class="features-grid">
          <!-- 功能卡片 1 -->
          <div class="glass-card">
            <div class="card-icon">⚡</div>
            <h3 class="card-title">极速开发</h3>
            <p class="card-desc">
              基于 Vite 构建，毫秒级热更新，开发体验流畅无阻。
              TypeScript 深度集成，类型安全有保障。
            </p>
          </div>

          <!-- 功能卡片 2 -->
          <div class="glass-card">
            <div class="card-icon">🎨</div>
            <h3 class="card-title">优雅设计</h3>
            <p class="card-desc">
              Apple 风格毛玻璃质感，柔和渐变与微动效。
              每一个像素都经过精心打磨，视觉体验统一和谐。
            </p>
          </div>

          <!-- 功能卡片 3 -->
          <div class="glass-card">
            <div class="card-icon">📦</div>
            <h3 class="card-title">组件丰富</h3>
            <p class="card-desc">
              内置 Element Plus 全套组件，开箱即用。
              灵活的插槽机制，轻松定制个性化 UI。
            </p>
          </div>
        </div>
      </section>

      <!-- 统计数据区域：毛玻璃面板 -->
      <section class="stats-section">
        <div class="glass-panel">
          <div class="stat-item">
            <span class="stat-number">10K+</span>
            <span class="stat-label">活跃用户</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <span class="stat-number">50+</span>
            <span class="stat-label">内置组件</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <span class="stat-number">99%</span>
            <span class="stat-label">满意度</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <span class="stat-number">24/7</span>
            <span class="stat-label">在线支持</span>
          </div>
        </div>
      </section>

      <!-- 底部页脚（毛玻璃风格） -->
      <footer class="glass-footer">
        <p>© 2026 MonkeyK Admin · 基于 Vue 3 + Element Plus + Vite</p>
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * 首页逻辑
 * - 从 localStorage 读取用户信息并展示
 * - handleLogout: 清除登录状态并跳转回登录页
 */
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import type { UserInfo } from '../api/auth'

/** 路由实例 */
const router = useRouter()

/** 用户信息（从 localStorage 读取） */
const userInfo = ref<UserInfo | null>(null)

/** 用户显示名称（兼容 name / username） */
const displayName = computed(() => userInfo.value?.name || userInfo.value?.username || '用户')

/** 用户头像 URL */
const avatarUrl = computed(() => userInfo.value?.avatar || '')

/** 用户职位 */
const userTitle = computed(() => userInfo.value?.title || '')

/** 用户所属组织 */
const orgName = computed(() => userInfo.value?.orgName || '')

/** 页面加载时从 localStorage 读取用户信息 */
onMounted(() => {
  try {
    const stored = localStorage.getItem('userInfo')
    if (stored) {
      userInfo.value = JSON.parse(stored)
    }
  } catch (e) {
    console.warn('解析用户信息失败：', e)
  }
})

/**
 * 退出登录：清除所有 localStorage 状态，跳转到登录页
 */
function handleLogout() {
  // 清除所有登录态凭证
  localStorage.removeItem('token')
  localStorage.removeItem('idToken')
  localStorage.removeItem('isLoggedIn')
  localStorage.removeItem('userInfo')
  ElMessage.info('已退出登录')
  router.push({ name: 'Login' })
}
</script>

<!--
  首页样式 - Apple Glassmorphism 设计规范

  核心 CSS 变量：
    --glass-bg:      半透明白色背景
    --glass-border:  微妙的白色边框（模拟玻璃高光）
    --glass-blur:    背景模糊值

  设计原则：
    1. 每个可交互元素都有 hover 上浮效果（translateY）
    2. 背景使用渐变 + 浮动光球营造空间感
    3. 卡片使用 backdrop-filter: blur 实现毛玻璃效果
    4. 文字使用渐变色强调重点
-->
<style scoped>

/* ========== CSS 变量 ========== */

:root {
  /* 毛玻璃核心变量 */
  --glass-bg: rgba(255, 255, 255, 0.25);
  --glass-border: rgba(255, 255, 255, 0.18);
  --glass-blur: 20px;
  --glass-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
}

/* ========== 外层容器 ========== */

.home-container {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', Helvetica, Arial, sans-serif;
}

/* ========== 背景层 ========== */

/* 渐变底色：浅蓝紫 → 浅粉紫 */
.bg-gradient {
  position: fixed;
  inset: 0;
  background: linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 50%, #f5d0fe 100%);
  z-index: 0;
}

/* 浮动光球基础样式：圆形 + 高斯模糊 + 缓慢漂浮动画 */
.orb {
  position: fixed;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.6;
  z-index: 0;
  animation: float 20s ease-in-out infinite;
}

/* 光球 1：紫色，左上角 */
.orb-1 {
  width: 500px;
  height: 500px;
  background: rgba(167, 139, 250, 0.5);
  top: -10%;
  left: -5%;
  animation-delay: 0s;
}

/* 光球 2：蓝色，右上角 */
.orb-2 {
  width: 400px;
  height: 400px;
  background: rgba(147, 197, 253, 0.5);
  top: 20%;
  right: -8%;
  animation-delay: -5s;
  animation-duration: 25s;
}

/* 光球 3：粉色，左下角 */
.orb-3 {
  width: 350px;
  height: 350px;
  background: rgba(249, 168, 212, 0.4);
  bottom: 10%;
  left: 20%;
  animation-delay: -10s;
  animation-duration: 22s;
}

/* 光球 4：浅蓝，中下方 */
.orb-4 {
  width: 300px;
  height: 300px;
  background: rgba(147, 197, 253, 0.35);
  bottom: -5%;
  right: 25%;
  animation-delay: -15s;
  animation-duration: 28s;
}

/* 光球漂浮动画：缓慢上下左右移动 */
@keyframes float {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  25% {
    transform: translate(30px, -30px) scale(1.05);
  }
  50% {
    transform: translate(-20px, 20px) scale(0.95);
  }
  75% {
    transform: translate(20px, 10px) scale(1.02);
  }
}

/* ========== 毛玻璃基础混入（通过类名复用） ========== */

/* 导航栏、卡片、面板、页脚共用的毛玻璃效果：
   - 半透明白色背景
   - backdrop-filter 实现背景模糊
   - 微妙白色边框（模拟玻璃边缘高光）
   - 柔和阴影
   圆角和内边距由各自组件单独定义 */

/* ========== 主内容区 ========== */

.home-content {
  position: relative;
  z-index: 1;
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 24px;
}

/* ========== 顶部导航栏 ========== */

.glass-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 28px;
  margin-top: 20px;
  border-radius: 20px;

  /* 毛玻璃效果 */
  background: rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.35);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
}

/* 品牌区域 */
.nav-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  font-size: 18px;
  color: #1e1b4b;
}

.brand-icon {
  font-size: 20px;
  color: #7c3aed;
}

/* 导航链接 */
.nav-links {
  display: flex;
  gap: 8px;
}

.nav-link {
  padding: 8px 18px;
  border-radius: 12px;
  text-decoration: none;
  color: #4b5563;
  font-size: 15px;
  font-weight: 500;
  transition: all 0.3s ease;
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.4);
  color: #1e1b4b;
}

.nav-link.active {
  background: rgba(124, 58, 237, 0.12);
  color: #7c3aed;
}

/* 右侧操作按钮 */
.nav-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

/* 用户信息区域：头像 + 名称 */
.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.user-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid rgba(255, 255, 255, 0.4);
}

.user-name {
  font-size: 14px;
  font-weight: 600;
  color: #1e1b4b;
}

/* ========== Hero 区域 ========== */

.hero-section {
  text-align: center;
  padding: 80px 0 60px;
}

/* 标签徽章 */
.hero-badge {
  display: inline-block;
  padding: 8px 20px;
  border-radius: 30px;
  font-size: 14px;
  font-weight: 500;
  color: #7c3aed;
  background: rgba(255, 255, 255, 0.45);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.4);
  margin-bottom: 28px;
}

/* 主标题 */
.hero-title {
  font-size: 64px;
  font-weight: 800;
  letter-spacing: -2px;
  margin: 0 0 20px;
  line-height: 1.1;
}

/* 渐变文字效果 */
.gradient-text {
  background: linear-gradient(135deg, #7c3aed 0%, #2563eb 50%, #06b6d4 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* 副标题 */
.hero-desc {
  font-size: 18px;
  color: #6b7280;
  line-height: 1.7;
  margin: 0 0 40px;
}

/* 操作按钮组 */
.hero-actions {
  display: flex;
  gap: 16px;
  justify-content: center;
}

/* 透明毛玻璃按钮 */
.glass-btn {
  background: rgba(255, 255, 255, 0.3) !important;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.4) !important;
  color: #4b5563 !important;
}

.glass-btn:hover {
  background: rgba(255, 255, 255, 0.5) !important;
  transform: translateY(-2px);
}

/* ========== 功能卡片区域 ========== */

.features-section {
  padding: 20px 0 60px;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

/* 毛玻璃卡片核心样式 */
.glass-card {
  padding: 40px 32px;
  border-radius: 24px;
  text-align: left;

  /* 毛玻璃效果 */
  background: rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.35);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);

  /* 悬停微交互：上浮 + 阴影增强 */
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: default;
}

.glass-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
  background: rgba(255, 255, 255, 0.4);
}

/* 卡片图标 */
.card-icon {
  font-size: 40px;
  margin-bottom: 20px;
}

/* 卡片标题 */
.card-title {
  font-size: 20px;
  font-weight: 700;
  color: #1e1b4b;
  margin: 0 0 12px;
}

/* 卡片描述 */
.card-desc {
  font-size: 15px;
  color: #6b7280;
  line-height: 1.65;
  margin: 0;
}

/* ========== 统计数据面板 ========== */

.stats-section {
  padding: 0 0 60px;
}

.glass-panel {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0;
  padding: 40px;
  border-radius: 24px;

  /* 毛玻璃效果 */
  background: rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.35);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 0 48px;
}

.stat-number {
  font-size: 36px;
  font-weight: 800;
  background: linear-gradient(135deg, #7c3aed, #2563eb);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.stat-label {
  font-size: 14px;
  color: #6b7280;
  font-weight: 500;
}

/* 统计项分隔线 */
.stat-divider {
  width: 1px;
  height: 48px;
  background: rgba(0, 0, 0, 0.08);
}

/* ========== 底部页脚 ========== */

.glass-footer {
  text-align: center;
  padding: 24px;
  margin-bottom: 20px;
  border-radius: 16px;

  /* 毛玻璃效果 */
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.glass-footer p {
  margin: 0;
  font-size: 13px;
  color: #9ca3af;
}

/* ========== 响应式布局 ========== */

@media (max-width: 768px) {
  .nav-links {
    display: none;
  }

  .hero-title {
    font-size: 36px;
    letter-spacing: -1px;
  }

  .hero-desc {
    font-size: 15px;
  }

  /* 功能卡片：移动端单列堆叠 */
  .features-grid {
    grid-template-columns: 1fr;
  }

  /* 统计面板：移动端纵向排列 */
  .glass-panel {
    flex-direction: column;
    gap: 24px;
    padding: 32px 24px;
  }

  .stat-divider {
    width: 60px;
    height: 1px;
  }

  .stat-item {
    padding: 0;
  }

  .hero-actions {
    flex-direction: column;
    align-items: center;
  }
}
</style>
