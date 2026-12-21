/**
 * 角色卡的 Web API（供 GUI 的「角色管理」页与会话头部下拉使用）。
 *
 * 路由（前缀 /soul-shaper）：
 *   GET  /api/cards                → { cards }
 *   POST /api/cards                { id?, name, description, personality, examples, mainPrompt, postInstruction }
 *   POST /api/cards/delete         { id }                     → { ok }
 *   GET  /api/binding?sessionId=   → { cardId }               （无绑定为 null）
 *   POST /api/binding              { sessionId, cardId|null } → { cardId }
 *   GET  /api/preview?cardId=      → { prefix, suffix, reminder, ...tokens }
 *
 * 只用 node:http 语义，不引入额外依赖；注册通过 ctx.inject(['webServer']) 完成，
 * 因此在没有 Web 表面的环境里插件也能正常加载。
 */
import { URL } from 'node:url'
import { renderPreview } from './prompt.js'

const MAX_BODY = 1024 * 1024

/**
 * 同源校验：拒掉跨站请求。
 *
 * 宿主 webServer 只监听本机、不查来源；用户同一浏览器里别的网页照样能往
 * 127.0.0.1 发请求。浏览器会带 Sec-Fetch-Site / Origin，据此判断；桌面客户端
 * （dsh-app://）的请求不带这两个头，放行。
 */
function isCrossSite(req) {
  const headers = req.headers ?? {}
  if (headers['sec-fetch-site'] === 'cross-site') return true
  const origin = headers.origin
  if (typeof origin === 'string' && origin !== '') {
    try {
      return new URL(origin).host !== headers.host
    } catch {
      return true
    }
  }
  return false
}

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload)
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
  })
  res.end(body)
}

async function readJson(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > MAX_BODY) throw new Error('请求体过大')
    chunks.push(chunk)
  }
  if (chunks.length === 0) return {}
  const text = Buffer.concat(chunks).toString('utf8').trim()
  if (text === '') return {}
  return JSON.parse(text)
}

/**
 * 安装 API。
 * @param ctx - 带 webServer 服务的上下文。
 * @param deps - { store }。
 * @returns 注销函数。
 */
export function installApi(ctx, deps) {
  const { store } = deps

  const handler = async (req, res) => {
    const url = new URL(req.url ?? '/', 'http://127.0.0.1')
    const path = url.pathname.replace(/^\/soul-shaper/, '')
    const method = (req.method ?? 'GET').toUpperCase()

    try {
      if (isCrossSite(req)) return sendJson(res, 403, { error: '跨站请求已拒绝' })

      if (method === 'GET' && path === '/api/cards') {
        return sendJson(res, 200, { cards: store.list() })
      }

      if (method === 'POST' && path === '/api/cards') {
        const input = await readJson(req)
        return sendJson(res, 200, { card: store.save(input) })
      }

      if (method === 'POST' && path === '/api/cards/delete') {
        const input = await readJson(req)
        if (typeof input?.id !== 'string' || input.id === '') return sendJson(res, 400, { error: '缺少 id' })
        store.remove(input.id)
        return sendJson(res, 200, { ok: true })
      }

      if (method === 'GET' && path === '/api/binding') {
        const sessionId = url.searchParams.get('sessionId') ?? ''
        return sendJson(res, 200, { cardId: store.bindingOf(sessionId) })
      }

      if (method === 'POST' && path === '/api/binding') {
        const input = await readJson(req)
        const cardId = store.bind(input?.sessionId, input?.cardId ?? null)
        return sendJson(res, 200, { cardId })
      }

      if (method === 'GET' && path === '/api/preview') {
        const cardId = url.searchParams.get('cardId') ?? ''
        const card = cardId === '' ? null : store.get(cardId)
        if (card === null) return sendJson(res, 404, { error: '角色卡不存在' })
        return sendJson(res, 200, renderPreview(card))
      }

      return sendJson(res, 404, { error: `未知路由 ${method} ${path}` })
    } catch (error) {
      return sendJson(res, 400, { error: error instanceof Error ? error.message : String(error) })
    }
  }

  // auth: 'required' 让宿主路由准入先验（要求已认证的 Peer），0.2.3+ 生效；
  // 包里的 engines.dsh 据此收窄，旧版本装不上来绕过。
  return ctx.webServer.register({ kind: 'prefix', path: '/soul-shaper', handler, auth: 'required' })
}
