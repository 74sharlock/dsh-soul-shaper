/**
 * 角色卡存储。
 *
 * 为什么用 SQLite：卡片与"会话 → 卡片"的绑定是数据不是配置文件，需要按会话查询、
 * 多会话共享同一张卡；本机 Node 24 自带 node:sqlite，零新增依赖。
 *
 * 表结构：
 *   cards            id / name / description / personality / examples /
 *                    main_prompt / post_instruction / created_at / updated_at
 *   session_bindings session_id（主键）/ card_id / updated_at
 *
 * 字段语义：除 name 外全部可空；空字段在渲染时跳过（等于"不注入"），
 * 因此不需要任何功能开关。
 */
import { DatabaseSync } from 'node:sqlite'
import { mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { randomUUID } from 'node:crypto'

const CARD_FIELDS = ['name', 'description', 'personality', 'examples', 'mainPrompt', 'postInstruction']

/** 把 snake_case 行转成前端用的 camelCase。 */
function toCard(row) {
  if (!row) return null
  return {
    id: row.id,
    name: row.name ?? '',
    description: row.description ?? '',
    personality: row.personality ?? '',
    examples: row.examples ?? '',
    mainPrompt: row.main_prompt ?? '',
    postInstruction: row.post_instruction ?? '',
    createdAt: row.created_at ?? null,
    updatedAt: row.updated_at ?? null,
  }
}

export class CardStore {
  constructor(home) {
    const file = join(home, 'persona', 'cards.db')
    mkdirSync(dirname(file), { recursive: true })
    this.db = new DatabaseSync(file)
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS cards (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        description TEXT NOT NULL DEFAULT '',
        personality TEXT NOT NULL DEFAULT '',
        examples TEXT NOT NULL DEFAULT '',
        main_prompt TEXT NOT NULL DEFAULT '',
        post_instruction TEXT NOT NULL DEFAULT '',
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL
      );
      CREATE TABLE IF NOT EXISTS session_bindings (
        session_id TEXT PRIMARY KEY,
        card_id TEXT NOT NULL,
        updated_at INTEGER NOT NULL
      );
    `)
    this.file = file
  }

  list() {
    return this.db.prepare('SELECT * FROM cards ORDER BY created_at ASC').all().map(toCard)
  }

  get(id) {
    return toCard(this.db.prepare('SELECT * FROM cards WHERE id = ?').get(id))
  }

  /** 新建或更新：没有 id 视为新建；返回落库后的卡片。 */
  save(input) {
    const now = Date.now()
    const patch = {}
    for (const field of CARD_FIELDS) {
      if (input?.[field] !== undefined) patch[field] = String(input[field] ?? '')
    }

    const id = typeof input?.id === 'string' && input.id !== '' ? input.id : randomUUID()
    const existing = this.db.prepare('SELECT * FROM cards WHERE id = ?').get(id)
    // 更新时没传名称要沿用旧名称，而不是当成"改成空"
    const name = (patch.name ?? existing?.name ?? '').trim()
    if (name === '') throw new Error('角色卡名称不能为空')

    if (existing) {
      this.db.prepare(`
        UPDATE cards SET name = ?, description = ?, personality = ?, examples = ?,
          main_prompt = ?, post_instruction = ?, updated_at = ? WHERE id = ?
      `).run(
        patch.name ?? existing.name,
        patch.description ?? existing.description,
        patch.personality ?? existing.personality,
        patch.examples ?? existing.examples,
        patch.mainPrompt ?? existing.main_prompt,
        patch.postInstruction ?? existing.post_instruction,
        now,
        id,
      )
    } else {
      this.db.prepare(`
        INSERT INTO cards (id, name, description, personality, examples, main_prompt, post_instruction, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        id,
        name,
        patch.description ?? '',
        patch.personality ?? '',
        patch.examples ?? '',
        patch.mainPrompt ?? '',
        patch.postInstruction ?? '',
        now,
        now,
      )
    }
    return this.get(id)
  }

  remove(id) {
    this.db.prepare('DELETE FROM cards WHERE id = ?').run(id)
    this.db.prepare('DELETE FROM session_bindings WHERE card_id = ?').run(id)
    return true
  }

  /** 会话当前绑定的卡片 id；没有绑定或卡片已被删时返回 null。 */
  bindingOf(sessionId) {
    if (typeof sessionId !== 'string' || sessionId === '') return null
    const row = this.db.prepare('SELECT card_id FROM session_bindings WHERE session_id = ?').get(sessionId)
    if (!row) return null
    const card = this.db.prepare('SELECT id FROM cards WHERE id = ?').get(row.card_id)
    return card ? row.card_id : null
  }

  /** 绑定/解绑（cardId 传空即解绑）。 */
  bind(sessionId, cardId) {
    if (typeof sessionId !== 'string' || sessionId === '') throw new Error('缺少 sessionId')
    if (cardId === null || cardId === undefined || cardId === '') {
      this.db.prepare('DELETE FROM session_bindings WHERE session_id = ?').run(sessionId)
      return null
    }
    if (!this.db.prepare('SELECT 1 FROM cards WHERE id = ?').get(cardId)) throw new Error('角色卡不存在')
    this.db.prepare(`
      INSERT INTO session_bindings (session_id, card_id, updated_at) VALUES (?, ?, ?)
      ON CONFLICT(session_id) DO UPDATE SET card_id = excluded.card_id, updated_at = excluded.updated_at
    `).run(sessionId, cardId, Date.now())
    return cardId
  }

  close() {
    try {
      this.db.close()
    } catch {
      /* 已关闭 */
    }
  }
}
