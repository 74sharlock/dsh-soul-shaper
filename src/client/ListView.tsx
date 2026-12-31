/** 角色卡列表：网格卡片 + 空态 + 批量导出选择态 + 导入入口。 */
import * as React from 'react'
import type { Card } from './api.ts'

const EditIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M10.5 2.5l3 3L6 13H3v-3l7.5-7.5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
  </svg>
)

const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3 4.5h10M6.5 4.5V3h3v1.5M5 4.5l.5 8h5l.5-8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const ExportIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 2v8M4.5 6.5L8 10l3.5-3.5M3 13h10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export function ListView(props: {
  cards: Card[]
  loading: boolean
  vtName: string | null
  selecting: boolean
  selectedIds: ReadonlySet<string>
  onNew: () => void
  onOpen: (card: Card) => void
  onDelete: (card: Card) => void
  onExport: (card: Card) => void
  onImport: (file: File) => void
  onStartSelect: () => void
  onCancelSelect: () => void
  onToggleSelect: (card: Card) => void
  onConfirmExport: () => void
}) {
  const {
    cards,
    loading,
    vtName,
    selecting,
    selectedIds,
    onNew,
    onOpen,
    onDelete,
    onExport,
    onImport,
    onStartSelect,
    onCancelSelect,
    onToggleSelect,
    onConfirmExport,
  } = props
  const inputRef = React.useRef<HTMLInputElement | null>(null)

  return (
    <div className="pc-root">
      <div className="pc-toolbar">
        <div className="pc-title">角色管理</div>
        <div className="pc-count">
          {selecting ? `已选 ${selectedIds.size} 张` : cards.length > 0 ? `${cards.length} 张卡` : ''}
        </div>
        <div className="pc-spacer" />
        {selecting ? (
          <>
            <button type="button" className="pc-btn" onClick={onCancelSelect}>
              取消
            </button>
            <button
              type="button"
              className="pc-btn pc-btn-primary"
              disabled={selectedIds.size === 0}
              onClick={onConfirmExport}
            >
              确定导出
            </button>
          </>
        ) : (
          <>
            <input
              ref={inputRef}
              type="file"
              accept=".json,application/json"
              style={{ display: 'none' }}
              onChange={(event) => {
                const file = event.target.files?.[0]
                event.target.value = ''
                if (file) onImport(file)
              }}
            />
            <button type="button" className="pc-btn" onClick={() => inputRef.current?.click()}>
              导入
            </button>
            <button type="button" className="pc-btn" disabled={cards.length === 0} onClick={onStartSelect}>
              批量导出
            </button>
            <button type="button" className="pc-btn pc-btn-primary" onClick={onNew}>
              + 新建角色卡
            </button>
          </>
        )}
      </div>

      <div className="pc-scroll">
        {loading ? (
          <div className="pc-empty">
            <div className="pc-empty-desc">加载中…</div>
          </div>
        ) : cards.length === 0 ? (
          <div className="pc-empty">
            <div className="pc-empty-icon">🎭</div>
            <div className="pc-empty-title">还没有角色卡</div>
            <div className="pc-empty-desc">
              角色卡用来固定一段对话里 AI 的讲话语气。
              <br />
              建好之后，在任意会话顶部「人格」下拉里选它即可生效。
            </div>
            <button type="button" className="pc-btn pc-btn-primary" onClick={onNew}>
              + 新建第一张
            </button>
          </div>
        ) : (
          <div className="pc-grid">
            {cards.map((card) => {
              const selected = selectedIds.has(card.id)
              return (
                <div
                  key={card.id}
                  className={`pc-card${selecting ? ' pc-selecting' : ''}${selected ? ' pc-selected' : ''}`}
                  role="button"
                  tabIndex={0}
                  aria-pressed={selecting ? selected : undefined}
                  style={vtName === card.id ? { viewTransitionName: 'pc-card' } : undefined}
                  onClick={() => (selecting ? onToggleSelect(card) : onOpen(card))}
                  onKeyDown={(event) => {
                    if (event.key !== 'Enter' && event.key !== ' ') return
                    event.preventDefault()
                    if (selecting) onToggleSelect(card)
                    else onOpen(card)
                  }}
                >
                  {selecting ? (
                    <span className="pc-check" aria-hidden="true">
                      {selected ? '✓' : ''}
                    </span>
                  ) : (
                    <div className="pc-card-actions">
                      <button
                        type="button"
                        className="pc-icon-btn"
                        title="导出"
                        onClick={(event) => {
                          event.stopPropagation()
                          onExport(card)
                        }}
                      >
                        <ExportIcon />
                      </button>
                      <button
                        type="button"
                        className="pc-icon-btn"
                        title="编辑"
                        onClick={(event) => {
                          event.stopPropagation()
                          onOpen(card)
                        }}
                      >
                        <EditIcon />
                      </button>
                      <button
                        type="button"
                        className="pc-icon-btn pc-danger"
                        title="删除"
                        onClick={(event) => {
                          event.stopPropagation()
                          onDelete(card)
                        }}
                      >
                        <TrashIcon />
                      </button>
                    </div>
                  )}
                  <div className="pc-card-name">{card.name || '(未命名)'}</div>
                  <div className="pc-card-desc">{card.description || '（无描述）'}</div>
                  <div className="pc-card-meta">
                    {card.personality.trim() === '' && card.examples.trim() === '' ? '未写设定·不会改变语气' : '已启用约束'}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
