/**
 * 卡片 → 提示词片段的渲染。
 *
 * 一段卡片拆成三处注入：
 *   前缀：性格 + 主提示 + 示例对话（定义人格与"说话的样子"）
 *   后缀：后置指令（放在系统提示词末尾，贴生成点）
 *   每轮提醒：从性格/后置指令自动压缩成 100–150 字，放到对话尾部每轮重贴
 *
 * 空字段一律跳过，不做开关判断。
 */

/**
 * 把 {user}/{char} 占位符替换成具体称呼（模型不应看到占位符本身）。
 * 同时接受误写成双花括号的形式（{{user}}），避免用户按宿主变量语法书写。
 */
function fillPlaceholders(text, cardName) {
  const who = cardName && cardName.trim() !== '' ? cardName.trim() : '角色'
  return text
    .replaceAll('{{char}}', who)
    .replaceAll('{{user}}', '用户')
    .replaceAll('{char}', who)
    .replaceAll('{user}', '用户')
}

/**
 * 断开残留的 `{{`。
 *
 * 宿主的段渲染器把 `{{name}}` 当提示词变量插值，遇到未注册的变量会直接抛错，
 * 而段渲染失败等于该轮组装失败（会话发不出消息）。卡片正文是用户自由输入，
 * 因此任何非 {{user}}/{{char}} 的双花括号都必须先断开，宁可原样显示也不能炸。
 */
function neutralizeBraces(text) {
  return text.replaceAll('{{', '{ {')
}

/** 合并多行为一个自然段：去掉列表符号与多余空行，便于模型当作"设定"读。 */
function flatten(text) {
  return text
    .split('\n')
    .map((line) => line.replace(/^\s*[-*•]\s*/, '').trim())
    .filter((line) => line !== '')
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/** 渲染注入到系统提示词开头的正文。 */
export function renderPrefix(card) {
  if (!card) return ''
  const parts = []
  // 占位符在所有会被注入的字段里都生效（不只是示例对话），行为才一致
  const personality = fillPlaceholders((card.personality ?? '').trim(), card.name)
  const mainPrompt = fillPlaceholders((card.mainPrompt ?? '').trim(), card.name)
  const examples = (card.examples ?? '').trim()
  if (personality !== '') parts.push(personality)
  if (mainPrompt !== '') parts.push(mainPrompt)
  if (examples !== '') parts.push(`以下是你平时说话的样子，照着这个语气和长度：\n${fillPlaceholders(examples, card.name)}`)
  return neutralizeBraces(parts.join('\n\n'))
}

/** 渲染注入到系统提示词末尾的后置指令。 */
export function renderSuffix(card) {
  if (!card) return ''
  return neutralizeBraces(fillPlaceholders((card.postInstruction ?? '').trim(), card.name))
}

/**
 * 生成每轮提醒：性格 + 后置指令全文，不设上限。
 *
 * 为什么不截：提醒每轮重贴的目的是"把人格拧回来"，裁剪会把性格后半段的
 * 关键设定（往往是核心动机）丢掉，反而更容易跑偏。
 * 只保留下限：素材短于 100 字时补几句通用约束，否则一句"说话短点"在长对话里
 * 压不住默认的助手腔。两者都空时不生成（等于不注入）。
 */
export function renderReminder(card) {
  if (!card) return ''
  const name = (card.name ?? '').trim()
  const material = fillPlaceholders(flatten([card.personality ?? '', card.postInstruction ?? ''].join('\n')), card.name)
  if (material === '') return ''

  const head = name !== '' ? `你是${name}。` : ''
  // 通用约束只在素材不足 100 字时追加；内容对任何卡都成立（不假设语气风格）
  const fillers = [
    '按上面的设定保持说话方式，别因为聊得久了就回到默认的助手腔。',
    '被问到什么就答什么，不扩展、不主动提建议、不加总结，说完即停。',
    '遇到不确定的直接说不知道，不要编。',
  ]
  const min = 100

  let text = `${head}${material.replace(/[。！？；\s]+$/, '')}。`
  for (const filler of fillers) {
    if (text.length >= min) break
    text += filler
  }
  return neutralizeBraces(text)
}

/** 估算 token（中文按 1 字 1 token 的保守估计，仅用于界面提示）。 */
export function estimateTokens(text) {
  if (!text) return 0
  const cjk = (text.match(/[\u4e00-\u9fff]/g) ?? []).length
  const rest = text.length - cjk
  return cjk + Math.ceil(rest / 3)
}

/** 预览：返回三段注入文本与 token 估算，供界面展示。 */
export function renderPreview(card) {
  const prefix = renderPrefix(card)
  const suffix = renderSuffix(card)
  const reminder = renderReminder(card)
  return {
    prefix,
    suffix,
    reminder,
    prefixTokens: estimateTokens(prefix),
    suffixTokens: estimateTokens(suffix),
    reminderTokens: estimateTokens(reminder),
    perTurnTokens: estimateTokens(reminder),
  }
}
