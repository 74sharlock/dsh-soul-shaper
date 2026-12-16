/** 角色管理页：列表 ⇄ 编辑（共享元素过渡 + 删除确认 + 空态）。 */
import * as React from 'react'
import { flushSync } from 'react-dom'
import { CSS } from './styles.ts'
import { ListView } from './ListView.tsx'
import { EditView } from './EditView.tsx'
import { EMPTY_CARD, deleteCard, listCards, previewCard, saveCard } from './api.ts'
import type { Card, Preview } from './api.ts'

/** 是否支持浏览器原生共享元素过渡。 */
function canViewTransition(): boolean {
  if (typeof document === 'undefined') return false
  const doc = document as Document & { startViewTransition?: unknown }
  if (typeof doc.startViewTransition !== 'function') return false
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function PersonaPage() {
  const [cards, setCards] = React.useState<Card[]>([])
  const [loading, setLoading] = React.useState(true)
  const [view, setView] = React.useState<'list' | 'edit'>('list')
  const [draft, setDraft] = React.useState<Card>(EMPTY_CARD)
  const [preview, setPreview] = React.useState<Preview | null>(null)
  const [error, setError] = React.useState('')
  const [busy, setBusy] = React.useState(false)
  const [confirming, setConfirming] = React.useState<Card | null>(null)
  const [vtName, setVtName] = React.useState<string | null>(null)

  const reload = React.useCallback(() => {
    setLoading(true)
    listCards()
      .then((next) => setCards(next))
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  React.useEffect(() => {
    reload()
  }, [reload])

  /** 带共享元素过渡的状态切换；不支持时直接切换。 */
  const trasitionTo = (name: string | null, next: () => void) => {
    if (!canViewTransition()) {
      next()
      return
    }
    setVtName(name)
    const doc = document as Document & { startViewTransition: (cb: () => void) => { finished: Promise<void> } }
    const transition = doc.startViewTransition(() => {
      flushSync(next)
    })
    transition.finished.finally(() => setVtName(null))
  }

  const openCard = (card: Card) => {
    trasitionTo(card.id === '' ? 'new' : card.id, () => {
      setDraft(card)
      setPreview(null)
      setError('')
      setView('edit')
    })
  }

  const backToList = () => {
    const name = draft.id === '' ? 'new' : draft.id
    trasitionTo(name, () => {
      setView('list')
      setPreview(null)
      setError('')
    })
    reload()
  }

  const save = async () => {
    setBusy(true)
    setError('')
    try {
      const saved = await saveCard(draft)
      setDraft(saved)
      reload()
      trasitionTo(saved.id, () => setView('list'))
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  const showPreview = async () => {
    if (draft.id === '') return
    try {
      setPreview(await previewCard(draft.id))
    } catch (e) {
      setError((e as Error).message)
    }
  }

  const confirmDelete = async () => {
    const target = confirming
    if (target === null) return
    setBusy(true)
    setError('')
    try {
      await deleteCard(target.id)
      setConfirming(null)
      if (draft.id === target.id) {
        setDraft(EMPTY_CARD)
        setPreview(null)
        setView('list')
      }
      reload()
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <style>{CSS}</style>
      {view === 'list' ? (
        <ListView
          cards={cards}
          loading={loading}
          vtName={vtName}
          onNew={() => openCard(EMPTY_CARD)}
          onOpen={openCard}
          onDelete={(card) => setConfirming(card)}
        />
      ) : (
        <EditView
          draft={draft}
          isNew={draft.id === ''}
          busy={busy}
          error={error}
          preview={preview}
          vtName={vtName}
          onChange={(patch) => setDraft((prev) => ({ ...prev, ...patch }))}
          onBack={backToList}
          onSave={save}
          onDelete={() => setConfirming(draft)}
          onPreview={showPreview}
        />
      )}

      {confirming !== null ? (
        <div className="pc-modal-mask" onClick={() => setConfirming(null)}>
          <div className="pc-modal" onClick={(event) => event.stopPropagation()}>
            <div className="pc-modal-title">删除「{confirming.name || '未命名'}」？</div>
            <div className="pc-modal-desc">
              删除后这张卡从所有绑定的会话上解除，立即恢复默认语气。此操作不可撤销。
            </div>
            <div className="pc-modal-foot">
              <button type="button" className="pc-btn" onClick={() => setConfirming(null)}>
                取消
              </button>
              <button type="button" className="pc-btn pc-btn-primary" disabled={busy} onClick={confirmDelete}>
                确认删除
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
