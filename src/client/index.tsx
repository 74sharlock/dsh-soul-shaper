/**
 * 角色卡（client 侧入口）。
 *
 * 注册三处：
 *   sidebar.panellist                   左侧设置区「角色管理」
 *   main                                上面入口点开的页面（列表 ⇄ 编辑）
 *   conversation.session.header.actions  会话头部「人格 ▾」
 */
import * as React from 'react'
import { PersonaPage } from './PersonaPage.tsx'
import { PersonaButton } from './PersonaButton.tsx'

const PANEL_ID = 'soul-shaper'

function PersonaIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="5" r="3" stroke="currentColor" strokeWidth="1.4" />
      <path d="M2.5 14c0-3 2.5-4.5 5.5-4.5s5.5 1.5 5.5 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

export const inject = ['slots']

/** @param ctx - 客户端上下文（含 slots 服务）。 */
export function apply(ctx: any): void {
  ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: PANEL_ID }, PersonaPage))
  ctx.slots.inject('sidebar.panellist', () =>
    ctx.slots.register(
      { name: 'sidebar.panellist', id: PANEL_ID, order: 30, label: () => '角色管理' },
      PersonaIcon,
    ),
  )
  ctx.slots.inject('conversation.session.header.actions', () =>
    ctx.slots.register(
      { name: 'conversation.session.header.actions', id: 'soul-shaper', order: 25 },
      (props: { sessionId: string }) => <PersonaButton sessionId={props.sessionId} />,
    ),
  )
  // 新建会话屏（blank session 已有 sessionId）：第一轮之前就能选卡，绑定写在同一个 sessionId 上。
  ctx.slots.inject('conversation.hero.options', () =>
    ctx.slots.register(
      { name: 'conversation.hero.options', id: 'soul-shaper', order: 20 },
      (props: { sessionId: string }) => <PersonaButton sessionId={props.sessionId} />,
    ),
  )
}

export default { inject, apply }
