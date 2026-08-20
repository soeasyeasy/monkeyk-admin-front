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
  }
}> {
  return request.get(`/api/v1/login/retrieveToken`, {
    params: { loginId },
  }) as any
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

/**
 * 退出登录（预留接口）
 * 清除本地 token 即可，如需调用后端注销接口再补充
 */
export function logout(): void {
  localStorage.removeItem('token')
  localStorage.removeItem('refreshToken')
  localStorage.removeItem('userInfo')
}
