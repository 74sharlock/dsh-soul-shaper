// 宿主侧自测：建库 → 建卡 → 改卡 → 预览 → 绑定/解绑 → 删卡级联。
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const { CardStore } = await import('../lib/store.js')
const { renderPreview } = await import('../lib/prompt.js')

const home = mkdtempSync(join(tmpdir(), 'persona-test-'))
const store = new CardStore(home)
console.log('db:', store.file)

const card = store.save({
  name: '测试卡',
  description: '自测用的占位卡片',
  personality: '说话短，一两句；不用敬语、不解释、不总结。',
  examples: '{user} 今天好累啊\n{char} 累就歇着吧。',
  mainPrompt: '你是测试卡，一个用来验证流程的占位角色。',
  postInstruction: '只回被问的那一项，说完就停。',
})
console.log('创建:', card.id ? 'ok' : 'fail', '名称:', card.name, '列表数量:', store.list().length)

const updated = store.save({ id: card.id, personality: '说话更短。' })
console.log('更新后性格:', updated.personality)

const preview = renderPreview(updated)
console.log('prefix/suffix 长度:', preview.prefix.length, preview.suffix.length)
console.log('提醒长度:', preview.reminder.length, '范围 100-150:', preview.reminder.length >= 100 && preview.reminder.length <= 150)
console.log('提醒内容:', preview.reminder)
console.log('示例占位符已替换:', preview.prefix.includes('用户') && !preview.prefix.includes('{user}'))

const sid = 'session-test-1'
console.log('绑定前:', store.bindingOf(sid))
store.bind(sid, card.id)
console.log('绑定后:', store.bindingOf(sid))
store.remove(card.id)
console.log('删卡后绑定清空:', store.bindingOf(sid))
store.close()

// 空字段：只有名称也应能建，且三段全空
const store2 = new CardStore(home)
const bare = store2.save({ name: '空卡' })
const barePreview = renderPreview(bare)
console.log('空卡三段是否为空:', barePreview.prefix === '' && barePreview.suffix === '' && barePreview.reminder === '')
store2.close()
