/**
 * 认证相关 API 接口
 *
 * SSO 单点登录流程：
 * 1. 前端跳转到 /login/signin?tenantId=...&productId=...&target=... 进行认证
 * 2. 认证成功后回调带 loginId 参数回来
 * 3. 用 loginId 调 /api/v1/login/retrieveToken 换取 accessToken
 * 4. 用 accessToken 调 /api/v1/user 获取用户信息
 *
 * 后端域名：https://major-saas-uat.bewg.net.cn/
 */
import request from '../utils/request'
// 从独立工具模块导入 token 存取逻辑（避免与 request.ts 循环依赖）
import {
  saveTokens,
  isTokenExpired,
  clearAuthState,
  TOKEN_EXPIRE_KEY,
  TOKEN_DEFAULT_EXPIRES,
} from '../utils/token'

// 对外转发 token 工具函数，保持调用方 import 路径不变
export {
  saveTokens,
  isTokenExpired,
  clearAuthState,
  TOKEN_EXPIRE_KEY,
  TOKEN_DEFAULT_EXPIRES,
}

/** 后端基础域名（SSO 登录页需要跳转到此域名） */
export const SSO_BASE_URL = 'https://major-saas-uat.bewg.net.cn'

/** SSO 登录固定参数 */
export const TENANT_ID = 'bewg_ws'
export const PRODUCT_ID = 'test'

/**
 * 用户信息类型
 * 对应 /api/v1/user 接口返回的 data 字段
 */
export interface UserInfo {
  id: string
  username: string
  name: string
  tenantId: string
  mobile: string
  email: string
  title: string
  employeeNo: string
  avatar: string
  orgId: string
  deptId: string
  roles: Array<{
    id: string
    code: string
    name: string
  }>
  authorizedRoles: Array<{
    id: string
    code: string
    name: string
  }>
  resources: Array<{
    id: string
    name: string
    displayName: string
    path: string
    component: string
    type: number
    behavior: string
    meta: string
    [key: string]: any
  }>
  orgs: Array<{
    orgId: string
    name: string
    [key: string]: any
  }>
  productRoleList: Array<{
    roleId: string
    productId: string
    productName: string
  }>
  [key: string]: any
}

/**
 * 构建 SSO 登录跳转 URL
 *
 * 登录流程：跳转到 SSO 认证页面，认证成功后回调到本地
 * @param callbackUrl - 认证成功后的回调地址（当前应用地址）
 * @returns 完整的 SSO 登录 URL
 */
export function getSSOLoginUrl(callbackUrl: string): string {
  // 将回调地址进行 Base64 编码
  const target = btoa(callbackUrl)
  return `${SSO_BASE_URL}/login/signin?tenantId=${TENANT_ID}&productId=${PRODUCT_ID}&target=${target}`
}

/**
 * 用 loginId 换取 Token
 *
 * SSO 认证成功后，回调 URL 会携带 loginId 参数
 * 调用此接口用 loginId 换取 accessToken 和 idToken
 *
 * @param loginId - SSO 认证成功后回调携带的 loginId
 * @returns 包含 accessToken 和 idToken 的响应
 */
export function retrieveToken(loginId: string): Promise<{
  success: boolean
  code: number
  message: string
  data: {
    accessToken: string
    idToken: string
    expiresIn?: number
  }
}> {
  return request.get(`/api/v1/login/retrieveToken`, {
    params: { loginId },
  }) as any
}



/**
 * SSO 登出
 *
 * 对接文档：GET /login/signout?tenantId=...&idToken=...&clientIdentifier=...
 * 流程：
 * 1. 先清除本地登录态
 * 2. 携带 idToken 跳转到认证中心注销 SSO 会话
 * 3. 认证中心登出完成后会跳回前端（postLogoutRedirect）
 */
export function ssoSignout(): void {
  // 保存 idToken（登出回调需要），其余本地状态先清掉
  const idToken = localStorage.getItem('idToken')
  clearAuthState()

  if (idToken) {
    // 客户端类型：移动端为 App，其余为 PC
    const clientIdentifier = /Mobi|Android/i.test(navigator.userAgent) ? 'App' : 'PC'
    const signoutUrl =
      `${SSO_BASE_URL}/login/signout` +
      `?tenantId=${TENANT_ID}` +
      `&idToken=${encodeURIComponent(idToken)}` +
      `&clientIdentifier=${clientIdentifier}`
    window.location.href = signoutUrl
  } else {
    // 无 idToken 时直接回登录页
    window.location.href = '/login'
  }
}

/**
 * 退出登录（兼容旧调用）
 * 统一走 SSO 登出流程
 */
export function logout(): void {
  ssoSignout()
}

/**
 * 获取当前登录用户信息
 *
 * 需要在 Header 中携带 Authorization: Bearer <accessToken>
 * 返回用户基本信息、角色、权限资源等
 *
 * @returns 用户信息（含角色、资源权限等）
 */
export function getUserInfo(): Promise<{
  success: boolean
  code: number
  message: string
  data: UserInfo
}> {
  return request.get('/api/v1/user') as any
}


