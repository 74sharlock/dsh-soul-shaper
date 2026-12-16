/** 角色卡编辑页（新建与编辑复用同一组件，靠 draft.id 区分）。 */
import * as React from 'react'
import type { Card, Preview } from './api.ts'

const FIELDS: Array<{ key: keyof Card; label: string; hint: string; rows: number }> = [
  { key: 'name', label: '名称', hint: '会话顶部「人格」下拉里显示的名字', rows: 1 },
  { key: 'description', label: '描述', hint: '这张卡是干什么的，只影响列表显示', rows: 2 },
  { key: 'personality', label: '性格', hint: '怎么说：语气、句长、禁用的腔调。写短，别写成守则清单', rows: 5 },
  {
    key: 'examples',
    label: '示例对话',
    hint: '用单花括号：{user} 说 / {char} 回（{user}→「用户」，{char}→卡名）。不要用双花括号，那是宿主的变量语法，不会被替换',
    rows: 8,
  },
  { key: 'mainPrompt', label: '主提示', hint: '角色的总纲，拼在性格后面', rows: 4 },
  { key: 'postInstruction', label: '后置指令', hint: '放在系统提示词末尾的硬约束，可留空', rows: 3 },
]

export function EditView(props: {
  draft: Card
  isNew: boolean
  busy: boolean
  error: string
  preview: Preview | null
  vtName: string | null
  onChange: (patch: Partial<Card>) => void
  onBack: () => void
  onSave: () => void
  onDelete: () => void
  onPreview: () => void
}) {
  const { draft, isNew, busy, error, preview, vtName, onChange, onBack, onSave, onDelete, onPreview } = props

  return (
    <div className="pc-root">
      <div className="pc-scroll">
        <div className="pc-edit">
          <div className="pc-edit-head" style={vtName !== null ? { viewTransitionName: 'pc-card' } : undefined}>
            <button type="button" className="pc-btn" onClick={onBack}>
              ← 返回
            </button>
            <div className="pc-edit-title">{isNew ? '新建角色卡' : `编辑：${draft.name || '未命名'}`}</div>
          </div>

          {error !== '' ? <div className="pc-error">{error}</div> : null}

          {FIELDS.map((field) => (
            <div className="pc-field" key={field.key}>
              <div className="pc-label">{field.label}</div>
              {field.rows === 1 ? (
                <input
                  className="pc-input"
                  value={draft[field.key]}
                  onChange={(event) => onChange({ [field.key]: event.target.value } as Partial<Card>)}
                />
              ) : (
                <textarea
                  className="pc-input"
                  rows={field.rows}
                  value={draft[field.key]}
                  onChange={(event) => onChange({ [field.key]: event.target.value } as Partial<Card>)}
                />
              )}
              <div className="pc-hint">{field.hint}</div>
            </div>
          ))}

          {preview !== null ? (
            <div style={{ marginBottom: 16 }}>
              <div className="pc-preview-label">
                注入位置预览（前缀 {preview.prefixTokens} tok · 后置 {preview.suffixTokens} tok · 每轮提醒{' '}
                {preview.reminderTokens} tok）
              </div>
              <div className="pc-preview-label">系统提示词开头</div>
              <div className="pc-preview">{preview.prefix || '（空）'}</div>
              <div className="pc-preview-label">系统提示词末尾</div>
              <div className="pc-preview">{preview.suffix || '（空）'}</div>
              <div className="pc-preview-label">每轮追加到对话尾部</div>
              <div className="pc-preview">{preview.reminder || '（空）'}</div>
            </div>
          ) : null}

          <div className="pc-edit-foot">
            <button type="button" className="pc-btn pc-btn-primary" disabled={busy} onClick={onSave}>
              {isNew ? '创建' : '保存'}
            </button>
            <button type="button" className="pc-btn" disabled={busy || isNew} onClick={onPreview}>
              预览注入效果
            </button>
            <div className="pc-spacer" />
            {isNew ? null : (
              <button type="button" className="pc-btn pc-btn-danger" disabled={busy} onClick={onDelete}>
                删除
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
