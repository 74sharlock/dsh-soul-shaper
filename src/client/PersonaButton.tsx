/** 会话头部「人格 ▾」下拉：默认「无」，列出所有角色卡，点一下切换。 */
import * as React from 'react'
import { createPortal } from 'react-dom'
import { CSS } from './styles.ts'
import { getBinding, listCards, setBinding } from './api.ts'
import type { Card } from './api.ts'

/**
 * 下拉菜单挂到 document.body 上，用 fixed 定位跟着按钮走。
 *
 * 会话头部的祖先容器带 overflow: clip（0.3 起），菜单放在头部里会被裁掉——
 * 渲染出来但看不见、点不到。
 */
export function PersonaButton({ sessionId }: { sessionId: string }) {
  const [cards, setCards] = React.useState<Card[]>([])
  const [cardId, setCardId] = React.useState<string | null>(null)
  const [open, setOpen] = React.useState(false)
  const [pos, setPos] = React.useState<{ top: number; left: number } | null>(null)
  const btnRef = React.useRef<HTMLButtonElement | null>(null)
  const menuRef = React.useRef<HTMLDivElement | null>(null)

  React.useEffect(() => {
    listCards()
      .then(setCards)
      .catch(() => undefined)
    getBinding(sessionId)
      .then(setCardId)
      .catch(() => undefined)
  }, [sessionId])

  React.useEffect(() => {
    if (!open) return
    const onClickAway = (event: MouseEvent) => {
      const target = event.target as Node
      if (btnRef.current?.contains(target)) return
      if (menuRef.current?.contains(target)) return
      setOpen(false)
    }
    document.addEventListener('mousedown', onClickAway)
    return () => document.removeEventListener('mousedown', onClickAway)
  }, [open])

  const toggle = () => {
    if (open) {
      setOpen(false)
      return
    }
    const rect = btnRef.current?.getBoundingClientRect()
    if (rect) setPos({ top: rect.bottom + 6, left: rect.left })
    setOpen(true)
    listCards()
      .then(setCards)
      .catch(() => undefined)
  }

  const apply = async (next: string | null) => {
    setOpen(false)
    try {
      setCardId(await setBinding(sessionId, next))
    } catch {
      /* 失败保持原值 */
    }
  }

  const current = cards.find((card) => card.id === cardId)
  const label = current ? current.name || '(未命名)' : '无'

  return (
    <span style={{ position: 'relative', display: 'inline-block' }}>
      <style>{CSS}</style>
      <button ref={btnRef} type="button" className="pc-hbtn" onClick={toggle}>
        人格 · {label} ▾
      </button>
      {open && pos
        ? createPortal(
            <div
              ref={menuRef}
              className="pc-menu"
              style={{ position: 'fixed', top: pos.top, left: pos.left }}
            >
              <div className="pc-menu-item" onClick={() => apply(null)}>
                {cardId === null ? '●' : '○'} <span>无</span>
              </div>
              {cards.map((card) => (
                <div key={card.id} className="pc-menu-item" onClick={() => apply(card.id)}>
                  {cardId === card.id ? '●' : '○'} <span>{card.name || '(未命名)'}</span>
                </div>
              ))}
              {cards.length === 0 ? <div className="pc-menu-empty">还没有角色卡（去设置区「角色管理」新建）</div> : null}
            </div>,
            document.body,
          )
        : null}
    </span>
  )
}
