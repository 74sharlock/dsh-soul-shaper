window.__ModuleLoader__.load({ id: "dsh-soul-shaper", factory: (require) => {
var module = { exports: {} }; var exports = module.exports;
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.tsx
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  default: () => index_default,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);

// src/client/PersonaPage.tsx
var React2 = __toESM(require("react"), 1);
var import_react_dom = require("react-dom");

// src/client/styles.ts
var CSS = `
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

/* \u4F1A\u8BDD\u5934\u90E8\u6309\u94AE\uFF1A\u4E0E\u76F8\u90BB\u7684\u300C\u590D\u5236\u4F1A\u8BDDID / \u522B\u540D\u300D\u6309\u94AE\u540C\u4E00\u5957\u5916\u89C2 */
.pc-hbtn { appearance: none; border: 1px solid var(--dsw-alias-interactive-bg-hover, rgba(128,128,128,.35)); border-radius: 6px; background: transparent; color: var(--dsw-alias-label-secondary, inherit); font-size: 12px; line-height: 1; padding: 4px 8px; cursor: pointer; white-space: nowrap; }
.pc-hbtn:hover { border-color: var(--dsw-alias-interactive-bg-active, rgba(128,128,128,.6)); color: var(--dsw-alias-label-primary, inherit); }
.pc-menu { position: absolute; top: calc(100% + 6px); left: 0; min-width: 180px; padding: 4px; border-radius: 8px; background: var(--dsw-alias-bg-layer-3, #fff); border: 1px solid var(--dsw-alias-border-l2, #0000001f); box-shadow: 0 8px 24px #0002; z-index: 60; color: var(--dsw-alias-label-primary, inherit); }
.pc-menu-item { padding: 7px 10px; border-radius: 6px; font-size: 13px; cursor: pointer; display: flex; align-items: center; gap: 6px; }
.pc-menu-item:hover { background: var(--dsw-alias-bg-mask-2, #8882); }
.pc-menu-empty { padding: 8px 10px; font-size: 12px; color: var(--dsw-alias-label-tertiary, #999); }
`;

// src/client/ListView.tsx
var React = __toESM(require("react"), 1);
var import_jsx_runtime = require("react/jsx-runtime");
var EditIcon = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M10.5 2.5l3 3L6 13H3v-3l7.5-7.5z", stroke: "currentColor", strokeWidth: "1.3", strokeLinejoin: "round" }) });
var TrashIcon = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3 4.5h10M6.5 4.5V3h3v1.5M5 4.5l.5 8h5l.5-8", stroke: "currentColor", strokeWidth: "1.3", strokeLinecap: "round", strokeLinejoin: "round" }) });
var ExportIcon = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 2v8M4.5 6.5L8 10l3.5-3.5M3 13h10", stroke: "currentColor", strokeWidth: "1.3", strokeLinecap: "round", strokeLinejoin: "round" }) });
function ListView(props) {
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
    onConfirmExport
  } = props;
  const inputRef = React.useRef(null);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pc-root", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pc-toolbar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pc-title", children: "\u89D2\u8272\u7BA1\u7406" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pc-count", children: selecting ? `\u5DF2\u9009 ${selectedIds.size} \u5F20` : cards.length > 0 ? `${cards.length} \u5F20\u5361` : "" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pc-spacer" }),
      selecting ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "pc-btn", onClick: onCancelSelect, children: "\u53D6\u6D88" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "button",
            className: "pc-btn pc-btn-primary",
            disabled: selectedIds.size === 0,
            onClick: onConfirmExport,
            children: "\u786E\u5B9A\u5BFC\u51FA"
          }
        )
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            ref: inputRef,
            type: "file",
            accept: ".json,application/json",
            style: { display: "none" },
            onChange: (event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              if (file) onImport(file);
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "pc-btn", onClick: () => inputRef.current?.click(), children: "\u5BFC\u5165" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "pc-btn", disabled: cards.length === 0, onClick: onStartSelect, children: "\u6279\u91CF\u5BFC\u51FA" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "pc-btn pc-btn-primary", onClick: onNew, children: "+ \u65B0\u5EFA\u89D2\u8272\u5361" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pc-scroll", children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pc-empty", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pc-empty-desc", children: "\u52A0\u8F7D\u4E2D\u2026" }) }) : cards.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pc-empty", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pc-empty-icon", children: "\u{1F3AD}" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pc-empty-title", children: "\u8FD8\u6CA1\u6709\u89D2\u8272\u5361" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pc-empty-desc", children: [
        "\u89D2\u8272\u5361\u7528\u6765\u56FA\u5B9A\u4E00\u6BB5\u5BF9\u8BDD\u91CC AI \u7684\u8BB2\u8BDD\u8BED\u6C14\u3002",
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
        "\u5EFA\u597D\u4E4B\u540E\uFF0C\u5728\u4EFB\u610F\u4F1A\u8BDD\u9876\u90E8\u300C\u4EBA\u683C\u300D\u4E0B\u62C9\u91CC\u9009\u5B83\u5373\u53EF\u751F\u6548\u3002"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "pc-btn pc-btn-primary", onClick: onNew, children: "+ \u65B0\u5EFA\u7B2C\u4E00\u5F20" })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pc-grid", children: cards.map((card) => {
      const selected = selectedIds.has(card.id);
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          className: `pc-card${selecting ? " pc-selecting" : ""}${selected ? " pc-selected" : ""}`,
          role: "button",
          tabIndex: 0,
          "aria-pressed": selecting ? selected : void 0,
          style: vtName === card.id ? { viewTransitionName: "pc-card" } : void 0,
          onClick: () => selecting ? onToggleSelect(card) : onOpen(card),
          onKeyDown: (event) => {
            if (event.key !== "Enter" && event.key !== " ") return;
            event.preventDefault();
            if (selecting) onToggleSelect(card);
            else onOpen(card);
          },
          children: [
            selecting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "pc-check", "aria-hidden": "true", children: selected ? "\u2713" : "" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pc-card-actions", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  type: "button",
                  className: "pc-icon-btn",
                  title: "\u5BFC\u51FA",
                  onClick: (event) => {
                    event.stopPropagation();
                    onExport(card);
                  },
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExportIcon, {})
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  type: "button",
                  className: "pc-icon-btn",
                  title: "\u7F16\u8F91",
                  onClick: (event) => {
                    event.stopPropagation();
                    onOpen(card);
                  },
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditIcon, {})
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  type: "button",
                  className: "pc-icon-btn pc-danger",
                  title: "\u5220\u9664",
                  onClick: (event) => {
                    event.stopPropagation();
                    onDelete(card);
                  },
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrashIcon, {})
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pc-card-name", children: card.name || "(\u672A\u547D\u540D)" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pc-card-desc", children: card.description || "\uFF08\u65E0\u63CF\u8FF0\uFF09" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pc-card-meta", children: card.personality.trim() === "" && card.examples.trim() === "" ? "\u672A\u5199\u8BBE\u5B9A\xB7\u4E0D\u4F1A\u6539\u53D8\u8BED\u6C14" : "\u5DF2\u542F\u7528\u7EA6\u675F" })
          ]
        },
        card.id
      );
    }) }) })
  ] });
}

// src/client/EditView.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
var FIELDS = [
  { key: "name", label: "\u540D\u79F0", hint: "\u4F1A\u8BDD\u9876\u90E8\u300C\u4EBA\u683C\u300D\u4E0B\u62C9\u91CC\u663E\u793A\u7684\u540D\u5B57", rows: 1 },
  { key: "description", label: "\u63CF\u8FF0", hint: "\u8FD9\u5F20\u5361\u662F\u5E72\u4EC0\u4E48\u7684\uFF0C\u53EA\u5F71\u54CD\u5217\u8868\u663E\u793A", rows: 2 },
  { key: "personality", label: "\u6027\u683C", hint: "\u600E\u4E48\u8BF4\uFF1A\u8BED\u6C14\u3001\u53E5\u957F\u3001\u7981\u7528\u7684\u8154\u8C03\u3002\u5199\u77ED\uFF0C\u522B\u5199\u6210\u5B88\u5219\u6E05\u5355", rows: 5 },
  {
    key: "examples",
    label: "\u793A\u4F8B\u5BF9\u8BDD",
    hint: "\u7528\u5355\u82B1\u62EC\u53F7\uFF1A{user} \u8BF4 / {char} \u56DE\uFF08{user}\u2192\u300C\u7528\u6237\u300D\uFF0C{char}\u2192\u5361\u540D\uFF09\u3002\u4E0D\u8981\u7528\u53CC\u82B1\u62EC\u53F7\uFF0C\u90A3\u662F\u5BBF\u4E3B\u7684\u53D8\u91CF\u8BED\u6CD5\uFF0C\u4E0D\u4F1A\u88AB\u66FF\u6362",
    rows: 8
  },
  { key: "mainPrompt", label: "\u4E3B\u63D0\u793A", hint: "\u89D2\u8272\u7684\u603B\u7EB2\uFF0C\u62FC\u5728\u6027\u683C\u540E\u9762", rows: 4 },
  { key: "postInstruction", label: "\u540E\u7F6E\u6307\u4EE4", hint: "\u653E\u5728\u7CFB\u7EDF\u63D0\u793A\u8BCD\u672B\u5C3E\u7684\u786C\u7EA6\u675F\uFF0C\u53EF\u7559\u7A7A", rows: 3 }
];
function EditView(props) {
  const { draft, isNew, busy, error, preview, vtName, onChange, onBack, onSave, onDelete, onPreview } = props;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pc-root", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pc-scroll", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pc-edit", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pc-edit-head", style: vtName !== null ? { viewTransitionName: "pc-card" } : void 0, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "pc-btn", onClick: onBack, children: "\u2190 \u8FD4\u56DE" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pc-edit-title", children: isNew ? "\u65B0\u5EFA\u89D2\u8272\u5361" : `\u7F16\u8F91\uFF1A${draft.name || "\u672A\u547D\u540D"}` })
    ] }),
    error !== "" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pc-error", children: error }) : null,
    FIELDS.map((field) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pc-field", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pc-label", children: field.label }),
      field.rows === 1 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "input",
        {
          className: "pc-input",
          value: draft[field.key],
          onChange: (event) => onChange({ [field.key]: event.target.value })
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "textarea",
        {
          className: "pc-input",
          rows: field.rows,
          value: draft[field.key],
          onChange: (event) => onChange({ [field.key]: event.target.value })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pc-hint", children: field.hint })
    ] }, field.key)),
    preview !== null ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { marginBottom: 16 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pc-preview-label", children: [
        "\u6CE8\u5165\u4F4D\u7F6E\u9884\u89C8\uFF08\u524D\u7F00 ",
        preview.prefixTokens,
        " tok \xB7 \u540E\u7F6E ",
        preview.suffixTokens,
        " tok \xB7 \u6BCF\u8F6E\u63D0\u9192",
        " ",
        preview.reminderTokens,
        " tok\uFF09"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pc-preview-label", children: "\u7CFB\u7EDF\u63D0\u793A\u8BCD\u5F00\u5934" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pc-preview", children: preview.prefix || "\uFF08\u7A7A\uFF09" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pc-preview-label", children: "\u7CFB\u7EDF\u63D0\u793A\u8BCD\u672B\u5C3E" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pc-preview", children: preview.suffix || "\uFF08\u7A7A\uFF09" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pc-preview-label", children: "\u6BCF\u8F6E\u8FFD\u52A0\u5230\u5BF9\u8BDD\u5C3E\u90E8" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pc-preview", children: preview.reminder || "\uFF08\u7A7A\uFF09" })
    ] }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "pc-edit-foot", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "pc-btn pc-btn-primary", disabled: busy, onClick: onSave, children: isNew ? "\u521B\u5EFA" : "\u4FDD\u5B58" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "pc-btn", disabled: busy || isNew, onClick: onPreview, children: "\u9884\u89C8\u6CE8\u5165\u6548\u679C" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "pc-spacer" }),
      isNew ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "pc-btn pc-btn-danger", disabled: busy, onClick: onDelete, children: "\u5220\u9664" })
    ] })
  ] }) }) });
}

// src/client/api.ts
var EMPTY_CARD = {
  id: "",
  name: "",
  description: "",
  personality: "",
  examples: "",
  mainPrompt: "",
  postInstruction: ""
};
var BASE = "/soul-shaper/api";
async function request(path, init) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "content-type": "application/json" },
    ...init
  });
  const text = await res.text();
  if (!res.ok) {
    let message = `HTTP ${res.status}`;
    try {
      const parsed = JSON.parse(text);
      if (typeof parsed.error === "string") message = parsed.error;
    } catch {
    }
    throw new Error(message);
  }
  return text === "" ? null : JSON.parse(text);
}
var listCards = () => request("/cards").then((data) => data.cards);
var saveCard = (card) => request("/cards", { method: "POST", body: JSON.stringify(card) }).then((data) => data.card);
var deleteCard = (id) => request("/cards/delete", { method: "POST", body: JSON.stringify({ id }) });
var previewCard = (id) => request(`/preview?cardId=${encodeURIComponent(id)}`);
var getBinding = (sessionId) => request(`/binding?sessionId=${encodeURIComponent(sessionId)}`).then((data) => data.cardId);
var setBinding = (sessionId, cardId) => request("/binding", {
  method: "POST",
  body: JSON.stringify({ sessionId, cardId })
}).then((data) => data.cardId);

// src/client/transfer.ts
var EDITABLE_FIELDS = ["description", "personality", "examples", "mainPrompt", "postInstruction"];
function toExportCard(card) {
  return {
    name: card.name,
    description: card.description,
    personality: card.personality,
    examples: card.examples,
    mainPrompt: card.mainPrompt,
    postInstruction: card.postInstruction
  };
}
function parseCardsJson(text) {
  let raw;
  try {
    raw = JSON.parse(text);
  } catch (error) {
    return { ok: false, error: `\u6587\u4EF6\u4E0D\u662F\u5408\u6CD5\u7684 JSON\uFF1A${error.message}` };
  }
  if (!Array.isArray(raw)) return { ok: false, error: "\u6587\u4EF6\u5185\u5BB9\u5FC5\u987B\u662F\u4E00\u4E2A\u6570\u7EC4\uFF08[ \u2026 ]\uFF09" };
  const cards = [];
  const errors = [];
  raw.forEach((item, index) => {
    const label = `\u7B2C ${index + 1} \u6761`;
    if (item === null || typeof item !== "object" || Array.isArray(item)) {
      errors.push(`${label}\uFF1A\u4E0D\u662F\u5BF9\u8C61`);
      return;
    }
    const obj = item;
    const name = typeof obj.name === "string" ? obj.name.trim() : "";
    const shown = name !== "" ? `\u300C${name}\u300D` : "";
    const problems = [];
    if (typeof obj.name !== "string") problems.push("name \u7F3A\u5931\u6216\u4E0D\u662F\u5B57\u7B26\u4E32");
    else if (name === "") problems.push("name \u4E3A\u7A7A");
    for (const field of EDITABLE_FIELDS) {
      if (obj[field] !== void 0 && typeof obj[field] !== "string") problems.push(`${field} \u4E0D\u662F\u5B57\u7B26\u4E32`);
    }
    if (problems.length > 0) {
      errors.push(`${label}${shown}\uFF1A${problems.join("\uFF1B")}`);
      return;
    }
    cards.push({
      name,
      description: typeof obj.description === "string" ? obj.description : "",
      personality: typeof obj.personality === "string" ? obj.personality : "",
      examples: typeof obj.examples === "string" ? obj.examples : "",
      mainPrompt: typeof obj.mainPrompt === "string" ? obj.mainPrompt : "",
      postInstruction: typeof obj.postInstruction === "string" ? obj.postInstruction : ""
    });
  });
  return { ok: true, cards, errors, total: raw.length };
}
async function saveJsonFile(text, suggestedName) {
  const w = window;
  if (typeof w.showSaveFilePicker === "function") {
    try {
      const handle = await w.showSaveFilePicker({
        suggestedName,
        types: [{ description: "JSON \u6587\u4EF6", accept: { "application/json": [".json"] } }]
      });
      const writable = await handle.createWritable();
      await writable.write(text);
      await writable.close();
      return true;
    } catch (error) {
      if (error?.name === "AbortError") return false;
      throw error;
    }
  }
  const blob = new Blob([text], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = suggestedName;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1e3);
  return true;
}
function safeFileName(name) {
  const trimmed = name.trim();
  return (trimmed === "" ? "\u672A\u547D\u540D" : trimmed).replace(/[\\/:*?"<>|]/g, "_");
}

// src/client/PersonaPage.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
function canViewTransition() {
  if (typeof document === "undefined") return false;
  const doc = document;
  if (typeof doc.startViewTransition !== "function") return false;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function PersonaPage() {
  const [cards, setCards] = React2.useState([]);
  const [loading, setLoading] = React2.useState(true);
  const [view, setView] = React2.useState("list");
  const [draft, setDraft] = React2.useState(EMPTY_CARD);
  const [preview, setPreview] = React2.useState(null);
  const [error, setError] = React2.useState("");
  const [busy, setBusy] = React2.useState(false);
  const [confirming, setConfirming] = React2.useState(null);
  const [vtName, setVtName] = React2.useState(null);
  const [selecting, setSelecting] = React2.useState(false);
  const [selectedIds, setSelectedIds] = React2.useState(/* @__PURE__ */ new Set());
  const [notice, setNotice] = React2.useState(null);
  const reload = React2.useCallback(() => {
    setLoading(true);
    listCards().then((next) => setCards(next)).catch((e) => setError(e.message)).finally(() => setLoading(false));
  }, []);
  React2.useEffect(() => {
    reload();
  }, [reload]);
  const trasitionTo = (name, next) => {
    if (!canViewTransition()) {
      next();
      return;
    }
    setVtName(name);
    const doc = document;
    const transition = doc.startViewTransition(() => {
      (0, import_react_dom.flushSync)(next);
    });
    transition.finished.finally(() => setVtName(null));
  };
  const openCard = (card) => {
    trasitionTo(card.id === "" ? "new" : card.id, () => {
      setDraft(card);
      setPreview(null);
      setError("");
      setView("edit");
    });
  };
  const backToList = () => {
    const name = draft.id === "" ? "new" : draft.id;
    trasitionTo(name, () => {
      setView("list");
      setPreview(null);
      setError("");
    });
    reload();
  };
  const save = async () => {
    setBusy(true);
    setError("");
    try {
      const saved = await saveCard(draft);
      setDraft(saved);
      reload();
      trasitionTo(saved.id, () => setView("list"));
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };
  const showPreview = async () => {
    if (draft.id === "") return;
    try {
      setPreview(await previewCard(draft.id));
    } catch (e) {
      setError(e.message);
    }
  };
  const confirmDelete = async () => {
    const target = confirming;
    if (target === null) return;
    setBusy(true);
    setError("");
    try {
      await deleteCard(target.id);
      setConfirming(null);
      if (draft.id === target.id) {
        setDraft(EMPTY_CARD);
        setPreview(null);
        setView("list");
      }
      reload();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };
  const startSelect = () => {
    setSelectedIds(/* @__PURE__ */ new Set());
    setSelecting(true);
  };
  const cancelSelect = () => {
    setSelectedIds(/* @__PURE__ */ new Set());
    setSelecting(false);
  };
  const toggleSelect = (card) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(card.id)) next.delete(card.id);
      else next.add(card.id);
      return next;
    });
  };
  const exportCards = async (list, fileName) => {
    try {
      const text = JSON.stringify(list.map(toExportCard), null, 2);
      return await saveJsonFile(text, fileName);
    } catch (e) {
      setNotice({ title: "\u5BFC\u51FA\u5931\u8D25", lines: [e.message] });
      return false;
    }
  };
  const exportOne = (card) => {
    void exportCards([card], `\u89D2\u8272\u5361-${safeFileName(card.name)}.json`);
  };
  const confirmBatchExport = async () => {
    const picked = cards.filter((card) => selectedIds.has(card.id));
    if (picked.length === 0) return;
    const saved = await exportCards(picked, `\u89D2\u8272\u5361-${picked.length}\u5F20.json`);
    if (saved) cancelSelect();
  };
  const importFile = async (file) => {
    let text;
    try {
      text = await file.text();
    } catch (e) {
      setNotice({ title: "\u5BFC\u5165\u5931\u8D25", lines: [`\u8BFB\u4E0D\u4E86\u8FD9\u4E2A\u6587\u4EF6\uFF1A${e.message}`] });
      return;
    }
    const parsed = parseCardsJson(text);
    if (!parsed.ok) {
      setNotice({ title: "\u5BFC\u5165\u5931\u8D25", lines: [parsed.error] });
      return;
    }
    let imported = 0;
    const failures = [...parsed.errors];
    for (const card of parsed.cards) {
      try {
        await saveCard({ ...EMPTY_CARD, ...card });
        imported += 1;
      } catch (e) {
        failures.push(`\u300C${card.name}\u300D\uFF1A\u4FDD\u5B58\u5931\u8D25\uFF08${e.message}\uFF09`);
      }
    }
    reload();
    const skipped = parsed.total - imported;
    setNotice({
      title: "\u5BFC\u5165\u5B8C\u6210",
      desc: skipped > 0 ? `\u6210\u529F\u5BFC\u5165 ${imported} \u5F20\uFF0C\u8DF3\u8FC7 ${skipped} \u5F20\u3002` : `\u6210\u529F\u5BFC\u5165 ${imported} \u5F20\u3002`,
      lines: failures
    });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("style", { children: CSS }),
    view === "list" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      ListView,
      {
        cards,
        loading,
        vtName,
        selecting,
        selectedIds,
        onNew: () => openCard(EMPTY_CARD),
        onOpen: openCard,
        onDelete: (card) => setConfirming(card),
        onExport: exportOne,
        onImport: (file) => void importFile(file),
        onStartSelect: startSelect,
        onCancelSelect: cancelSelect,
        onToggleSelect: toggleSelect,
        onConfirmExport: () => void confirmBatchExport()
      }
    ) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      EditView,
      {
        draft,
        isNew: draft.id === "",
        busy,
        error,
        preview,
        vtName,
        onChange: (patch) => setDraft((prev) => ({ ...prev, ...patch })),
        onBack: backToList,
        onSave: save,
        onDelete: () => setConfirming(draft),
        onPreview: showPreview
      }
    ),
    confirming !== null ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "pc-modal-mask", onClick: () => setConfirming(null), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "pc-modal", onClick: (event) => event.stopPropagation(), children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "pc-modal-title", children: [
        "\u5220\u9664\u300C",
        confirming.name || "\u672A\u547D\u540D",
        "\u300D\uFF1F"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "pc-modal-desc", children: "\u5220\u9664\u540E\u8FD9\u5F20\u5361\u4ECE\u6240\u6709\u7ED1\u5B9A\u7684\u4F1A\u8BDD\u4E0A\u89E3\u9664\uFF0C\u7ACB\u5373\u6062\u590D\u9ED8\u8BA4\u8BED\u6C14\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002" }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "pc-modal-foot", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "pc-btn", onClick: () => setConfirming(null), children: "\u53D6\u6D88" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "pc-btn pc-btn-primary", disabled: busy, onClick: confirmDelete, children: "\u786E\u8BA4\u5220\u9664" })
      ] })
    ] }) }) : null,
    notice !== null ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "pc-modal-mask", onClick: () => setNotice(null), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "pc-modal pc-modal-wide", onClick: (event) => event.stopPropagation(), children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "pc-modal-title", children: notice.title }),
      notice.desc ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "pc-modal-desc", children: notice.desc }) : null,
      notice.lines.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "pc-notice-list", children: notice.lines.map((line, index) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { children: line }, index)) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "pc-modal-foot", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "pc-btn pc-btn-primary", onClick: () => setNotice(null), children: "\u77E5\u9053\u4E86" }) })
    ] }) }) : null
  ] });
}

// src/client/PersonaButton.tsx
var React3 = __toESM(require("react"), 1);
var import_react_dom2 = require("react-dom");
var import_jsx_runtime4 = require("react/jsx-runtime");
function PersonaButton({ sessionId }) {
  const [cards, setCards] = React3.useState([]);
  const [cardId, setCardId] = React3.useState(null);
  const [open, setOpen] = React3.useState(false);
  const [pos, setPos] = React3.useState(null);
  const btnRef = React3.useRef(null);
  const menuRef = React3.useRef(null);
  React3.useEffect(() => {
    listCards().then(setCards).catch(() => void 0);
    getBinding(sessionId).then(setCardId).catch(() => void 0);
  }, [sessionId]);
  React3.useEffect(() => {
    if (!open) return;
    const onClickAway = (event) => {
      const target = event.target;
      if (btnRef.current?.contains(target)) return;
      if (menuRef.current?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener("mousedown", onClickAway);
    return () => document.removeEventListener("mousedown", onClickAway);
  }, [open]);
  const toggle = () => {
    if (open) {
      setOpen(false);
      return;
    }
    const rect = btnRef.current?.getBoundingClientRect();
    if (rect) setPos({ top: rect.bottom + 6, left: rect.left });
    setOpen(true);
    listCards().then(setCards).catch(() => void 0);
  };
  const apply2 = async (next) => {
    setOpen(false);
    try {
      setCardId(await setBinding(sessionId, next));
    } catch {
    }
  };
  const current = cards.find((card) => card.id === cardId);
  const label = current ? current.name || "(\u672A\u547D\u540D)" : "\u65E0";
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { style: { position: "relative", display: "inline-block" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("style", { children: CSS }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { ref: btnRef, type: "button", className: "pc-hbtn", onClick: toggle, children: [
      "\u4EBA\u683C \xB7 ",
      label,
      " \u25BE"
    ] }),
    open && pos ? (0, import_react_dom2.createPortal)(
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
        "div",
        {
          ref: menuRef,
          className: "pc-menu",
          style: { position: "fixed", top: pos.top, left: pos.left },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "pc-menu-item", onClick: () => apply2(null), children: [
              cardId === null ? "\u25CF" : "\u25CB",
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: "\u65E0" })
            ] }),
            cards.map((card) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "pc-menu-item", onClick: () => apply2(card.id), children: [
              cardId === card.id ? "\u25CF" : "\u25CB",
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: card.name || "(\u672A\u547D\u540D)" })
            ] }, card.id)),
            cards.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "pc-menu-empty", children: "\u8FD8\u6CA1\u6709\u89D2\u8272\u5361\uFF08\u53BB\u8BBE\u7F6E\u533A\u300C\u89D2\u8272\u7BA1\u7406\u300D\u65B0\u5EFA\uFF09" }) : null
          ]
        }
      ),
      document.body
    ) : null
  ] });
}

// src/client/index.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
var PANEL_ID = "soul-shaper";
function PersonaIcon() {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("svg", { width: "16", height: "16", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("circle", { cx: "8", cy: "5", r: "3", stroke: "currentColor", strokeWidth: "1.4" }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M2.5 14c0-3 2.5-4.5 5.5-4.5s5.5 1.5 5.5 4.5", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round" })
  ] });
}
var inject = ["slots"];
function apply(ctx) {
  ctx.slots.inject("main", () => ctx.slots.register({ name: "main", key: PANEL_ID }, PersonaPage));
  ctx.slots.inject(
    "sidebar.panellist",
    () => ctx.slots.register(
      { name: "sidebar.panellist", id: PANEL_ID, order: 30, label: () => "\u89D2\u8272\u7BA1\u7406" },
      PersonaIcon
    )
  );
  ctx.slots.inject(
    "conversation.session.header.actions",
    () => ctx.slots.register(
      { name: "conversation.session.header.actions", id: "soul-shaper", order: 25 },
      (props) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(PersonaButton, { sessionId: props.sessionId })
    )
  );
  ctx.slots.inject(
    "conversation.hero.options",
    () => ctx.slots.register(
      { name: "conversation.hero.options", id: "soul-shaper", order: 20 },
      (props) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(PersonaButton, { sessionId: props.sessionId })
    )
  );
}
var index_default = { inject, apply };
return module.exports; } });
