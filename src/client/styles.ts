/**
 * 角色卡界面样式。
 *
 * 颜色/边框全部用 DSH 宿主的设计变量（--dsw-alias-*），跟随主题切换；
 * 不要自造 --dsh-* 变量（宿主不认，会退化成写死的深色，在浅色主题下变"黑块"）。
 */
export const CSS = `
.pc-root { height: 100%; overflow: hidden; display: flex; flex-direction: column; color: var(--dsw-alias-label-primary, inherit); }
.pc-toolbar { display: flex; align-items: center; gap: 10px; padding: 14px 20px 10px; }
.pc-title { font-size: 16px; font-weight: 600; }
.pc-count { font-size: 12px; color: var(--dsw-alias-label-tertiary, #8888); }
.pc-spacer { flex: 1; }
.pc-btn { height: 30px; padding: 0 12px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-l2, #0000001f); background: transparent; color: inherit; font-size: 13px; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; }
.pc-btn:hover { background: var(--dsw-alias-bg-mask-2, #8881); }
.pc-btn-primary { border-color: transparent; background: var(--dsw-alias-button-primary-fill, #4d6bfe); color: #fff; }
.pc-btn-primary:hover { filter: brightness(1.06); background: var(--dsw-alias-button-primary-fill, #4d6bfe); }
.pc-btn-danger { color: #e5534b; border-color: #e5534b55; }
.pc-btn-danger:hover { background: #e5534b14; }
.pc-btn:disabled { opacity: .45; cursor: not-allowed; }

.pc-scroll { flex: 1; overflow: auto; padding: 4px 20px 24px; }
.pc-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 12px; }
.pc-card { position: relative; border: 1px solid var(--dsw-alias-border-l1, #00000014); border-radius: 12px; padding: 14px 14px 12px; background: var(--dsw-alias-bg-layer-2, #ffffff); cursor: pointer; transition: box-shadow .16s ease, transform .16s ease, border-color .16s ease; }
.pc-card:hover { box-shadow: 0 6px 20px #0001; border-color: var(--dsw-alias-brand-primary, #4d6bfe); transform: translateY(-1px); }
.pc-card-name { font-size: 15px; font-weight: 600; margin-bottom: 6px; padding-right: 84px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pc-card-desc { font-size: 12px; line-height: 1.6; color: var(--dsw-alias-label-secondary, #666); height: 38px; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.pc-card-meta { margin-top: 10px; font-size: 11px; color: var(--dsw-alias-label-tertiary, #999); }
.pc-card-actions { position: absolute; top: 10px; right: 8px; display: flex; gap: 2px; opacity: 0; transition: opacity .16s ease; }
.pc-card:hover .pc-card-actions, .pc-card:focus-within .pc-card-actions { opacity: 1; }
.pc-icon-btn { width: 26px; height: 26px; border-radius: 6px; border: none; background: transparent; color: inherit; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; opacity: .6; }
.pc-icon-btn:hover { opacity: 1; background: var(--dsw-alias-bg-mask-2, #8882); }
.pc-icon-btn.pc-danger:hover { color: #e5534b; }
.pc-card.pc-selecting:hover { transform: none; box-shadow: none; border-color: var(--dsw-alias-border-l1, #00000014); }
.pc-card.pc-selected, .pc-card.pc-selected:hover { border-color: var(--dsw-alias-brand-primary, #4d6bfe); box-shadow: 0 0 0 1.5px var(--dsw-alias-brand-primary, #4d6bfe); }
.pc-check { position: absolute; top: 10px; right: 10px; width: 20px; height: 20px; border-radius: 50%; border: 1px solid var(--dsw-alias-border-l3, #0000002e); display: inline-flex; align-items: center; justify-content: center; font-size: 12px; line-height: 1; color: #fff; box-sizing: border-box; }
.pc-card.pc-selected .pc-check { background: var(--dsw-alias-brand-primary, #4d6bfe); border-color: transparent; }

.pc-empty { margin: 40px auto; max-width: 420px; border: 1px dashed var(--dsw-alias-border-l3, #0000002e); border-radius: 14px; padding: 36px 24px; text-align: center; }
.pc-empty-icon { font-size: 28px; opacity: .35; margin-bottom: 10px; }
.pc-empty-title { font-size: 14px; font-weight: 600; margin-bottom: 6px; }
.pc-empty-desc { font-size: 12px; color: var(--dsw-alias-label-secondary, #666); line-height: 1.7; margin-bottom: 16px; }

.pc-edit { max-width: 760px; margin: 0 auto; padding: 14px 20px 40px; }
.pc-edit-head { display: flex; align-items: center; gap: 10px; margin-bottom: 18px; }
.pc-edit-title { font-size: 16px; font-weight: 600; }
.pc-field { margin-bottom: 16px; }
.pc-label { font-size: 12px; font-weight: 600; margin-bottom: 5px; }
.pc-hint { font-size: 11px; color: var(--dsw-alias-label-tertiary, #999); margin-top: 4px; line-height: 1.6; }
.pc-input { width: 100%; box-sizing: border-box; padding: 9px 11px; border-radius: 9px; border: 1px solid var(--dsw-alias-border-l2, #0000001f); background: var(--dsw-alias-bg-layer-2, #fff); color: inherit; font-size: 13px; line-height: 1.65; font-family: inherit; resize: vertical; }
.pc-input:focus { outline: none; border-color: var(--dsw-alias-brand-primary, #4d6bfe); }
.pc-edit-foot { position: sticky; bottom: 0; display: flex; gap: 8px; padding: 12px 0; background: linear-gradient(transparent, var(--dsw-alias-bg-base, #fff) 30%); }
.pc-preview { margin-top: 6px; border: 1px solid var(--dsw-alias-border-l1, #00000014); border-radius: 10px; padding: 12px; font-size: 12px; white-space: pre-wrap; line-height: 1.7; background: var(--dsw-alias-bg-layer-1, #8881); max-height: 240px; overflow: auto; }
.pc-preview-label { font-size: 11px; color: var(--dsw-alias-label-tertiary, #999); margin: 10px 0 4px; }

.pc-modal-mask { position: fixed; inset: 0; background: var(--dsw-alias-bg-mask-1, #0006); display: flex; align-items: center; justify-content: center; z-index: 100; }
.pc-modal { width: 340px; border-radius: 14px; padding: 20px; background: var(--dsw-alias-bg-layer-3, #fff); border: 1px solid var(--dsw-alias-border-l2, #00000014); box-shadow: 0 16px 48px #0003; }
.pc-modal-title { font-size: 15px; font-weight: 600; margin-bottom: 8px; }
.pc-modal-desc { font-size: 12px; color: var(--dsw-alias-label-secondary, #666); line-height: 1.7; margin-bottom: 16px; }
.pc-modal-foot { display: flex; justify-content: flex-end; gap: 8px; }
.pc-modal-wide { width: 480px; max-width: calc(100vw - 40px); box-sizing: border-box; }
.pc-notice-list { max-height: 220px; overflow: auto; margin-bottom: 14px; font-size: 12px; line-height: 1.7; color: var(--dsw-alias-label-secondary, #666); word-break: break-word; }
.pc-error { color: #e5534b; font-size: 12px; margin-bottom: 10px; }

/* 会话头部按钮：与相邻的「复制会话ID / 别名」按钮同一套外观 */
.pc-hbtn { appearance: none; border: 1px solid var(--dsw-alias-interactive-bg-hover, rgba(128,128,128,.35)); border-radius: 6px; background: transparent; color: var(--dsw-alias-label-secondary, inherit); font-size: 12px; line-height: 1; padding: 4px 8px; cursor: pointer; white-space: nowrap; }
.pc-hbtn:hover { border-color: var(--dsw-alias-interactive-bg-active, rgba(128,128,128,.6)); color: var(--dsw-alias-label-primary, inherit); }
.pc-menu { position: absolute; top: calc(100% + 6px); left: 0; min-width: 180px; padding: 4px; border-radius: 8px; background: var(--dsw-alias-bg-layer-3, #fff); border: 1px solid var(--dsw-alias-border-l2, #0000001f); box-shadow: 0 8px 24px #0002; z-index: 60; color: var(--dsw-alias-label-primary, inherit); }
.pc-menu-item { padding: 7px 10px; border-radius: 6px; font-size: 13px; cursor: pointer; display: flex; align-items: center; gap: 6px; }
.pc-menu-item:hover { background: var(--dsw-alias-bg-mask-2, #8882); }
.pc-menu-empty { padding: 8px 10px; font-size: 12px; color: var(--dsw-alias-label-tertiary, #999); }
`
