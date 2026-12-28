/**
 * dsh-soul-shaper —— 角色卡插件（host 侧）。
 *
 * 目的：给 DSH 一个机制——在设置区维护角色卡，每个会话选一张卡，让 AI 的讲话语气
 * 按卡里写的来。卡片内容由用户自己打磨，本插件只保证"改卡即生效、成本可控、不漂移"。
 *
 * 注入方式（不依赖 preset、不改 agent scope）：
 *   systemPrompt.section 的正文可以是函数，每次组装时按当前会话求值，因此同一份
 *   插件注册对所有会话生效，且各会话互不相同；会话没选卡时返回空串，宿主丢弃空段，
 *   系统提示词与默认完全一致。
 *
 * 三段：
 *   prefix   性格 + 主提示 + 示例对话   → 系统提示词开头（定义人格）
 *   suffix   后置指令                   → 系统提示词末尾（贴生成点）
 *   reminder 100–150 字自动提醒          → 对话尾部，每轮重贴（抗漂移）
 *
 * 数据：<DSH_HOME>/persona/cards.db（node:sqlite，零依赖）。
 * Web：/soul-shaper/api/*（见 api.js），供「角色管理」页与会话头部下拉使用。
 */
import { join } from 'node:path'
import { randomUUID } from 'node:crypto'
import { CardStore } from './store.js'
import { renderPrefix, renderReminder, renderSuffix } from './prompt.js'
import { installApi } from './api.js'

export const name = 'soul-shaper'
export const inject = ['systemPrompt']

/** 冻结一个值（含嵌套），与宿主 createUserMessage 产出的消息一致：不可变。 */
function deepFreeze(value) {
  if (value !== null && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.freeze(value)
    for (const key of Object.keys(value)) deepFreeze(value[key])
  }
  return value
}

/** 每轮提醒用的 user-role 消息（<system-reminder> 包住正文，source 用本插件的 kind）。 */
function reminderMessage(text) {
  return deepFreeze(structuredClone({
    role: 'user',
    id: randomUUID(),
    content: [{ type: 'text', text: `<system-reminder>\n${text}\n</system-reminder>` }],
    source: {
      kind: 'soul-shaper',
      form: 'snapshot',
      sections: [{ name: 'soul-shaper:reminder', text }],
    },
  }))
}

/** DSH 主目录：优先环境变量，其次用户目录下的 .dsh。 */
function homeDir() {
  const home = process.env.DSH_HOME
  if (typeof home === 'string' && home.trim() !== '') return home
  return join(process.env.USERPROFILE ?? process.env.HOME ?? '.', '.dsh')
}

/** 中心化排序槽位可能不存在时退化为固定值，避免整段注册失败。 */
function orderOf(systemPrompt, slot, fallback) {
  try {
    const value = systemPrompt.getSectionOrder(slot)
    return Number.isFinite(value) ? value : fallback
  } catch {
    return fallback
  }
}

export function apply(ctx, config = {}) {
  const home = typeof config.home === 'string' && config.home !== '' ? config.home : homeDir()
  const store = new CardStore(home)

  /** 当前会话绑定的卡；没绑定/已删除返回 null。 */
  const cardFor = (agent) => {
    const sessionId = agent?.session?.id
    const cardId = store.bindingOf(sessionId)
    if (cardId === null) return null
    return store.get(cardId)
  }

  const prefixSection = 'soul-shaper:prefix'
  const suffixSection = 'soul-shaper:suffix'

  ctx.effect(() => ctx.systemPrompt.section({
    name: prefixSection,
    order: orderOf(ctx.systemPrompt, 'DEPLOYMENT_PERSONA_PREFIX', 0) + 10,
    text: (context) => renderPrefix(cardFor(context?.agent)),
  }), 'soul-shaper.section(prefix)')

  ctx.effect(() => ctx.systemPrompt.section({
    name: suffixSection,
    order: orderOf(ctx.systemPrompt, 'DEPLOYMENT_PERSONA_SUFFIX', 10200) + 10,
    text: (context) => renderSuffix(cardFor(context?.agent)),
  }), 'soul-shaper.section(suffix)')

  // 每轮提醒：systemPrompt.context 只在变化或压缩后重新落快照，恒定文本不会每轮重贴；
  // 改在每轮第一步（领取到人发的消息的那一步）追加一条 user-role 的 system-reminder，
  // 工具续跑的步骤没有新的人消息，不重复追加。
  ctx.on('agent/pre-step', async ({ agent, signal }, next) => {
    const decision = await next()
    if (!decision || decision.kind === 'reject' || signal?.aborted) return decision
    const card = cardFor(agent)
    if (!card) return decision
    const reminder = renderReminder(card)
    if (!reminder) return decision
    const hasPersonMessage = (decision.messages ?? []).some((message) => {
      const kind = message?.source?.kind
      return kind === 'user' || kind === 'plugin:gateway'
    })
    if (!hasPersonMessage) return decision
    return { ...decision, messages: [...decision.messages, reminderMessage(reminder)] }
  }, { prepend: true })

  // Web API：没有 web 表面的环境（TUI）里不注册，插件仍可加载。
  ctx.inject(['webServer'], (webCtx) => {
    webCtx.effect(() => installApi(webCtx, { store }), 'soul-shaper.api()')
  })

  let closed = false
  const close = () => {
    if (closed) return
    closed = true
    store.close()
  }
  if (typeof ctx.on === 'function') ctx.on('dispose', close)
  else ctx.effect(() => close, 'soul-shaper.dispose')
}

export default { name, inject, apply }
