/**
 * 角色卡的导入导出：导出格式是统一的 JSON 数组；导入时逐条校验，
 * 不合格的条目跳过并把原因回给调用方。
 */
import type { Card } from './api.ts'

/** 导出/导入的字段（不含本地数据库主键与时间戳）。 */
export type ExportCard = Pick<
  Card,
  'name' | 'description' | 'personality' | 'examples' | 'mainPrompt' | 'postInstruction'
>

const EDITABLE_FIELDS = ['description', 'personality', 'examples', 'mainPrompt', 'postInstruction'] as const

export function toExportCard(card: Card): ExportCard {
  return {
    name: card.name,
    description: card.description,
    personality: card.personality,
    examples: card.examples,
    mainPrompt: card.mainPrompt,
    postInstruction: card.postInstruction,
  }
}

export type ParsedImport =
  | { ok: false; error: string }
  | { ok: true; cards: ExportCard[]; errors: string[]; total: number }

export function parseCardsJson(text: string): ParsedImport {
  let raw: unknown
  try {
    raw = JSON.parse(text)
  } catch (error) {
    return { ok: false, error: `文件不是合法的 JSON：${(error as Error).message}` }
  }
  if (!Array.isArray(raw)) return { ok: false, error: '文件内容必须是一个数组（[ … ]）' }

  const cards: ExportCard[] = []
  const errors: string[] = []
  raw.forEach((item, index) => {
    const label = `第 ${index + 1} 条`
    if (item === null || typeof item !== 'object' || Array.isArray(item)) {
      errors.push(`${label}：不是对象`)
      return
    }
    const obj = item as Record<string, unknown>
    const name = typeof obj.name === 'string' ? obj.name.trim() : ''
    const shown = name !== '' ? `「${name}」` : ''
    const problems: string[] = []
    if (typeof obj.name !== 'string') problems.push('name 缺失或不是字符串')
    else if (name === '') problems.push('name 为空')
    for (const field of EDITABLE_FIELDS) {
      if (obj[field] !== undefined && typeof obj[field] !== 'string') problems.push(`${field} 不是字符串`)
    }
    if (problems.length > 0) {
      errors.push(`${label}${shown}：${problems.join('；')}`)
      return
    }
    cards.push({
      name,
      description: typeof obj.description === 'string' ? obj.description : '',
      personality: typeof obj.personality === 'string' ? obj.personality : '',
      examples: typeof obj.examples === 'string' ? obj.examples : '',
      mainPrompt: typeof obj.mainPrompt === 'string' ? obj.mainPrompt : '',
      postInstruction: typeof obj.postInstruction === 'string' ? obj.postInstruction : '',
    })
  })
  return { ok: true, cards, errors, total: raw.length }
}

/**
 * 让用户选位置并保存文本。支持 File System Access API 时弹系统保存对话框；
 * 不支持时退化成浏览器下载（去默认下载目录）。返回是否真的保存了。
 */
export async function saveJsonFile(text: string, suggestedName: string): Promise<boolean> {
  const w = window as unknown as {
    showSaveFilePicker?: (options: unknown) => Promise<{
      createWritable: () => Promise<{ write: (data: string) => Promise<void>; close: () => Promise<void> }>
    }>
  }
  if (typeof w.showSaveFilePicker === 'function') {
    try {
      const handle = await w.showSaveFilePicker({
        suggestedName,
        types: [{ description: 'JSON 文件', accept: { 'application/json': ['.json'] } }],
      })
      const writable = await handle.createWritable()
      await writable.write(text)
      await writable.close()
      return true
    } catch (error) {
      if ((error as { name?: string })?.name === 'AbortError') return false
      throw error
    }
  }
  const blob = new Blob([text], { type: 'application/json;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = suggestedName
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
  return true
}

/** 导出文件名里不能出现的字符换成下划线。 */
export function safeFileName(name: string): string {
  const trimmed = name.trim()
  return (trimmed === '' ? '未命名' : trimmed).replace(/[\\/:*?"<>|]/g, '_')
}
