/**
 * Token 存储工具
 *
 * 集中管理 token / idToken / 用户信息在 localStorage 中的读写：
 *  - saveTokens：登录成功后保存令牌并记录过期时间
 *  - isTokenExpired：请求前检查令牌是否过期
 *  - clearAuthState：清除全部登录态
 *
 * 独立成模块的原因：
 *  auth.ts（API 定义）与 request.ts（请求拦截器）都需要访问这些逻辑，
 *  抽离到独立模块可避免两者互相 import 造成循环依赖。
 */

/** token 过期时间在 localStorage 中的 key */
export const TOKEN_EXPIRE_KEY = 'tokenExpireAt'

/** 默认 token 有效期（秒）：对接文档约定为 30 分钟 */
export const TOKEN_DEFAULT_EXPIRES = 1800

/**
 * 保存 Token 及过期时间
 *
 * @param accessToken - 访问令牌
 * @param idToken - ID 令牌（SSO 登出时使用）
 * @param expiresIn - 有效期（秒），缺省按 30 分钟计算
 */
export function saveTokens(accessToken: string, idToken?: string, expiresIn?: number): void {
  localStorage.setItem('token', accessToken)
  if (idToken) {
    localStorage.setItem('idToken', idToken)
  }
  localStorage.setItem('isLoggedIn', 'true')
  // 记录过期时间戳（毫秒）
  const expireAt = Date.now() + (expiresIn ?? TOKEN_DEFAULT_EXPIRES) * 1000
  localStorage.setItem(TOKEN_EXPIRE_KEY, String(expireAt))
}

/**
 * 判断 Token 是否已过期
 * 请求拦截器中据此决定是否直接跳转登录
 */
export function isTokenExpired(): boolean {
  const expireAt = Number(localStorage.getItem(TOKEN_EXPIRE_KEY) || 0)
  return expireAt > 0 && Date.now() > expireAt
}

/**
 * 清除本地登录态
 * 清空 token / idToken / 用户信息 / 过期时间
 */
export function clearAuthState(): void {
  localStorage.removeItem('token')
  localStorage.removeItem('idToken')
  localStorage.removeItem('isLoggedIn')
  localStorage.removeItem('userInfo')
  localStorage.removeItem(TOKEN_EXPIRE_KEY)
}
