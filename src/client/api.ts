/** 角色卡的 API 客户端（与 host 侧 lib/api.js 对应）。 */

export type Card = {
  id: string
  name: string
  description: string
  personality: string
  examples: string
  mainPrompt: string
  postInstruction: string
}

export type Preview = {
  prefix: string
  suffix: string
  reminder: string
  prefixTokens: number
  suffixTokens: number
  reminderTokens: number
}

export const EMPTY_CARD: Card = {
  id: '',
  name: '',
  description: '',
  personality: '',
  examples: '',
  mainPrompt: '',
  postInstruction: '',
}

const BASE = '/persona-cards/api'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'content-type': 'application/json' },
    ...init,
  })
  const text = await res.text()
  if (!res.ok) {
    let message = `HTTP ${res.status}`
    try {
      const parsed = JSON.parse(text) as { error?: string }
      if (typeof parsed.error === 'string') message = parsed.error
    } catch {
      /* 非 JSON 错误体 */
    }
    throw new Error(message)
  }
  return (text === '' ? null : JSON.parse(text)) as T
}

export const listCards = () => request<{ cards: Card[] }>('/cards').then((data) => data.cards)

export const saveCard = (card: Card) =>
  request<{ card: Card }>('/cards', { method: 'POST', body: JSON.stringify(card) }).then((data) => data.card)

export const deleteCard = (id: string) =>
  request<{ ok: boolean }>('/cards/delete', { method: 'POST', body: JSON.stringify({ id }) })

export const previewCard = (id: string) => request<Preview>(`/preview?cardId=${encodeURIComponent(id)}`)

export const getBinding = (sessionId: string) =>
  request<{ cardId: string | null }>(`/binding?sessionId=${encodeURIComponent(sessionId)}`).then((data) => data.cardId)

export const setBinding = (sessionId: string, cardId: string | null) =>
  request<{ cardId: string | null }>('/binding', {
    method: 'POST',
    body: JSON.stringify({ sessionId, cardId }),
  }).then((data) => data.cardId)
