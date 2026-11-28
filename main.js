var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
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
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// main.ts
var main_exports = {};
__export(main_exports, {
  default: () => ZiyanActWorkbenchPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian = require("obsidian");

// theme-data.gen.ts
var THEME_CSS = '/* ============================================================\n   ACT Workspace \u2014 Payview SaaS Style\n   \u65B9\u5411: \u767D\u8272\u753B\u5E03 + \u6DF1\u7EFF\u4E3B\u8272 + \u67D4\u548C\u9634\u5F71 + \u73B0\u4EE3 SaaS \u4EEA\u8868\u76D8\n   \u53C2\u8003: Payview Task Management Platform\n   ============================================================ */\n\n.act-root {\n  --act-bg: #F4F6F3;\n  --act-card: #FFFFFF;\n  --act-card-dark: #1B3A2D;\n  --act-green: #40916C;\n  --act-green-deep: #2D6A4F;\n  --act-green-light: #D8F3DC;\n  --act-green-muted: #B7E4C7;\n  --act-purple: #95D5B2;\n  --act-purple-deep: #2D6A4F;\n  --act-text: #1B4332;\n  --act-text-soft: #40514E;\n  --act-text-faint: #8FA39B;\n  --act-text-inv: #FFFFFF;\n  --act-border: rgba(45, 106, 79, 0.10);\n  --act-border-strong: rgba(45, 106, 79, 0.20);\n  --act-red: #E06C75;\n  --act-orange: #D19A66;\n  --act-positive: #40916C;\n  --act-shadow-sm: 0 2px 8px rgba(27, 67, 50, 0.06);\n  --act-shadow: 0 4px 20px rgba(27, 67, 50, 0.08);\n  --act-shadow-lg: 0 8px 32px rgba(27, 67, 50, 0.10);\n  --act-warm-yellow: #FFF8E7;\n  --act-warm-yellow-border: #F5E6C8;\n  --act-warm-blue: #EEF4FF;\n  --act-warm-blue-border: #D4E2F5;\n  --act-warm-pink: #FFF0F0;\n  --act-warm-pink-border: #F5D4D4;\n  --act-r: 20px;\n  --act-r-sm: 14px;\n  --act-font: Inter, "SF Pro Text", -apple-system, system-ui, "Noto Sans SC", sans-serif;\n  --act-mono: "SF Mono", ui-monospace, Menlo, Consolas, monospace;\n\n  min-height: 100%;\n  padding: 32px;\n  color: var(--act-text);\n  font-family: var(--act-font);\n  font-size: 14px;\n  line-height: 1.5;\n  background: var(--act-bg);\n  overflow-y: auto;\n  -webkit-font-smoothing: antialiased;\n}\n\n.act-root *,\n.act-root *::before,\n.act-root *::after {\n  box-sizing: border-box;\n}\n\n.act-root button,\n.act-root a {\n  text-decoration: none;\n}\n\n/* ========= OVERVIEW CARD \u2014 \u7EFF\u8272\u865A\u7EBF\u8FB9\u6846\uFF0C\u53C2\u8003 Payview Profile Card ========= */\n.act-overview {\n  max-width: 1480px;\n  margin: 0 auto 20px;\n  padding: 20px 24px;\n  border: 2px dashed var(--act-green-muted);\n  border-radius: var(--act-r);\n  background: var(--act-card);\n  box-shadow: var(--act-shadow-sm);\n}\n\n/* --- \u5DE5\u5177\u680F --- */\n.act-ov-toolbar {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.act-ov-skill-header {\n  display: flex;\n  align-items: baseline;\n  gap: 10px;\n}\n\n.act-ov-skill-title {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--act-text);\n}\n\n.act-ov-skill-desc {\n  font-size: 11px;\n  color: var(--act-text-soft);\n}\n\n.act-ov-skills {\n  display: flex;\n  gap: 6px;\n  flex-wrap: wrap;\n  min-width: 0;\n}\n\n.act-ov-skill {\n  padding: 5px 12px;\n  border: 1.5px solid var(--act-border-strong);\n  border-radius: 999px;\n  background: var(--act-card);\n  color: var(--act-text-soft);\n  font-size: 11px;\n  font-weight: 600;\n  line-height: 1.3;\n  white-space: nowrap;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n\n.act-ov-skill:hover {\n  background: var(--act-green-light);\n  color: var(--act-green-deep);\n  border-color: var(--act-green-muted);\n}\n\n/* ========= TABS \u2014 \u836F\u4E38\u5F62\u5BFC\u822A\uFF0C\u53C2\u8003 Payview \u9876\u90E8 ========= */\n.act-tabs {\n  display: flex;\n  gap: 6px;\n  max-width: 1480px;\n  margin: 0 auto;\n  padding: 6px 8px;\n  border: 0;\n  border-radius: 999px;\n  background: var(--act-card);\n  box-shadow: var(--act-shadow-sm);\n}\n\n.act-tab {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 10px 18px;\n  border: 0;\n  border-radius: 999px;\n  background: transparent !important;\n  color: var(--act-text-faint);\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  box-shadow: none !important;\n  transition: all 0.2s ease;\n}\n.act-tab-icon { font-size: 14px; }\n.act-tab-label { letter-spacing: 0.3px; }\n\n.act-tab:hover {\n  background: var(--act-green-light) !important;\n  color: var(--act-green-deep);\n}\n\n.act-tab.is-active {\n  background: var(--act-card-dark) !important;\n  color: var(--act-text-inv) !important;\n  font-weight: 700;\n}\n\n.act-action-button {\n  display: inline-flex;\n  width: 100%;\n  min-height: 42px;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 10px 14px;\n  border: 1.5px solid var(--act-border-strong) !important;\n  border-radius: 999px !important;\n  background: var(--act-card) !important;\n  color: var(--act-text) !important;\n  font-size: 13px;\n  font-weight: 600;\n  box-shadow: var(--act-shadow-sm);\n  transition: all 0.2s ease;\n}\n\n.act-action-button:hover {\n  background: var(--act-green) !important;\n  color: var(--act-text-inv) !important;\n  border-color: var(--act-green) !important;\n  box-shadow: 0 4px 12px rgba(64, 145, 108, 0.2);\n}\n\n.act-action-icon {\n  display: inline-flex;\n  flex: 0 0 auto;\n  width: 16px;\n  height: 16px;\n  align-items: center;\n  justify-content: center;\n}\n\n.act-action-icon svg {\n  width: 16px;\n  height: 16px;\n}\n\n.act-action-label {\n  display: inline-block !important;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n/* ========= TAB BODY ========= */\n.act-tab-body {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n  max-width: 1480px;\n  margin: 0 auto 20px;\n  padding: 24px 0;\n  border: 0;\n  border-radius: 0;\n  background: transparent;\n  box-shadow: none;\n}\n\n/* ========= PANELS ========= */\n.act-panel-grid {\n  display: grid;\n  grid-template-columns: minmax(0, 1.55fr) minmax(280px, 1fr);\n  gap: 20px;\n  align-items: start;\n}\n\n.act-panel-main,\n.act-panel-side {\n  display: flex;\n  min-width: 0;\n  flex-direction: column;\n  gap: 20px;\n}\n\n/* ========= SECTION ========= */\n.act-section {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  padding: 24px;\n  border: 1px solid var(--act-border);\n  border-radius: var(--act-r);\n  background: var(--act-card);\n  color: var(--act-text);\n  box-shadow: var(--act-shadow);\n}\n\n.act-section::before {\n  content: attr(data-label);\n  display: block;\n  margin: 0 0 6px;\n  color: var(--act-green);\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.06em;\n}\n\n.act-section::after {\n  content: none;\n}\n\n/* \u6DF1\u8272\u53D8\u4F53 section */\n.act-section[data-theme="dark"] {\n  background: var(--act-card-dark);\n  border-color: rgba(255, 255, 255, 0.06);\n  color: var(--act-text-inv);\n  box-shadow: var(--act-shadow-lg);\n}\n\n.act-section[data-theme="dark"]::before {\n  color: var(--act-green-muted);\n}\n\n.act-section[data-theme="dark"] .act-section-title {\n  color: var(--act-text-inv);\n}\n\n.act-section[data-theme="dark"] .act-task-row,\n.act-section[data-theme="dark"] .act-subtask {\n  color: rgba(255, 255, 255, 0.85);\n  border-top-color: rgba(255, 255, 255, 0.08);\n}\n\n.act-section[data-theme="dark"] .act-task-row:hover,\n.act-section[data-theme="dark"] .act-subtask:hover {\n  background: rgba(255, 255, 255, 0.06);\n  color: #FFFFFF;\n}\n\n.act-section[data-theme="dark"] .act-task-row.is-done {\n  color: rgba(255, 255, 255, 0.35);\n}\n\n.act-section[data-theme="dark"] .act-empty,\n.act-section[data-theme="dark"] .act-hint,\n.act-section[data-theme="dark"] .act-source-note {\n  color: rgba(255, 255, 255, 0.4);\n}\n\n.act-section-title {\n  margin: 0 0 14px;\n  padding-right: 0;\n  color: var(--act-text);\n  font-size: 18px;\n  font-weight: 700;\n  line-height: 1.25;\n  letter-spacing: -0.01em;\n}\n\n.act-source-note {\n  position: static;\n  order: 99;\n  max-width: none;\n  margin-top: 14px;\n  padding-top: 10px;\n  border-top: 1px solid rgba(22, 57, 43, 0.10);\n  color: var(--act-text-faint);\n  font-size: 10px;\n  font-weight: 450;\n  line-height: 1.45;\n  opacity: 0.72;\n  text-align: left;\n  white-space: normal;\n}\n\n.act-action-btn-group {\n  position: absolute;\n  top: 42px;\n  right: 18px;\n  display: flex;\n  gap: 6px;\n}\n\n.act-action-btn-group .act-small-action {\n  position: static;\n}\n\n.act-small-action {\n  position: absolute;\n  top: 42px;\n  right: 18px;\n  padding: 6px 14px;\n  border: 1px solid var(--act-border-strong);\n  border-radius: 999px;\n  background: var(--act-card);\n  color: var(--act-green-deep);\n  font-size: 12px;\n  font-weight: 600;\n  line-height: 1.2;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n\n.act-small-action:hover {\n  background: var(--act-green);\n  color: var(--act-text-inv);\n  border-color: var(--act-green);\n}\n\n.act-section[data-theme="dark"] .act-flow-step {\n  background: rgba(255, 255, 255, 0.06);\n  border-color: rgba(255, 255, 255, 0.10);\n  color: rgba(255, 255, 255, 0.55);\n}\n\n.act-section[data-theme="dark"] .act-flow-step:hover {\n  background: var(--act-green-muted);\n  color: var(--act-card-dark);\n  border-color: var(--act-green-muted);\n}\n\n.act-section[data-theme="dark"] .act-flow-step.is-active {\n  background: var(--act-text-inv);\n  color: var(--act-card-dark);\n  border-color: var(--act-text-inv);\n}\n\n.act-section[data-theme="dark"] .act-flow-step.is-done {\n  background: var(--act-green);\n  color: var(--act-text-inv);\n  border-color: var(--act-green);\n}\n\n.act-section[data-theme="dark"] .act-day {\n  background: rgba(255, 255, 255, 0.06);\n  border-color: rgba(255, 255, 255, 0.10);\n  color: rgba(255, 255, 255, 0.65);\n}\n\n.act-section[data-theme="dark"] .act-day:hover {\n  background: var(--act-green-muted);\n  color: var(--act-card-dark);\n}\n\n.act-section[data-theme="dark"] .act-day.is-today {\n  background: var(--act-green);\n  color: var(--act-text-inv);\n  border-color: var(--act-green);\n}\n\n.act-section[data-theme="dark"] .act-day.is-empty {\n  background: transparent;\n  border-style: dashed;\n  border-color: rgba(255, 255, 255, 0.12);\n  color: rgba(255, 255, 255, 0.25);\n}\n\n.act-section[data-theme="dark"] .act-small-action {\n  border-color: rgba(255, 255, 255, 0.15);\n  background: rgba(255, 255, 255, 0.06);\n  color: var(--act-green-muted);\n}\n\n.act-section[data-theme="dark"] .act-small-action:hover {\n  background: var(--act-green);\n  color: var(--act-text-inv);\n}\n\n/* ========= TEXT ELEMENTS ========= */\n.act-empty,\n.act-hint,\n.act-more {\n  color: var(--act-text-faint);\n  font-size: 13px;\n  line-height: 1.55;\n}\n\n.act-note {\n  padding: 12px 16px;\n  border-radius: var(--act-r-sm);\n  background: var(--act-bg);\n  color: var(--act-text-soft);\n  font-size: 13px;\n  line-height: 1.55;\n}\n\n.act-action-remark-box {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  margin-top: 8px;\n  padding: 0;\n  border: 0;\n  border-radius: 0;\n  background: transparent;\n  color: var(--act-text-faint);\n  font-size: 12px;\n  line-height: 1.45;\n}\n\n.act-action-remark-row {\n  display: flex;\n  gap: 8px;\n  min-width: 0;\n}\n\n.act-action-remark-label {\n  flex: 0 0 auto;\n  color: var(--act-text-faint);\n  font-size: 10px;\n  font-weight: 700;\n}\n\n.act-action-remark-text {\n  min-width: 0;\n  color: var(--act-text-soft);\n}\n\n/* ========= TASKS ========= */\n.act-task-row,\n.act-subtask {\n  display: block;\n  padding: 10px 0;\n  border-top: 1px solid var(--act-border);\n  color: var(--act-text);\n  font-size: 13.5px;\n  line-height: 1.45;\n  text-decoration: none;\n  cursor: pointer;\n  transition: all 0.15s ease;\n}\n\n.act-task-row:first-of-type,\n.act-subtask:first-of-type {\n  border-top: none;\n}\n\n.act-task-row:hover,\n.act-subtask:hover {\n  color: var(--act-text);\n  background: var(--act-green-light);\n  padding-left: 10px;\n  border-radius: 8px;\n}\n\n.act-task-row.is-done {\n  color: var(--act-text-faint);\n  text-decoration: line-through;\n}\n\n/* ========= DIDA FIXED SCHEDULE ========= */\n.act-dida-layout {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  margin-top: 12px;\n}\n\n.act-dida-source-inline {\n  margin: -4px 0 14px;\n  color: var(--act-text-faint);\n  font-size: 10px;\n  font-weight: 400;\n}\n\n.act-dida-header-actions {\n  position: absolute;\n  top: 38px;\n  right: 18px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.act-dida-tool {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  min-height: 32px;\n  padding: 0 12px;\n  border: 1px solid var(--act-border-strong);\n  border-radius: 999px;\n  background: var(--act-card);\n  color: var(--act-text-soft);\n  font-size: 11px;\n  font-weight: 600;\n  line-height: 1;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n\n.act-dida-tool:hover {\n  background: var(--act-green);\n  color: var(--act-text-inv);\n  border-color: var(--act-green);\n}\n\n.act-dida-tool-icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 14px;\n  height: 14px;\n  flex: 0 0 auto;\n}\n\n.act-dida-tool-label {\n  display: inline-flex;\n  align-items: center;\n  line-height: 1;\n}\n\n.act-dida-panel {\n  min-width: 0;\n  padding: 16px;\n  border: 1px solid var(--act-border);\n  border-radius: var(--act-r-sm);\n  background: var(--act-bg);\n  transition: padding 0.16s ease, background-color 0.16s ease, border-color 0.16s ease;\n}\n\n/* \u5F69\u8272\u9762\u677F \u2014 \u4ECA\u65E5\u6696\u9EC4\uFF0C\u672A\u5B89\u6392\u6696\u84DD\uFF0C\u53C2\u8003 Payview \u9879\u76EE\u5F69\u8272\u5361 */\n.act-dida-panel:first-child {\n  background: var(--act-warm-yellow);\n  border-color: var(--act-warm-yellow-border);\n}\n\n.act-dida-panel:nth-child(2) {\n  background: var(--act-warm-blue);\n  border-color: var(--act-warm-blue-border);\n}\n\n.act-dida-panel-head {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 12px;\n}\n\n.act-dida-panel.is-collapsed {\n  padding: 14px 16px;\n  cursor: pointer;\n}\n\n.act-dida-panel-toggle {\n  display: inline-flex;\n  min-width: 0;\n  align-items: center;\n  gap: 6px;\n  padding: 0;\n  border: 0 !important;\n  background: transparent !important;\n  color: var(--act-text) !important;\n  box-shadow: none !important;\n  cursor: pointer;\n  text-align: left;\n}\n\n.act-dida-panel-toggle-icon {\n  display: inline-flex;\n  width: 14px;\n  flex: 0 0 14px;\n  justify-content: center;\n  color: var(--act-text-faint);\n  font-size: 12px;\n  line-height: 1;\n}\n\n.act-dida-panel-title {\n  color: var(--act-text);\n  font-size: 14px;\n  font-weight: 700;\n  line-height: 1.25;\n}\n\n.act-dida-count {\n  flex: 0 0 auto;\n  color: var(--act-text-faint);\n  font-size: 12px;\n  font-weight: 600;\n  text-align: right;\n}\n\n.act-dida-filter {\n  display: inline-flex;\n  max-width: 100%;\n  margin-top: 8px;\n  padding: 5px 8px;\n  border-radius: 8px;\n  background: var(--act-card);\n  color: var(--act-text-soft);\n  font-family: var(--act-mono);\n  font-size: 10px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.act-dida-task {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 10px 0;\n  border-top: 1px solid var(--act-border);\n}\n\n.act-dida-task:first-child {\n  border-top: 0;\n}\n\n.act-dida-task.is-completing {\n  opacity: 0.55;\n  pointer-events: none;\n}\n\n.act-dida-task.is-mutating {\n  opacity: 0.55;\n  pointer-events: none;\n}\n\n.act-dida-check {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 16px;\n  height: 18px;\n  flex: 0 0 16px;\n  margin-top: 2px;\n  cursor: pointer;\n}\n\n.act-dida-check > div {\n  width: 12px;\n  height: 12px;\n  border: 1.5px solid var(--act-text-faint);\n  border-radius: 50%;\n  transition: all 0.15s ease;\n}\n\n.act-dida-check:hover > div {\n  border-color: var(--act-green);\n  background: var(--act-green);\n}\n\n.act-dida-body {\n  display: flex;\n  flex: 1 1 auto;\n  min-width: 0;\n  flex-direction: column;\n  gap: 4px;\n}\n\n.act-dida-title {\n  display: block;\n  min-width: 0;\n  color: var(--act-text);\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 1.45;\n  overflow-wrap: anywhere;\n}\n\n.act-dida-priority {\n  display: inline-flex;\n  align-items: center;\n  margin-left: 6px;\n  padding: 1px 7px;\n  border-radius: 999px;\n  background: var(--act-green);\n  color: var(--act-text-inv);\n  font-size: 10px;\n  font-weight: 700;\n  line-height: 1.3;\n  vertical-align: middle;\n}\n\n.act-dida-overdue {\n  display: inline-flex;\n  align-items: center;\n  margin-left: 6px;\n  padding: 1px 7px;\n  border-radius: 999px;\n  background: #FFE7E0;\n  color: #B5422B;\n  font-size: 10px;\n  font-weight: 700;\n  line-height: 1.3;\n  vertical-align: middle;\n}\n\n.act-dida-due {\n  color: var(--act-text-faint);\n  font-size: 11px;\n  font-weight: 500;\n}\n\n.act-dida-due.is-overdue {\n  color: #B5422B;\n  font-weight: 700;\n}\n\n.act-dida-task-actions {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  flex: 0 0 auto;\n  margin-left: auto;\n}\n\n.act-dida-task-action {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 24px;\n  height: 24px;\n  padding: 0;\n  border: 1px solid var(--act-border);\n  border-radius: 999px;\n  background: var(--act-card);\n  color: var(--act-text-faint);\n  cursor: pointer;\n}\n\n.act-dida-task-action svg {\n  width: 13px;\n  height: 13px;\n  color: currentColor;\n  stroke: currentColor;\n}\n\n.act-dida-task-action:hover {\n  border-color: var(--act-green);\n  background: var(--act-green-light);\n  color: var(--act-green-deep);\n}\n\n.act-dida-desc {\n  color: var(--act-text-faint);\n  font-size: 11px;\n  line-height: 1.4;\n  overflow-wrap: anywhere;\n}\n\n/* ========= GROUP LABEL \u2014 \u5F69\u8272\u533A\u5206\u805A\u7126/\u8DDF\u8FDB ========= */\n.act-group-label {\n  display: inline-flex;\n  width: fit-content;\n  margin: 12px 0 6px;\n  padding: 5px 14px;\n  border-radius: 999px;\n  background: var(--act-green-light);\n  color: var(--act-green-deep);\n  font-size: 12px;\n  font-weight: 700;\n}\n\n/* \u805A\u7126\u7EC4\u7528\u6696\u7C89\u8272\u6807\u7B7E */\n.act-group-label:first-of-type {\n  background: var(--act-warm-pink);\n  color: #C25050;\n  border: 1px solid var(--act-warm-pink-border);\n}\n\n/* \u8DDF\u8FDB\u7EC4\u7528\u6696\u84DD\u8272\u6807\u7B7E */\n.act-group-label:nth-of-type(2) {\n  background: var(--act-warm-blue);\n  color: #4A7AB5;\n  border: 1px solid var(--act-warm-blue-border);\n}\n\n/* ========= CARDS \u2014 \u53C2\u8003 Payview \u9879\u76EE\u5361\u7247\u98CE\u683C ========= */\n.act-action-card,\n.act-project-card,\n.act-read-item {\n  margin-top: 10px;\n  padding: 16px;\n  border: 1px solid var(--act-border);\n  border-left: 4px solid var(--act-green-muted);\n  border-radius: var(--act-r-sm);\n  background: var(--act-card);\n  box-shadow: var(--act-shadow-sm);\n  transition: all 0.2s ease;\n}\n\n.act-action-card:hover,\n.act-project-card:hover,\n.act-read-item:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--act-shadow);\n  border-left-color: var(--act-green);\n}\n\n/* \u9879\u76EE\u5361\u7247\u4E0D\u540C\u72B6\u6001\u7684\u5DE6\u8FB9\u6846\u8272 */\n.act-project-card {\n  border-left-color: var(--act-warm-yellow-border);\n  background: linear-gradient(135deg, var(--act-warm-yellow) 0%, var(--act-card) 60%);\n}\n\n.act-section[data-theme="dark"] .act-action-card,\n.act-section[data-theme="dark"] .act-project-card,\n.act-section[data-theme="dark"] .act-read-item {\n  border-color: rgba(255, 255, 255, 0.10);\n  background: rgba(255, 255, 255, 0.04);\n  box-shadow: none;\n}\n\n.act-section[data-theme="dark"] .act-action-card:hover,\n.act-section[data-theme="dark"] .act-project-card:hover,\n.act-section[data-theme="dark"] .act-read-item:hover {\n  background: rgba(255, 255, 255, 0.08);\n  box-shadow: none;\n}\n\n.act-action-top {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.act-action-title,\n.act-project-title,\n.act-read-title,\n.act-file-title,\n.act-file-label {\n  color: var(--act-text);\n  font-size: 14px;\n  font-weight: 650;\n  line-height: 1.3;\n  text-decoration: none;\n  cursor: pointer;\n}\n\n.act-action-title:hover,\n.act-project-title:hover,\n.act-read-title:hover,\n.act-file-title:hover,\n.act-file-label:hover {\n  color: var(--act-green-deep);\n}\n\n.act-section[data-theme="dark"] .act-action-title,\n.act-section[data-theme="dark"] .act-project-title,\n.act-section[data-theme="dark"] .act-read-title,\n.act-section[data-theme="dark"] .act-file-title,\n.act-section[data-theme="dark"] .act-file-label {\n  color: var(--act-text-inv);\n}\n\n/* ========= BADGES & CHIPS ========= */\n.act-badge,\n.act-chip {\n  display: inline-flex;\n  align-items: center;\n  padding: 4px 10px;\n  border: 1px solid var(--act-border-strong);\n  border-radius: 999px;\n  background: var(--act-bg);\n  color: var(--act-text-soft);\n  font-size: 12px;\n  font-weight: 600;\n  line-height: 1.3;\n  text-decoration: none;\n}\n\n.act-section[data-theme="dark"] .act-badge,\n.act-section[data-theme="dark"] .act-chip {\n  border-color: rgba(255, 255, 255, 0.16);\n  background: rgba(255, 255, 255, 0.06);\n  color: rgba(255, 255, 255, 0.75);\n}\n\n.act-chip:hover {\n  background: var(--act-green);\n  color: var(--act-text-inv);\n  border-color: var(--act-green);\n}\n\n.act-priority {\n  border-color: var(--act-orange);\n  color: var(--act-orange);\n  background: rgba(209, 154, 102, 0.1);\n}\n\n.act-deadline-urgent,\n.act-deadline-soon {\n  border-color: var(--act-orange);\n  color: var(--act-orange);\n}\n\n.act-ready,\n.act-flow-step.is-done {\n  border-color: var(--act-green);\n  color: var(--act-green);\n}\n\n.act-deadline-overdue,\n.act-deadline-today {\n  border-color: var(--act-red);\n  background: rgba(224, 108, 117, 0.08);\n  color: var(--act-red);\n}\n\n/* ========= PROGRESS WORKBENCH ========= */\n.act-action-workbench {\n  display: grid;\n  grid-template-columns: minmax(240px, 0.82fr) minmax(0, 1.55fr) minmax(240px, 0.82fr);\n  gap: 20px;\n  align-items: start;\n}\n\n.act-week-direction-grid {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 10px;\n  margin-top: 14px;\n}\n\n.act-week-direction-item {\n  min-height: 56px;\n  padding: 12px 14px;\n  border: 1px solid rgba(255, 255, 255, 0.16);\n  border-radius: 14px;\n  background: rgba(255, 255, 255, 0.08);\n  color: var(--act-text-inv);\n  font-size: 13px;\n  font-weight: 650;\n  line-height: 1.45;\n}\n\n.act-progress-shell {\n  display: grid;\n  grid-template-columns: minmax(260px, 0.9fr) minmax(0, 1.8fr);\n  gap: 20px;\n  align-items: start;\n}\n\n.act-progress-list,\n.act-progress-detail,\n.act-action-insights {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  padding: 20px;\n  border: 1px solid var(--act-border);\n  border-radius: var(--act-r);\n  background: var(--act-card);\n  box-shadow: var(--act-shadow);\n}\n\n.act-progress-list {\n  position: sticky;\n  top: 16px;\n  max-height: calc(100vh - 220px);\n  overflow: auto;\n}\n\n.act-action-insights {\n  position: sticky;\n  top: 16px;\n  max-height: calc(100vh - 220px);\n  overflow: auto;\n}\n\n.act-progress-list-title {\n  font-size: 18px;\n  font-weight: 700;\n  line-height: 1.2;\n}\n\n.act-progress-list-subtitle {\n  margin-top: 4px;\n  color: var(--act-text-faint);\n  font-size: 12px;\n  font-weight: 500;\n}\n\n.act-progress-group {\n  margin: 16px 0 8px;\n  color: var(--act-green-deep);\n  font-size: 12px;\n  font-weight: 700;\n}\n\n.act-progress-task {\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n  width: 100%;\n  margin-top: 8px;\n  min-height: 62px;\n  padding: 12px 14px;\n  border: 1px solid var(--act-border) !important;\n  border-radius: 12px !important;\n  background: var(--act-bg) !important;\n  color: var(--act-text) !important;\n  cursor: pointer;\n  text-align: left;\n  transition: all 0.15s ease;\n}\n\n.act-progress-task:hover,\n.act-progress-task.is-active {\n  border-color: var(--act-green) !important;\n  background: var(--act-green-light) !important;\n}\n\n.act-progress-task.is-active {\n  box-shadow: 0 0 0 2px rgba(64, 145, 108, 0.2);\n  border-left: 3px solid var(--act-green) !important;\n}\n\n.act-progress-task.is-done {\n  opacity: 0.62;\n}\n\n.act-progress-task-title {\n  display: block;\n  min-width: 0;\n  font-size: 13px;\n  font-weight: 650;\n  line-height: 1.35;\n  overflow-wrap: anywhere;\n}\n\n.act-progress-task-meta {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-top: 0;\n  color: var(--act-text-faint);\n  font-size: 10.5px;\n  font-weight: 600;\n  line-height: 1.2;\n}\n\n.act-progress-task-meta span {\n  display: inline-flex;\n  align-items: center;\n  min-height: 18px;\n  padding: 2px 7px;\n  border: 1px solid rgba(22, 57, 43, 0.12);\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.62);\n  color: var(--act-text-faint);\n  white-space: nowrap;\n}\n\n.act-filter-note {\n  order: 99;\n  margin-top: auto;\n  padding-top: 12px;\n  border-top: 1px solid rgba(22, 57, 43, 0.10);\n  color: var(--act-text-faint);\n  font-size: 10px;\n  font-weight: 450;\n  line-height: 1.45;\n  opacity: 0.72;\n}\n\n.act-progress-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 14px;\n}\n\n.act-progress-head-text {\n  min-width: 0;\n}\n\n.act-progress-title {\n  color: var(--act-text);\n  font-size: 20px;\n  font-weight: 700;\n  line-height: 1.25;\n}\n\n.act-progress-path {\n  margin-top: 4px;\n  color: var(--act-text-faint);\n  font-family: var(--act-mono);\n  font-size: 11px;\n  overflow-wrap: anywhere;\n}\n\n.act-progress-open,\n.act-progress-save {\n  flex: 0 0 auto;\n  min-height: 34px;\n  padding: 0 14px;\n  border: 1.5px solid var(--act-border-strong) !important;\n  border-radius: 999px !important;\n  background: var(--act-card) !important;\n  color: var(--act-text) !important;\n  font-size: 12px;\n  font-weight: 650;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n\n.act-progress-open:hover,\n.act-progress-save:hover {\n  background: var(--act-green) !important;\n  color: var(--act-text-inv) !important;\n  border-color: var(--act-green) !important;\n}\n\n.act-progress-context {\n  margin-top: 14px;\n  padding: 14px 16px;\n  border: 1px solid var(--act-border);\n  border-radius: 12px;\n  background: var(--act-bg);\n}\n\n.act-progress-context-title {\n  color: var(--act-text);\n  font-size: 13px;\n  font-weight: 700;\n}\n\n.act-progress-context-body {\n  margin-top: 7px;\n  color: var(--act-text-soft);\n  font-size: 13px;\n  line-height: 1.55;\n  white-space: pre-wrap;\n}\n\n.act-progress-editor {\n  margin-top: 16px;\n  padding: 16px;\n  border: 1px solid var(--act-border);\n  border-radius: 16px;\n  background: var(--act-bg);\n}\n\n.act-progress-type-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-bottom: 10px;\n}\n\n.act-progress-type {\n  min-height: 28px;\n  padding: 0 10px;\n  border: 1px solid var(--act-border-strong) !important;\n  border-radius: 999px !important;\n  background: var(--act-card) !important;\n  color: var(--act-text-soft) !important;\n  font-size: 11px;\n  font-weight: 650;\n  cursor: pointer;\n}\n\n.act-progress-type.is-active {\n  border-color: var(--act-green) !important;\n  background: var(--act-green) !important;\n  color: var(--act-text-inv) !important;\n}\n\n.act-progress-input {\n  width: 100%;\n  min-height: 132px;\n  resize: vertical;\n  border: 1.5px solid var(--act-border-strong);\n  border-radius: 12px;\n  background: #FFFFFF;\n  color: var(--act-text);\n  font-family: var(--act-font);\n  font-size: 14px;\n  line-height: 1.55;\n  padding: 12px;\n  transition: border-color 0.2s, box-shadow 0.2s;\n}\n\n.act-progress-input:focus {\n  border-color: var(--act-green);\n  box-shadow: 0 0 0 3px rgba(64, 145, 108, 0.15);\n  outline: none;\n}\n\n.act-progress-actions {\n  display: flex;\n  justify-content: flex-end;\n  margin-top: 10px;\n}\n\n.act-progress-timeline {\n  margin-top: 18px;\n}\n\n.act-progress-timeline-title {\n  margin-bottom: 10px;\n  font-size: 14px;\n  font-weight: 700;\n}\n\n.act-progress-entry {\n  margin-top: 10px;\n  padding: 12px 14px 12px 18px;\n  border-left: 3px solid var(--act-green);\n  border-radius: 0 12px 12px 0;\n  background: var(--act-bg);\n}\n\n.act-progress-entry-time {\n  color: var(--act-green-deep);\n  font-family: var(--act-mono);\n  font-size: 11px;\n  font-weight: 700;\n}\n\n.act-progress-entry-text {\n  margin-top: 5px;\n  color: var(--act-text-soft);\n  font-size: 13px;\n  line-height: 1.55;\n  white-space: pre-wrap;\n}\n\n.act-insight-item {\n  width: 100%;\n  margin-top: 10px;\n  padding: 12px 14px;\n  border: 1px solid var(--act-border) !important;\n  border-left: 4px solid var(--act-green) !important;\n  border-radius: 12px !important;\n  background: var(--act-bg) !important;\n  color: var(--act-text) !important;\n  text-align: left;\n  cursor: pointer;\n}\n\n.act-insight-item.is-danger {\n  border-left-color: var(--act-red) !important;\n}\n\n.act-insight-item.is-warning {\n  border-left-color: var(--act-orange) !important;\n}\n\n.act-insight-title {\n  font-size: 12px;\n  font-weight: 750;\n  line-height: 1.25;\n}\n\n.act-insight-detail {\n  margin-top: 5px;\n  color: var(--act-text-soft);\n  font-size: 12px;\n  line-height: 1.45;\n  overflow-wrap: anywhere;\n}\n\n/* ========= 12-WEEK FLOW ========= */\n.act-flow {\n  display: grid;\n  grid-template-columns: repeat(5, minmax(0, 1fr));\n  gap: 8px;\n  margin-bottom: 10px;\n}\n\n.act-flow-step {\n  min-height: 40px;\n  padding: 8px 6px;\n  border: 1px solid var(--act-border-strong);\n  border-radius: 12px;\n  background: var(--act-bg);\n  color: var(--act-text-soft);\n  font-size: 12px;\n  font-weight: 650;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n\n.act-flow-step:hover {\n  background: var(--act-green-light);\n  color: var(--act-green-deep);\n  border-color: var(--act-green-muted);\n}\n\n.act-flow-step.is-active {\n  background: var(--act-green-deep);\n  color: var(--act-text-inv);\n  border-color: var(--act-green-deep);\n}\n\n.act-flow-step.is-done {\n  background: var(--act-green);\n  color: var(--act-text-inv);\n  border-color: var(--act-green);\n}\n\n/* ========= WEEK GRID ========= */\n.act-week-grid {\n  display: grid;\n  grid-template-columns: repeat(7, minmax(0, 1fr));\n  gap: 8px;\n}\n\n.act-day {\n  min-width: 0;\n  min-height: 56px;\n  padding: 8px 4px;\n  border: 1px solid var(--act-border-strong);\n  border-radius: var(--act-r-sm);\n  background: var(--act-bg);\n  color: var(--act-text-soft);\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n\n.act-day:hover {\n  background: var(--act-green-light);\n  color: var(--act-green-deep);\n  border-color: var(--act-green-muted);\n}\n\n.act-day.is-today {\n  background: var(--act-green-deep);\n  color: var(--act-text-inv);\n  border-color: var(--act-green-deep);\n}\n\n.act-day.is-empty {\n  color: var(--act-text-faint);\n  background: transparent;\n  border-style: dashed;\n  border-color: var(--act-border-strong);\n}\n\n.act-day-name,\n.act-day-num {\n  display: block;\n  text-align: center;\n  line-height: 1.1;\n}\n\n.act-day-name {\n  color: currentColor;\n  font-size: 11px;\n  font-weight: 500;\n}\n\n.act-day-num {\n  margin-top: 6px;\n  font-size: 18px;\n  font-weight: 700;\n  letter-spacing: -0.02em;\n}\n\n.act-week-log-grid .act-day {\n  min-height: 46px;\n  padding: 7px 4px;\n}\n\n.act-week-log-grid .act-day-name {\n  font-size: 10px;\n  font-weight: 500;\n}\n\n.act-week-log-grid .act-day-num {\n  margin-top: 4px;\n  font-size: 13px;\n  font-weight: 600;\n}\n\n/* ========= META ROWS ========= */\n.act-project-meta,\n.act-chip-row,\n.act-read-meta,\n.act-resource-grid {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 7px;\n  margin-top: 10px;\n}\n\n.act-published-row {\n  display: grid;\n  grid-template-columns: 86px minmax(0, 1fr);\n  gap: 10px;\n  align-items: baseline;\n  padding: 10px 0;\n  border-top: 1px solid var(--act-border);\n}\n\n.act-published-row:first-of-type {\n  border-top: none;\n}\n\n.act-published-row:hover {\n  background: var(--act-green-light);\n  padding-left: 8px;\n  border-radius: 8px;\n}\n\n.act-date {\n  color: var(--act-text-faint);\n  font-family: var(--act-mono);\n  font-size: 11px;\n}\n\n/* ========= RESOURCE ========= */\n.act-resource-card {\n  flex: 1 1 160px;\n  min-width: 0;\n  min-height: 74px;\n  padding: 16px;\n  border: 1px solid var(--act-border);\n  border-radius: var(--act-r);\n  background: var(--act-card);\n  color: var(--act-text);\n  text-align: left;\n  cursor: pointer;\n  box-shadow: var(--act-shadow-sm);\n  transition: all 0.2s ease;\n}\n\n.act-resource-card:hover:not(:disabled) {\n  transform: translateY(-2px);\n  box-shadow: var(--act-shadow);\n  border-color: var(--act-green-muted);\n}\n\n.act-resource-card:disabled {\n  cursor: default;\n  opacity: 0.55;\n}\n\n.act-resource-title {\n  font-size: 15px;\n  font-weight: 650;\n  line-height: 1.2;\n}\n\n.act-resource-meta {\n  margin-top: 8px;\n  color: var(--act-text-faint);\n  font-size: 12px;\n}\n\n/* ========= READ TAB ========= */\n.act-read-stats {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 14px;\n  margin-bottom: 8px;\n}\n\n.act-read-source {\n  margin: -2px 0 16px;\n  color: var(--act-text-faint);\n  font-size: 9px;\n  font-weight: 400;\n  line-height: 1.25;\n  opacity: 0.6;\n  text-align: right;\n}\n\n.act-read-stat {\n  min-height: 88px;\n  padding: 18px;\n  border: 1px solid var(--act-border);\n  border-radius: var(--act-r);\n  background: var(--act-card);\n  box-shadow: var(--act-shadow-sm);\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n\n.act-read-stat:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--act-shadow);\n}\n.act-read-stat.is-clickable {\n  cursor: pointer;\n}\n\n.act-read-stat:first-child {\n  background: var(--act-warm-yellow);\n  border-color: var(--act-warm-yellow-border);\n}\n\n.act-read-stat:nth-child(2) {\n  background: var(--act-warm-blue);\n  border-color: var(--act-warm-blue-border);\n}\n\n.act-read-stat:last-child {\n  background: var(--act-bg-muted);\n  border-color: var(--act-border);\n}\n\n.act-section[data-theme="dark"] .act-read-stat {\n  color: #1a1a1a;\n}\n\n.act-section[data-theme="dark"] .act-read-stat:last-child {\n  background: var(--act-warm-yellow);\n  border-color: var(--act-warm-yellow-border);\n}\n\n.act-section[data-theme="dark"] .act-read-stat .act-read-count {\n  color: #1a1a1a;\n}\n\n.act-section[data-theme="dark"] .act-read-stat .act-read-label {\n  color: #555;\n}\n\n.act-section[data-theme="dark"] .act-pending-label {\n  color: rgba(255, 255, 255, 0.65);\n}\n\n.act-section[data-theme="dark"] .act-pending-item {\n  color: rgba(255, 255, 255, 0.8);\n}\n\n.act-section[data-theme="dark"] .act-pending-item:hover {\n  background: rgba(255, 255, 255, 0.1);\n  color: #fff;\n}\n\n.act-read-count {\n  color: var(--act-text);\n  font-size: 30px;\n  font-weight: 800;\n  line-height: 1;\n  letter-spacing: -0.02em;\n}\n\n.act-read-label {\n  margin-top: 8px;\n  color: var(--act-text-soft);\n  font-size: 12px;\n  font-weight: 600;\n}\n\n.act-subtabs {\n  display: flex;\n  gap: 8px;\n  margin-bottom: 16px;\n}\n\n.act-subtab {\n  min-width: 0;\n  padding: 8px 16px;\n  border: 1px solid var(--act-border-strong);\n  border-radius: 999px;\n  background: var(--act-card);\n  color: var(--act-text-soft);\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n\n.act-subtab:hover {\n  border-color: var(--act-green);\n  color: var(--act-green-deep);\n}\n\n.act-subtab.is-active {\n  background: var(--act-green-deep);\n  color: var(--act-text-inv);\n  border-color: var(--act-green-deep);\n}\n\n.act-subtab.is-active::before,\n.act-subtab.is-active::after {\n  content: none;\n}\n\n.act-read-meta {\n  color: var(--act-text-faint);\n  font-size: 12px;\n  line-height: 1.5;\n}\n\n.act-remark {\n  margin-top: 10px;\n  padding: 12px 16px;\n  border-radius: var(--act-r-sm);\n  background: var(--act-bg);\n  color: var(--act-text-soft);\n  font-size: 13px;\n  line-height: 1.55;\n}\n\n.act-highlights {\n  margin-top: 10px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.act-highlights-label {\n  color: var(--act-green-deep);\n  font-size: 12px;\n  font-weight: 700;\n}\n\n.act-highlight {\n  padding: 10px 14px;\n  border: 1px solid var(--act-green-muted);\n  border-radius: var(--act-r-sm);\n  background: rgba(216, 243, 220, 0.4);\n  color: var(--act-text);\n  font-size: 13px;\n  line-height: 1.55;\n}\n\n/* ========= AI SESSION TAB ========= */\n.act-ai-stats {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 14px;\n  margin-bottom: 8px;\n}\n\n.act-ai-platform-tabs {\n  margin-bottom: 0;\n}\n\n.act-ai-app-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin: 6px 0 14px;\n}\n\n.act-ai-utility {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  min-height: 32px;\n  padding: 0 12px;\n  border: 1px solid rgba(255, 255, 255, 0.18) !important;\n  border-radius: var(--act-r-sm) !important;\n  background: rgba(255, 255, 255, 0.06) !important;\n  color: #FFFFFF !important;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n\n.act-ai-utility:hover {\n  border-color: var(--act-green) !important;\n  background: var(--act-green) !important;\n  color: #FFFFFF !important;\n}\n\n.act-ai-utility-icon {\n  display: inline-flex;\n  width: 14px;\n  height: 14px;\n  align-items: center;\n  justify-content: center;\n}\n\n.act-ai-utility-icon svg {\n  width: 14px;\n  height: 14px;\n}\n\n.act-ai-session-card {\n  margin-top: 12px;\n  padding: 16px;\n  border: 1px solid rgba(255, 255, 255, 0.10);\n  border-radius: var(--act-r-sm);\n  background: rgba(255, 255, 255, 0.04);\n  color: var(--act-text-inv);\n  transition: all 0.2s ease;\n}\n\n.act-ai-session-card:hover {\n  background: rgba(255, 255, 255, 0.07);\n}\n\n.act-ai-session-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px;\n}\n\n.act-ai-session-title {\n  min-width: 0;\n  color: var(--act-text-inv);\n  font-size: 15px;\n  font-weight: 650;\n  line-height: 1.35;\n}\n\n.act-ai-platform {\n  flex: 0 0 auto;\n  padding: 4px 10px;\n  border-radius: 999px;\n  color: var(--act-card-dark);\n  font-size: 11px;\n  font-weight: 700;\n  line-height: 1.2;\n}\n\n.act-ai-platform.is-codex {\n  background: var(--act-green-muted);\n}\n\n.act-ai-platform.is-claude {\n  background: var(--act-green-light);\n}\n\n.act-ai-session-meta {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px 10px;\n  margin-top: 8px;\n  color: rgba(255, 255, 255, 0.40);\n  font-family: var(--act-mono);\n  font-size: 10px;\n  line-height: 1.4;\n}\n\n.act-ai-session-summary {\n  margin-top: 10px;\n  color: rgba(255, 255, 255, 0.78);\n  font-size: 13px;\n  line-height: 1.5;\n}\n\n.act-ai-session-prompt {\n  display: flex;\n  gap: 8px;\n  margin-top: 10px;\n  padding: 10px 12px;\n  border-radius: 10px;\n  background: rgba(255, 255, 255, 0.05);\n}\n\n.act-ai-session-prompt-label {\n  flex: 0 0 auto;\n  color: var(--act-green-muted);\n  font-size: 11px;\n  font-weight: 700;\n}\n\n.act-ai-session-prompt-text {\n  min-width: 0;\n  color: rgba(255, 255, 255, 0.6);\n  font-size: 12px;\n  line-height: 1.45;\n}\n\n.act-ai-session-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-top: 12px;\n}\n\n.act-ai-action {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  min-height: 30px;\n  padding: 0 11px;\n  border: 1px solid rgba(255, 255, 255, 0.20) !important;\n  border-radius: 999px !important;\n  background: rgba(255, 255, 255, 0.08) !important;\n  color: #FFFFFF !important;\n  font-size: 11px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n\n.act-ai-action:hover {\n  border-color: var(--act-green) !important;\n  background: var(--act-green) !important;\n  color: #FFFFFF !important;\n}\n\n.act-ai-action-icon {\n  display: inline-flex;\n  width: 13px;\n  height: 13px;\n  align-items: center;\n  justify-content: center;\n}\n\n.act-ai-action-icon svg {\n  width: 13px;\n  height: 13px;\n}\n\n.act-ai-source-list {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.act-ai-source-path {\n  padding: 10px 12px;\n  border-radius: 10px;\n  background: var(--act-bg);\n  color: var(--act-text-soft);\n  font-family: var(--act-mono);\n  font-size: 11px;\n  line-height: 1.4;\n  overflow-wrap: anywhere;\n}\n\n/* ========= MODAL \u2014 \u786C\u7F16\u7801\u989C\u8272\uFF08Modal \u5728 .act-root \u5916\u90E8\uFF0CCSS \u53D8\u91CF\u4E0D\u53EF\u7528\uFF09 ========= */\n.act-modal {\n  padding: 6px !important;\n  color: #1B4332 !important;\n  font-family: Inter, "SF Pro Text", -apple-system, system-ui, "Noto Sans SC", sans-serif !important;\n  background: #FFFFFF !important;\n}\n\n.act-note-modal,\n.modal:has(.act-modal) {\n  opacity: 1 !important;\n  border: 1px solid rgba(45, 106, 79, 0.15) !important;\n  border-radius: 20px !important;\n  background: #FFFFFF !important;\n  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.12) !important;\n}\n\n.act-note-modal .modal-content,\n.modal:has(.act-modal) .modal-content {\n  background: #FFFFFF !important;\n  color: #1B4332 !important;\n}\n\n.act-note-modal .modal-title,\n.modal:has(.act-modal) .modal-title {\n  color: #1B4332 !important;\n}\n\n.act-note-modal .modal-close-button,\n.modal:has(.act-modal) .modal-close-button {\n  color: #8FA39B !important;\n  opacity: 1 !important;\n}\n\n.act-modal h2 {\n  margin: 0 0 14px;\n  color: #1B4332 !important;\n  font-size: 18px;\n  font-weight: 700;\n  line-height: 1.25;\n}\n\n.act-note-modal input.act-input,\n.act-note-modal select.act-input,\n.act-note-modal textarea.act-input,\n.modal:has(.act-modal) input.act-input,\n.modal:has(.act-modal) select.act-input,\n.modal:has(.act-modal) textarea.act-input {\n  width: 100%;\n  margin: 10px 0;\n  padding: 12px 14px;\n  border: 1.5px solid rgba(45, 106, 79, 0.20) !important;\n  border-radius: 12px !important;\n  background: #F4F6F3 !important;\n  color: #1B4332 !important;\n  font-family: Inter, "SF Pro Text", -apple-system, system-ui, "Noto Sans SC", sans-serif;\n  font-size: 14px;\n  line-height: 1.5;\n  opacity: 1 !important;\n  caret-color: #2D6A4F !important;\n  appearance: none !important;\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n}\n\n.act-note-modal input.act-input::placeholder,\n.act-note-modal textarea.act-input::placeholder,\n.modal:has(.act-modal) input.act-input::placeholder,\n.modal:has(.act-modal) textarea.act-input::placeholder {\n  color: #8FA39B !important;\n}\n\n.act-note-modal select.act-input,\n.modal:has(.act-modal) select.act-input {\n  height: 48px;\n  min-height: 48px;\n  padding: 0 34px 0 14px !important;\n  line-height: normal !important;\n  overflow: visible;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.act-note-modal select.act-input option,\n.modal:has(.act-modal) select.act-input option {\n  background: #FFFFFF;\n  color: #1B4332;\n}\n\n.act-textarea {\n  min-height: 150px;\n  resize: vertical;\n  line-height: 1.55;\n}\n\n.act-modal-helper {\n  margin: -4px 0 12px;\n  color: #6F8179 !important;\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 1.45;\n}\n\n.act-modal-field-row {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));\n  gap: 10px;\n  margin: 4px 0 10px;\n}\n\n.act-modal-field {\n  min-width: 0;\n}\n\n.act-modal-field label {\n  display: block;\n  margin: 0 0 5px;\n  color: #8FA39B !important;\n  font-size: 11px;\n  font-weight: 600;\n  line-height: 1.2;\n}\n\n.act-note-modal .act-modal-field input.act-input,\n.act-note-modal .act-modal-field select.act-input,\n.modal:has(.act-modal) .act-modal-field input.act-input {\n  margin: 0;\n}\n\n.modal:has(.act-modal) .act-modal-field select.act-input {\n  margin: 0;\n}\n\n.act-due-quick {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-top: 8px;\n}\n\n.act-due-quick button {\n  min-height: 28px;\n  padding: 0 10px;\n  border: 1px solid rgba(45, 106, 79, 0.18) !important;\n  border-radius: 999px !important;\n  background: #FFFFFF !important;\n  color: #2D6A4F !important;\n  font-size: 12px;\n  font-weight: 600;\n  line-height: 1;\n}\n\n.act-due-quick button:hover {\n  border-color: #40916C !important;\n  background: #F4F6F3 !important;\n}\n\n.act-due-quick button.is-clear {\n  color: #8FA39B !important;\n}\n\n.act-note-modal input.act-input:focus,\n.act-note-modal select.act-input:focus,\n.act-note-modal textarea.act-input:focus,\n.modal:has(.act-modal) input.act-input:focus,\n.modal:has(.act-modal) select.act-input:focus,\n.modal:has(.act-modal) textarea.act-input:focus {\n  outline: none !important;\n  border-color: #40916C !important;\n  background: #F4F6F3 !important;\n  box-shadow: 0 0 0 3px rgba(64, 145, 108, 0.15) !important;\n}\n\n.act-modal-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n  margin-top: 12px;\n}\n\n.act-note-modal .act-modal-actions button,\n.modal:has(.act-modal) .act-modal-actions button {\n  border: 1.5px solid rgba(45, 106, 79, 0.20) !important;\n  border-radius: 999px !important;\n  background: #FFFFFF !important;\n  color: #1B4332 !important;\n  font-size: 13px;\n  font-weight: 600;\n  opacity: 1 !important;\n  transition: all 0.2s ease;\n}\n\n.act-note-modal .act-modal-actions button:hover,\n.modal:has(.act-modal) .act-modal-actions button:hover {\n  background: #F4F6F3 !important;\n  color: #1B4332 !important;\n}\n\n.act-note-modal .act-modal-actions button.mod-cta,\n.modal:has(.act-modal) .act-modal-actions button.mod-cta {\n  border-color: #40916C !important;\n  background: #40916C !important;\n  color: #FFFFFF !important;\n}\n\n.act-note-modal .act-modal-actions button.mod-cta:hover,\n.modal:has(.act-modal) .act-modal-actions button.mod-cta:hover {\n  background: #2D6A4F !important;\n}\n\n/* \u6697\u8272\u6A21\u5F0F Modal */\n.theme-dark .act-modal {\n  color: #E8F0EC !important;\n  background: #1A2420 !important;\n}\n\n.theme-dark .act-note-modal,\n.theme-dark .modal:has(.act-modal) {\n  background: #1A2420 !important;\n  border-color: rgba(82, 183, 136, 0.16) !important;\n  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.5) !important;\n}\n\n.theme-dark .act-note-modal .modal-content,\n.theme-dark .modal:has(.act-modal) .modal-content {\n  background: #1A2420 !important;\n  color: #E8F0EC !important;\n}\n\n.theme-dark .act-note-modal .modal-title,\n.theme-dark .modal:has(.act-modal) .modal-title,\n.theme-dark .act-modal h2 {\n  color: #E8F0EC !important;\n}\n\n.theme-dark .act-note-modal .modal-close-button,\n.theme-dark .modal:has(.act-modal) .modal-close-button {\n  color: #6B8576 !important;\n}\n\n.theme-dark .act-note-modal input.act-input,\n.theme-dark .act-note-modal select.act-input,\n.theme-dark .act-note-modal textarea.act-input,\n.theme-dark .modal:has(.act-modal) input.act-input,\n.theme-dark .modal:has(.act-modal) select.act-input,\n.theme-dark .modal:has(.act-modal) textarea.act-input {\n  border-color: rgba(82, 183, 136, 0.16) !important;\n  background: #0F1612 !important;\n  color: #E8F0EC !important;\n  caret-color: #52B788 !important;\n}\n\n.theme-dark .act-note-modal input.act-input:focus,\n.theme-dark .act-note-modal select.act-input:focus,\n.theme-dark .act-note-modal textarea.act-input:focus,\n.theme-dark .modal:has(.act-modal) input.act-input:focus,\n.theme-dark .modal:has(.act-modal) select.act-input:focus,\n.theme-dark .modal:has(.act-modal) textarea.act-input:focus {\n  background: #0F1612 !important;\n}\n\n.theme-dark .act-note-modal input.act-input::placeholder,\n.theme-dark .act-note-modal textarea.act-input::placeholder,\n.theme-dark .modal:has(.act-modal) input.act-input::placeholder,\n.theme-dark .modal:has(.act-modal) textarea.act-input::placeholder {\n  color: #6B8576 !important;\n}\n\n.theme-dark .act-note-modal select.act-input option,\n.theme-dark .modal:has(.act-modal) select.act-input option {\n  background: #1A2420;\n  color: #E8F0EC;\n}\n\n.theme-dark .act-modal-field label {\n  color: #9FB5AB !important;\n}\n\n.theme-dark .act-modal-helper {\n  color: #A8BDB3 !important;\n}\n\n.theme-dark .act-due-quick button {\n  border-color: rgba(82, 183, 136, 0.18) !important;\n  background: #1A2420 !important;\n  color: #CDE9DC !important;\n}\n\n.theme-dark .act-due-quick button:hover {\n  border-color: #52B788 !important;\n  background: #0F1612 !important;\n}\n\n.theme-dark .act-due-quick button.is-clear {\n  color: #8EA69A !important;\n}\n\n.theme-dark .act-note-modal .act-modal-actions button,\n.theme-dark .modal:has(.act-modal) .act-modal-actions button {\n  border-color: rgba(82, 183, 136, 0.16) !important;\n  background: #1A2420 !important;\n  color: #E8F0EC !important;\n}\n\n.theme-dark .act-note-modal .act-modal-actions button:hover,\n.theme-dark .modal:has(.act-modal) .act-modal-actions button:hover {\n  background: #0F1612 !important;\n}\n\n/* ========= OVERRIDES ========= */\n.act-root .act-action-button svg,\n.act-root .act-action-button span,\n.act-root .act-tab *,\n.act-root .act-subtab *,\n.act-root .act-flow-step *,\n.act-root .act-day *,\n.act-root .act-dida-tool *,\n.act-root .act-mini-btn *,\n.act-root .act-ai-action * {\n  color: currentColor !important;\n  stroke: currentColor !important;\n}\n\n/* ========= OBSIDIAN DARK THEME ========= */\n.theme-dark .act-root {\n  --act-bg: #0F1612;\n  --act-card: #1A2420;\n  --act-card-dark: #0A100D;\n  --act-green: #40916C;\n  --act-green-deep: #52B788;\n  --act-green-light: rgba(64, 145, 108, 0.12);\n  --act-green-muted: rgba(82, 183, 136, 0.25);\n  --act-warm-yellow: rgba(255, 200, 87, 0.06);\n  --act-warm-yellow-border: rgba(255, 200, 87, 0.12);\n  --act-warm-blue: rgba(130, 170, 255, 0.06);\n  --act-warm-blue-border: rgba(130, 170, 255, 0.12);\n  --act-warm-pink: rgba(255, 130, 130, 0.06);\n  --act-warm-pink-border: rgba(255, 130, 130, 0.12);\n  --act-text: #E8F0EC;\n  --act-text-soft: #B0C4BA;\n  --act-text-faint: #6B8576;\n  --act-border: rgba(82, 183, 136, 0.08);\n  --act-border-strong: rgba(82, 183, 136, 0.16);\n  --act-shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.2);\n  --act-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);\n  --act-shadow-lg: 0 8px 32px rgba(0, 0, 0, 0.3);\n  background: #0B0F0D;\n  color: var(--act-text);\n}\n\n.theme-dark .act-overview,\n.theme-dark .act-section:not([data-theme="dark"]),\n.theme-dark .act-action-card,\n.theme-dark .act-project-card,\n.theme-dark .act-read-item,\n.theme-dark .act-resource-card,\n.theme-dark .act-read-stat,\n.theme-dark .act-subtab,\n.theme-dark .act-action-button,\n.theme-dark .act-mini-btn,\n.theme-dark .act-ov-skill {\n  background-color: var(--act-card) !important;\n  color: var(--act-text) !important;\n}\n\n.theme-dark .act-section:not([data-theme="dark"]),\n.theme-dark .act-action-card,\n.theme-dark .act-project-card,\n.theme-dark .act-read-item,\n.theme-dark .act-resource-card,\n.theme-dark .act-read-stat,\n.theme-dark .act-flow-step,\n.theme-dark .act-day,\n.theme-dark .act-badge,\n.theme-dark .act-chip,\n.theme-dark .act-dida-panel,\n.theme-dark .act-dida-tool,\n.theme-dark .act-subtab,\n.theme-dark .act-small-action,\n.theme-dark .act-action-remark-box {\n  border-color: var(--act-border-strong);\n}\n\n.theme-dark .act-section[data-theme="dark"],\n.theme-dark .act-read-stat:last-child,\n.theme-dark .act-subtab.is-active {\n  background-color: var(--act-card-dark) !important;\n  color: var(--act-text) !important;\n}\n\n.theme-dark .act-flow-step.is-active {\n  background-color: var(--act-green-deep) !important;\n  color: #FFFFFF !important;\n}\n\n.theme-dark .act-day.is-today {\n  background-color: var(--act-green-deep) !important;\n  color: #FFFFFF !important;\n}\n\n.theme-dark .act-read-stat:first-child {\n  background-color: var(--act-warm-yellow) !important;\n  border-color: var(--act-warm-yellow-border) !important;\n}\n\n.theme-dark .act-read-stat:nth-child(2) {\n  background-color: var(--act-warm-blue) !important;\n  border-color: var(--act-warm-blue-border) !important;\n}\n\n.theme-dark .act-read-stat:first-child,\n.theme-dark .act-read-stat:nth-child(2) {\n  color: var(--act-text) !important;\n}\n\n.theme-dark .act-platform-card[data-color="green"] {\n  background: var(--act-warm-yellow) !important;\n  border-color: var(--act-warm-yellow-border) !important;\n}\n\n.theme-dark .act-platform-card[data-color="purple"] {\n  background: var(--act-warm-pink) !important;\n  border-color: var(--act-warm-pink-border) !important;\n}\n\n.theme-dark .act-dida-panel:first-child {\n  background: var(--act-warm-yellow) !important;\n  border-color: var(--act-warm-yellow-border) !important;\n}\n\n.theme-dark .act-dida-panel:nth-child(2) {\n  background: var(--act-warm-blue) !important;\n  border-color: var(--act-warm-blue-border) !important;\n}\n\n.theme-dark .act-project-card {\n  border-left-color: var(--act-warm-yellow-border) !important;\n  background: var(--act-card) !important;\n}\n\n.theme-dark .act-group-label:first-of-type {\n  background: var(--act-warm-pink) !important;\n  color: #E88888 !important;\n  border-color: var(--act-warm-pink-border) !important;\n}\n\n.theme-dark .act-group-label:nth-of-type(2) {\n  background: var(--act-warm-blue) !important;\n  color: #88AAEE !important;\n  border-color: var(--act-warm-blue-border) !important;\n}\n\n.theme-dark .act-overview {\n  border-color: var(--act-green-muted) !important;\n}\n\n.theme-dark .act-flow-step.is-done,\n.theme-dark .act-group-label {\n  background-color: var(--act-green) !important;\n  color: #FFFFFF !important;\n}\n\n.theme-dark .act-tab {\n  color: var(--act-text-faint) !important;\n}\n\n.theme-dark .act-tab:hover,\n.theme-dark .act-tab.is-active {\n  color: var(--act-green-deep) !important;\n}\n\n.theme-dark .act-section-title,\n.theme-dark .act-action-title,\n.theme-dark .act-project-title,\n.theme-dark .act-read-title,\n.theme-dark .act-file-title,\n.theme-dark .act-file-label,\n.theme-dark .act-read-count,\n.theme-dark .act-resource-title {\n  color: var(--act-text) !important;\n}\n\n.theme-dark .act-section[data-theme="dark"] .act-section-title,\n.theme-dark .act-section[data-theme="dark"] .act-action-title,\n.theme-dark .act-section[data-theme="dark"] .act-project-title,\n.theme-dark .act-section[data-theme="dark"] .act-read-title,\n.theme-dark .act-section[data-theme="dark"] .act-file-title,\n.theme-dark .act-section[data-theme="dark"] .act-file-label,\n.theme-dark .act-read-stat:last-child .act-read-count {\n  color: #FFFFFF !important;\n}\n\n.theme-dark .act-empty,\n.theme-dark .act-hint,\n.theme-dark .act-more,\n.theme-dark .act-note,\n.theme-dark .act-read-label,\n.theme-dark .act-resource-meta,\n.theme-dark .act-read-meta,\n.theme-dark .act-remark,\n.theme-dark .act-action-remark-text,\n.theme-dark .act-advice-list,\n.theme-dark .act-dida-due,\n.theme-dark .act-dida-desc,\n.theme-dark .act-publish-titleline {\n  color: var(--act-text-soft) !important;\n}\n\n.theme-dark .act-source-note,\n.theme-dark .act-filter-note,\n.theme-dark .act-date,\n.theme-dark .act-action-remark-label,\n.theme-dark .act-dida-source-inline,\n.theme-dark .act-dida-count,\n.theme-dark .act-publish-week-id,\n.theme-dark .act-publish-week-range {\n  color: var(--act-text-faint) !important;\n}\n\n.theme-dark .act-source-note,\n.theme-dark .act-filter-note {\n  border-top-color: rgba(255, 255, 255, 0.12);\n}\n\n.theme-dark .act-dida-task-action {\n  border-color: rgba(255, 255, 255, 0.12);\n  background: rgba(255, 255, 255, 0.06);\n  color: var(--act-text-soft);\n}\n\n.theme-dark .act-dida-task-action:hover {\n  border-color: var(--act-green-muted);\n  background: rgba(82, 183, 136, 0.16);\n  color: var(--act-green-deep);\n}\n\n.theme-dark .act-dida-overdue {\n  background: rgba(255, 119, 89, 0.18);\n  color: #FFB09A;\n}\n\n.theme-dark .act-dida-due.is-overdue {\n  color: #FFB09A !important;\n}\n\n.theme-dark .act-progress-task-meta span {\n  border-color: rgba(255, 255, 255, 0.12);\n  background: rgba(255, 255, 255, 0.08);\n  color: var(--act-text-faint);\n}\n\n.theme-dark .act-advice-title,\n.theme-dark .act-dida-panel-title,\n.theme-dark .act-dida-title,\n.theme-dark .act-publish-count,\n.theme-dark .act-publish-week.has-published .act-publish-week-id {\n  color: var(--act-text) !important;\n}\n\n.theme-dark .act-note,\n.theme-dark .act-remark,\n.theme-dark .act-highlight,\n.theme-dark .act-action-remark-box,\n.theme-dark .act-dida-panel,\n.theme-dark .act-dida-filter,\n.theme-dark .act-flow-step,\n.theme-dark .act-day,\n.theme-dark .act-badge,\n.theme-dark .act-chip {\n  background-color: var(--act-bg) !important;\n}\n\n.theme-dark .act-dida-task {\n  border-color: var(--act-border);\n}\n\n.theme-dark .act-dida-check > div,\n.theme-dark .act-focus-action-check > div {\n  border-color: var(--act-text-faint);\n}\n\n.theme-dark .act-dida-check:hover > div,\n.theme-dark .act-focus-action-check:hover > div {\n  border-color: var(--act-green);\n  background-color: var(--act-green);\n}\n\n.theme-dark .act-dida-priority {\n  background-color: var(--act-green) !important;\n  color: #FFFFFF !important;\n}\n\n.theme-dark .act-priority {\n  background-color: rgba(209, 154, 102, 0.15) !important;\n  color: #D19A66 !important;\n  border-color: rgba(209, 154, 102, 0.3) !important;\n}\n\n.theme-dark .act-deadline-overdue,\n.theme-dark .act-deadline-today {\n  background-color: rgba(224, 108, 117, 0.12) !important;\n  color: #E06C75 !important;\n  border-color: rgba(224, 108, 117, 0.3) !important;\n}\n\n.theme-dark .act-deadline-urgent,\n.theme-dark .act-deadline-soon {\n  color: #D19A66 !important;\n  border-color: rgba(209, 154, 102, 0.3) !important;\n}\n\n.theme-dark .act-ready {\n  color: var(--act-green-deep) !important;\n  border-color: rgba(82, 183, 136, 0.3) !important;\n}\n\n.theme-dark .act-task-row:hover,\n.theme-dark .act-subtask:hover {\n  background: var(--act-green-light) !important;\n}\n\n.theme-dark .act-published-row:hover {\n  background: var(--act-green-light) !important;\n}\n\n.theme-dark .act-progress-task:hover,\n.theme-dark .act-progress-task.is-active {\n  background: var(--act-green-light) !important;\n  border-color: var(--act-green) !important;\n}\n\n.theme-dark .act-highlight {\n  border-color: rgba(82, 183, 136, 0.2) !important;\n  background: rgba(64, 145, 108, 0.08) !important;\n}\n\n/* ========= RESPONSIVE ========= */\n@media (max-width: 900px) {\n  .act-root {\n    padding: 16px;\n  }\n\n  .act-ov-toolbar {\n    flex-wrap: wrap;\n  }\n\n  .act-tabs {\n    overflow-x: auto;\n  }\n\n  .act-panel-grid {\n    grid-template-columns: 1fr;\n  }\n\n  .act-progress-shell {\n    grid-template-columns: 1fr;\n  }\n\n  .act-action-workbench,\n  .act-week-direction-grid {\n    grid-template-columns: 1fr;\n  }\n\n  .act-progress-list,\n  .act-action-insights {\n    position: static;\n    max-height: none;\n  }\n\n  .act-dida-layout {\n    grid-template-columns: 1fr;\n  }\n\n  .act-dida-header-actions {\n    position: static;\n    flex-wrap: wrap;\n    margin: -4px 0 12px;\n  }\n\n  .act-dida-count {\n    text-align: left;\n  }\n\n  .act-small-action {\n    position: static;\n    margin: -2px 0 10px;\n  }\n\n  .act-source-note {\n    position: static;\n    max-width: none;\n    margin: 14px 0 0;\n    text-align: left;\n    white-space: normal;\n  }\n\n  .act-flow {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n\n  .act-subtabs {\n    flex-wrap: wrap;\n  }\n\n  .act-ai-stats {\n    grid-template-columns: 1fr;\n  }\n\n  .act-analytics-platforms {\n    grid-template-columns: repeat(2, 1fr) !important;\n  }\n\n  .act-publish-week {\n    grid-template-columns: 86px minmax(0, 1fr);\n  }\n}\n\n/* ========= ANALYTICS TAB ========= */\n\n.act-analytics-platforms {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 10px;\n  margin: 12px 0;\n}\n\n.act-platform-card {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  padding: 18px 12px;\n  border: 1px solid var(--act-border);\n  border-radius: var(--act-r-sm);\n  background: var(--act-card);\n  box-shadow: var(--act-shadow-sm);\n  transition: all 0.2s ease;\n}\n\n.act-platform-card:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--act-shadow);\n}\n.act-platform-card.is-clickable {\n  cursor: pointer;\n}\n\n.act-platform-card[data-color="green"] {\n  background: var(--act-warm-yellow);\n  border-color: var(--act-warm-yellow-border);\n}\n\n.act-platform-card[data-color="purple"] {\n  background: var(--act-warm-pink);\n  border-color: var(--act-warm-pink-border);\n}\n\n.act-platform-value {\n  font-size: 28px;\n  font-weight: 800;\n  line-height: 1;\n  letter-spacing: -0.03em;\n  color: var(--act-text);\n}\n\n.act-platform-name {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--act-text-soft);\n}\n\n/* --- Month Summary --- */\n.act-month-summary {\n  display: flex;\n  align-items: baseline;\n  gap: 12px;\n  margin: 8px 0 12px;\n}\n\n.act-month-count {\n  display: flex;\n  align-items: baseline;\n  gap: 2px;\n}\n\n.act-month-number {\n  font-size: 36px;\n  font-weight: 800;\n  line-height: 1;\n  letter-spacing: -0.03em;\n  color: var(--act-text);\n}\n\n.act-month-unit {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--act-text-soft);\n}\n\n.act-month-pending {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--act-orange);\n  padding: 3px 10px;\n  border-radius: 999px;\n  background: rgba(209, 154, 102, 0.1);\n}\n\n/* --- Video Card --- */\n.act-video-card {\n  padding: 12px 14px;\n  margin: 6px 0;\n  border: 1px solid var(--act-border);\n  border-radius: var(--act-r-sm);\n  background: var(--act-card);\n  box-shadow: var(--act-shadow-sm);\n  transition: all 0.2s ease;\n}\n\n.act-video-card:hover {\n  transform: translateY(-1px);\n  box-shadow: var(--act-shadow);\n}\n\n.act-video-top {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.act-video-title {\n  font-size: 13px;\n  font-weight: 650;\n  color: var(--act-text) !important;\n  cursor: pointer;\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.act-video-title:hover {\n  color: var(--act-green-deep) !important;\n}\n\n.act-video-meta {\n  display: flex;\n  gap: 6px;\n  margin-top: 6px;\n  flex-wrap: wrap;\n}\n\n.act-metric-bars {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px 14px;\n  margin-top: 8px;\n  padding-top: 8px;\n  border-top: 1px solid var(--act-border);\n}\n\n.act-metric-row {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n\n.act-metric-platform {\n  font-size: 10px;\n  font-weight: 700;\n  color: var(--act-text-faint);\n  min-width: 32px;\n}\n\n.act-metric-label {\n  font-size: 10px;\n  font-weight: 600;\n  color: var(--act-text-faint);\n}\n\n.act-metric-value {\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--act-text);\n  font-family: var(--act-mono);\n}\n\n/* --- Pattern Stats --- */\n.act-pattern-stats {\n  display: flex;\n  gap: 12px;\n  margin: 10px 0;\n}\n\n.act-pattern-stat {\n  flex: 1;\n  text-align: center;\n  padding: 12px 8px;\n  border: 1px solid var(--act-border);\n  border-radius: var(--act-r-sm);\n  background: var(--act-bg);\n}\n\n.act-pattern-value {\n  font-size: 22px;\n  font-weight: 800;\n  line-height: 1;\n  color: var(--act-green-deep);\n}\n\n.act-pattern-label {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--act-text-faint);\n  margin-top: 4px;\n}\n\n/* --- Creation Advice --- */\n.act-advice-group {\n  margin-top: 12px;\n}\n\n.act-advice-title {\n  color: var(--act-text);\n  font-size: 13px;\n  font-weight: 650;\n}\n\n.act-advice-list {\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n  margin: 8px 0 0;\n  padding-left: 18px;\n  color: var(--act-text-soft);\n  font-size: 13px;\n  line-height: 1.5;\n}\n\n.act-advice-list li::marker {\n  color: var(--act-green);\n}\n\n/* --- Publishing Timeline --- */\n.act-publish-timeline {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  margin-top: 10px;\n}\n\n.act-publish-week {\n  display: grid;\n  grid-template-columns: 104px minmax(0, 1fr);\n  gap: 12px;\n  align-items: center;\n  padding: 11px 0;\n  border-top: 1px solid var(--act-border);\n}\n\n.act-publish-week:first-child {\n  border-top: 0;\n}\n\n.act-publish-week.has-published .act-publish-week-id {\n  color: var(--act-text);\n}\n\n.act-publish-week-id {\n  color: var(--act-text-faint);\n  font-family: var(--act-mono);\n  font-size: 12px;\n  font-weight: 650;\n  line-height: 1.2;\n}\n\n.act-publish-week-range {\n  margin-top: 2px;\n  color: var(--act-text-faint);\n  font-family: var(--act-mono);\n  font-size: 10px;\n  line-height: 1.2;\n}\n\n.act-publish-detail {\n  min-width: 0;\n}\n\n.act-publish-count {\n  color: var(--act-text);\n  font-size: 13px;\n  font-weight: 650;\n  line-height: 1.25;\n}\n\n.act-publish-titleline {\n  margin-top: 3px;\n  color: var(--act-text-faint);\n  font-size: 12px;\n  line-height: 1.35;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n/* ========= ACT Health Metrics ========= */\n\n.act-act-health {\n  margin-bottom: 16px;\n}\n\n.act-metrics-row {\n  display: grid;\n  grid-template-columns: repeat(5, 1fr);\n  gap: 14px;\n}\n\n@media (max-width: 900px) {\n  .act-metrics-row {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .act-metrics-row > .act-metric:first-child {\n    grid-column: 1 / -1;\n  }\n}\n\n.act-metric {\n  min-height: 110px;\n  padding: 18px 20px;\n  border-radius: var(--act-r);\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  transition: transform 0.15s, box-shadow 0.15s;\n}\n\n.act-metric:hover {\n  transform: translateY(-2px);\n  box-shadow: var(--act-shadow);\n}\n\n.act-metric.is-clickable {\n  cursor: pointer;\n}\n\n.act-metric[data-color="green"] {\n  background: var(--act-green-light, var(--act-green));\n  color: var(--act-green-deep, var(--act-text));\n}\n\n.act-metric[data-color="purple"] {\n  background: var(--act-purple, #C4B8F0);\n  color: var(--act-purple-deep, var(--act-text));\n}\n\n.act-metric[data-color="dark"] {\n  background: var(--act-card-dark);\n  color: var(--act-text-inv);\n}\n\n.act-metric-label {\n  font-size: 12px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  opacity: 0.8;\n}\n\n.act-metric-number {\n  font-size: 28px;\n  font-weight: 800;\n  letter-spacing: -0.02em;\n  line-height: 1.1;\n}\n\n/* ========= Cycle Progress Bar ========= */\n\n.act-cycle-progress {\n  margin: 16px 0 12px;\n}\n\n.act-cycle-bar {\n  height: 8px;\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.2);\n  overflow: hidden;\n}\n\n[data-theme="dark"] .act-cycle-bar {\n  background: rgba(255, 255, 255, 0.15);\n}\n\n.act-cycle-fill {\n  height: 100%;\n  border-radius: 999px;\n  background: var(--act-green, #40916C);\n  transition: width 0.3s ease;\n}\n\n[data-theme="dark"] .act-cycle-fill {\n  background: var(--act-green-light, #D8F3DC);\n}\n\n.act-cycle-label {\n  margin-top: 6px;\n  font-size: 12px;\n  font-weight: 600;\n  opacity: 0.7;\n}\n\n/* ========= INFO TOOLTIP ========= */\n\n.act-info-trigger {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  margin-left: 6px;\n  vertical-align: middle;\n  cursor: help;\n}\n\n.act-info-icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 18px;\n  height: 18px;\n  border-radius: 50%;\n  background: rgba(22, 57, 43, 0.08);\n  color: var(--act-text-faint, #6b7280);\n  opacity: 0.5;\n  transition: opacity 0.15s, background 0.15s;\n}\n\n.act-info-icon svg {\n  width: 12px;\n  height: 12px;\n}\n\n.act-info-trigger:hover .act-info-icon {\n  opacity: 1;\n  background: rgba(22, 57, 43, 0.14);\n  color: var(--act-green, #16392B);\n}\n\n.act-info-popup {\n  display: none;\n  position: absolute;\n  top: calc(100% + 6px);\n  left: 50%;\n  transform: translateX(-50%);\n  z-index: 1000;\n  min-width: 260px;\n  max-width: 380px;\n  padding: 12px 14px;\n  background: var(--act-card, #FFFFFF);\n  border: 1px solid rgba(22, 57, 43, 0.12);\n  border-radius: 10px;\n  box-shadow: 0 8px 24px rgba(22, 57, 43, 0.12), 0 2px 6px rgba(22, 57, 43, 0.06);\n  font-size: 12px;\n  line-height: 1.5;\n  color: var(--act-text, #16392B);\n  text-align: left;\n  font-weight: 400;\n  white-space: normal;\n}\n\n.act-info-trigger:hover .act-info-popup {\n  display: block;\n}\n\n.act-info-heading {\n  margin-top: 8px;\n  margin-bottom: 2px;\n  font-size: 10px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  color: var(--act-green, #16392B);\n  opacity: 0.6;\n}\n\n.act-info-heading:first-child {\n  margin-top: 0;\n}\n\n.act-info-text {\n  margin: 0 0 4px;\n  font-size: 12px;\n  line-height: 1.55;\n  color: var(--act-text, #16392B);\n  opacity: 0.85;\n  white-space: pre-line;\n}\n\n.act-info-props {\n  width: 100%;\n  border-collapse: collapse;\n  margin-top: 4px;\n}\n\n.act-info-props td {\n  padding: 2px 0;\n  font-size: 11px;\n  line-height: 1.4;\n  vertical-align: top;\n  border: none;\n}\n\n.act-info-prop-name {\n  font-weight: 600;\n  white-space: nowrap;\n  padding-right: 10px !important;\n  color: var(--act-green, #16392B);\n  opacity: 0.85;\n}\n\n.act-info-prop-desc {\n  color: var(--act-text, #16392B);\n  opacity: 0.7;\n}\n\n/* Health metrics info trigger (non-section) */\n.act-act-health > .act-info-trigger {\n  position: absolute;\n  top: 4px;\n  right: 4px;\n}\n\n.act-act-health {\n  position: relative;\n}\n\n/* ========= DATA TABLE ========= */\n\n.act-data-table-wrap {\n  overflow-x: auto;\n  margin-top: 8px;\n}\n\n.act-data-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 12px;\n  line-height: 1.5;\n}\n\n.act-data-table thead th {\n  padding: 6px 8px;\n  text-align: left;\n  font-size: 10px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: var(--act-text-faint, #6b7280);\n  border-bottom: 2px solid rgba(22, 57, 43, 0.10);\n  white-space: nowrap;\n}\n\n.act-data-table tbody tr {\n  border-bottom: 1px solid rgba(22, 57, 43, 0.06);\n  transition: background 0.1s;\n}\n\n.act-data-table tbody tr.is-clickable {\n  cursor: pointer;\n}\n\n.act-data-table tbody tr.is-clickable:hover {\n  background: rgba(22, 57, 43, 0.04);\n}\n\n.act-data-table tbody td {\n  padding: 7px 8px;\n  font-size: 12px;\n  color: var(--act-text, #16392B);\n  vertical-align: top;\n  border: none;\n}\n\n.act-data-table tbody td:first-child {\n  font-weight: 550;\n}\n\n.act-section[data-theme="dark"] .act-data-table thead th {\n  color: rgba(255, 255, 255, 0.5);\n  border-bottom-color: rgba(255, 255, 255, 0.12);\n}\n\n.act-section[data-theme="dark"] .act-data-table tbody tr {\n  border-bottom-color: rgba(255, 255, 255, 0.06);\n}\n\n.act-section[data-theme="dark"] .act-data-table tbody tr.is-clickable:hover {\n  background: rgba(255, 255, 255, 0.06);\n}\n\n.act-section[data-theme="dark"] .act-data-table tbody td {\n  color: rgba(255, 255, 255, 0.88);\n}\n\n.act-section[data-theme="dark"] .act-info-popup {\n  background: var(--act-green-dark, #0B1D14);\n  border-color: rgba(255, 255, 255, 0.12);\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);\n}\n\n.act-section[data-theme="dark"] .act-info-heading {\n  color: var(--act-green-light, #D8F3DC);\n}\n\n.act-section[data-theme="dark"] .act-info-text,\n.act-section[data-theme="dark"] .act-info-prop-desc {\n  color: rgba(255, 255, 255, 0.8);\n}\n\n.act-section[data-theme="dark"] .act-info-prop-name {\n  color: var(--act-green-light, #D8F3DC);\n}\n\n.act-section[data-theme="dark"] .act-info-icon {\n  background: rgba(255, 255, 255, 0.08);\n  color: rgba(255, 255, 255, 0.5);\n}\n\n.act-section[data-theme="dark"] .act-info-trigger:hover .act-info-icon {\n  background: rgba(255, 255, 255, 0.14);\n  color: rgba(255, 255, 255, 0.9);\n}\n\n/* ===== Focus Tab: Focus Actions ===== */\n\n.act-focus-action-group {\n  margin-bottom: 12px;\n  padding-bottom: 12px;\n  border-bottom: 1px solid var(--background-modifier-border);\n}\n\n.act-focus-action-group:last-child {\n  border-bottom: none;\n  margin-bottom: 0;\n  padding-bottom: 0;\n}\n\n.act-focus-action-head {\n  display: flex;\n  align-items: baseline;\n  gap: 8px;\n  margin-bottom: 6px;\n}\n\n.act-focus-action-title {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-normal);\n  text-decoration: none;\n  cursor: pointer;\n}\n\n.act-focus-action-title:hover {\n  color: var(--interactive-accent);\n}\n\n.act-focus-action-all-done {\n  font-size: 10px;\n  font-weight: 600;\n  color: var(--act-green);\n  padding: 1px 6px;\n  border-radius: 3px;\n  background: color-mix(in srgb, var(--act-green) 12%, transparent);\n}\n\n.act-focus-action-group.is-all-done {\n  opacity: 0.7;\n}\n\n.act-focus-action-done-date {\n  font-size: 10px;\n  color: var(--text-faint);\n  white-space: nowrap;\n}\n\n.act-focus-action-item.is-done .act-focus-action-check {\n  cursor: default;\n}\n\n.act-focus-action-deadline {\n  font-size: 11px;\n  color: var(--text-faint);\n}\n\n.act-focus-action-empty {\n  font-size: 11px;\n  color: var(--text-faint);\n  font-style: italic;\n  padding-left: 4px;\n}\n\n.act-focus-action-item {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 3px 0 3px 4px;\n  font-size: 12px;\n}\n\n.act-focus-action-item.is-done {\n  opacity: 0.5;\n  text-decoration: line-through;\n}\n\n.act-focus-action-check {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 16px;\n  height: 16px;\n  flex: 0 0 16px;\n  cursor: pointer;\n}\n\n.act-focus-action-check > div {\n  width: 12px;\n  height: 12px;\n  border: 1.5px solid var(--act-text-faint);\n  border-radius: 50%;\n  transition: all 0.15s ease;\n}\n\n.act-focus-action-check:hover > div {\n  border-color: var(--act-green);\n  background: var(--act-green);\n}\n\n.act-focus-action-item.is-done .act-focus-action-check > div {\n  border-color: var(--act-green);\n  background: var(--act-green);\n}\n\n.act-focus-action-text {\n  flex: 1;\n  color: var(--text-normal);\n  line-height: 1.5;\n}\n\n.act-focus-action-priority {\n  flex-shrink: 0;\n  font-size: 10px;\n  font-weight: 700;\n  padding: 1px 5px;\n  border-radius: 3px;\n  background: var(--background-modifier-border);\n  color: var(--text-muted);\n}\n\n.act-focus-action-priority.is-p1 {\n  background: rgba(239, 68, 68, 0.15);\n  color: #ef4444;\n}\n\n.act-focus-action-priority.is-p2 {\n  background: rgba(245, 158, 11, 0.15);\n  color: #f59e0b;\n}\n\n/* ===== Focus Tab: Today Completed ===== */\n\n.act-completed-row {\n  display: flex;\n  align-items: baseline;\n  gap: 6px;\n  padding: 3px 0;\n  font-size: 12px;\n}\n\n.act-completed-check {\n  color: var(--interactive-accent);\n  font-weight: 600;\n  flex-shrink: 0;\n}\n\n.act-completed-text {\n  color: var(--text-muted);\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.act-completed-source {\n  font-size: 10px;\n  font-weight: 600;\n  flex-shrink: 0;\n  padding: 1px 6px;\n  border-radius: 3px;\n  color: var(--text-faint);\n  background: var(--background-modifier-border);\n}\n.act-completed-source.is-dida {\n  color: #fff;\n  background: #4a90d9;\n}\n.act-completed-source.is-plan {\n  color: #fff;\n  background: var(--act-green-deep, #2d5a3d);\n}\n.act-completed-source.is-focus {\n  color: #fff;\n  background: #c0392b;\n}\n.act-completed-source.is-active {\n  color: #fff;\n  background: #e67e22;\n}\n.act-completed-source.is-maybe {\n  color: var(--text-muted);\n  background: var(--background-modifier-border);\n}\n\n/* ===== Focus Tab: Recent Thoughts ===== */\n\n.act-thought-row {\n  padding: 8px 10px;\n  border-radius: 6px;\n  margin-bottom: 4px;\n  transition: background 0.15s;\n}\n\n.act-thought-row.is-clickable {\n  cursor: pointer;\n}\n\n.act-thought-row:hover {\n  background: var(--background-modifier-hover);\n}\n\n.act-thought-date {\n  font-size: 10px;\n  color: var(--text-faint);\n  margin-bottom: 2px;\n}\n\n.act-thought-preview {\n  font-size: 12px;\n  color: var(--text-normal);\n  line-height: 1.5;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n/* ===== Dark theme overrides for focus sections ===== */\n\n.theme-dark .act-focus-action-priority {\n  background: rgba(255, 255, 255, 0.08);\n}\n\n.theme-dark .act-focus-action-priority.is-p1 {\n  background: rgba(239, 68, 68, 0.2);\n  color: #f87171;\n}\n\n.theme-dark .act-focus-action-priority.is-p2 {\n  background: rgba(245, 158, 11, 0.2);\n  color: #fbbf24;\n}\n\n/* ===== Action Tab: Alerts ===== */\n\n.act-action-alerts {\n  margin-top: 12px;\n  padding: 10px;\n  border-radius: var(--act-r-sm);\n  background: var(--act-warm-yellow);\n  border: 1px solid var(--act-warm-yellow-border);\n}\n\n.act-action-alerts-title {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--act-orange);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  margin-bottom: 6px;\n}\n\n.act-alert-item {\n  display: flex;\n  align-items: baseline;\n  gap: 6px;\n  width: 100%;\n  padding: 4px 6px;\n  border: none;\n  background: transparent;\n  cursor: pointer;\n  text-align: left;\n  border-radius: 4px;\n  font-size: 11px;\n}\n\n.act-alert-item:hover {\n  background: rgba(0, 0, 0, 0.04);\n}\n\n.act-alert-label {\n  flex-shrink: 0;\n  font-weight: 600;\n  color: var(--act-orange);\n}\n\n.act-alert-item.is-danger .act-alert-label {\n  color: var(--act-red);\n}\n\n.act-alert-detail {\n  flex: 1;\n  color: var(--act-text-soft);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n/* ===== Action Tab: Editor Collapse ===== */\n\n.act-progress-editor-toggle {\n  display: block;\n  width: 100%;\n  padding: 6px 8px;\n  border: 1px dashed var(--act-border);\n  border-radius: var(--act-r-sm);\n  background: transparent;\n  cursor: pointer;\n  font-size: 12px;\n  color: var(--act-text-faint);\n  text-align: left;\n}\n\n.act-progress-editor-toggle:hover {\n  color: var(--act-text);\n  border-color: var(--act-border-strong);\n}\n\n.act-progress-editor.is-collapsed .act-progress-editor-body {\n  display: none;\n}\n\n.act-progress-editor-body {\n  margin-top: 8px;\n}\n\n.theme-dark .act-action-alerts {\n  background: rgba(209, 154, 102, 0.08);\n  border-color: rgba(209, 154, 102, 0.2);\n}\n\n/* ===== Action Tab: Grid Override ===== */\n\n.act-action-grid {\n  grid-template-columns: 220px minmax(0, 1fr);\n}\n\n/* ===== Action Tab: Task List ===== */\n\n.act-action-folder {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 10px 8px 4px;\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--act-text);\n  border-bottom: 2px solid var(--act-orange);\n  margin-bottom: 2px;\n}\n\n.act-action-folder:not(:first-child) {\n  margin-top: 12px;\n}\n\n.act-action-group-count {\n  font-size: 9px;\n  padding: 0 4px;\n  border-radius: 6px;\n  background: var(--act-bg-muted);\n  color: var(--act-text-faint);\n}\n\n.act-action-status-label {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  padding: 6px 8px 2px;\n  font-size: 10px;\n  font-weight: 600;\n  color: var(--act-text-faint);\n  letter-spacing: 0.3px;\n}\n\n.act-action-status-label.is-active { color: var(--act-green, #16a34a); }\n.act-action-status-label.is-waiting { color: var(--act-orange); }\n.act-action-status-label.is-paused { color: var(--act-text-faint); }\n\n.act-action-task-btn {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  width: 100%;\n  padding: 5px 8px;\n  border: none;\n  background: transparent;\n  cursor: pointer;\n  text-align: left;\n  border-radius: var(--act-r-sm);\n  font-size: 12px;\n  color: var(--act-text);\n  line-height: 1.3;\n}\n\n.act-action-task-btn:hover {\n  background: var(--act-bg-muted);\n}\n\n.act-action-task-btn.is-active {\n  background: var(--act-warm-yellow);\n  font-weight: 600;\n}\n\n.act-action-dot {\n  flex-shrink: 0;\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--act-text-faint);\n}\n\n.act-action-dot.is-active { background: var(--act-green, #16a34a); }\n.act-action-dot.is-waiting { background: var(--act-orange); }\n.act-action-dot.is-paused { background: var(--act-text-faint); }\n.act-action-dot.is-none { background: var(--act-border-strong); }\n\n.act-action-task-name {\n  flex: 1;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.act-action-task-badge {\n  flex-shrink: 0;\n  font-size: 9px;\n  padding: 0 4px;\n  border-radius: 4px;\n  background: var(--act-bg-muted);\n  color: var(--act-text-faint);\n}\n\n.act-action-done-hint {\n  padding: 8px;\n  font-size: 10px;\n  color: var(--act-text-faint);\n  text-align: center;\n}\n\n/* ===== Action Tab: Status Switcher ===== */\n\n.act-section-tabs {\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  margin-bottom: 10px;\n  padding: 3px 4px;\n  border-radius: 999px;\n  background: var(--act-green-light);\n}\n\n.act-section-tab-add {\n  margin-left: auto;\n  font-size: 14px !important;\n  font-weight: 700 !important;\n  padding: 3px 10px !important;\n  color: var(--act-green) !important;\n}\n\n.act-section-tab-add:hover {\n  background: var(--act-card-dark) !important;\n  color: var(--act-text-inv) !important;\n}\n\n.act-section-tabs > .act-info-trigger {\n  margin-left: 0;\n  margin-right: 8px;\n}\n\n.act-section-tabs > .act-info-trigger .act-info-popup {\n  left: auto;\n  right: 0;\n  transform: none;\n}\n\n.act-section-tab {\n  padding: 5px 14px;\n  border: 0;\n  border-radius: 999px;\n  background: transparent !important;\n  color: var(--act-text-faint);\n  font-size: 11px;\n  font-weight: 600;\n  cursor: pointer;\n  box-shadow: none !important;\n  transition: all 0.2s ease;\n  letter-spacing: 0.03em;\n}\n\n.act-section-tab:hover {\n  color: var(--act-green-deep);\n}\n\n.act-section-tab.is-active {\n  background: var(--act-card-dark) !important;\n  color: var(--act-text-inv) !important;\n  font-weight: 700;\n}\n\n.act-status-switcher {\n  display: flex;\n  gap: 6px;\n  margin-top: 8px;\n  flex-wrap: wrap;\n}\n\n.act-status-chip {\n  padding: 3px 10px;\n  border: 1px solid var(--act-border);\n  border-radius: 12px;\n  background: transparent;\n  cursor: pointer;\n  font-size: 11px;\n  color: var(--act-text-faint);\n  transition: all 0.15s;\n}\n\n.act-status-chip:hover {\n  border-color: var(--act-border-strong);\n  color: var(--act-text);\n}\n\n.act-status-chip.is-current {\n  font-weight: 600;\n}\n\n.act-status-chip.is-active.is-current {\n  background: rgba(22, 163, 74, 0.1);\n  border-color: var(--act-green, #16a34a);\n  color: var(--act-green, #16a34a);\n}\n\n.act-status-chip.is-waiting.is-current {\n  background: rgba(245, 158, 11, 0.1);\n  border-color: var(--act-orange);\n  color: var(--act-orange);\n}\n\n.act-status-chip.is-paused.is-current {\n  background: var(--act-bg-muted);\n  border-color: var(--act-text-faint);\n  color: var(--act-text-faint);\n}\n\n.act-status-chip.is-done.is-current {\n  background: rgba(22, 163, 74, 0.1);\n  border-color: var(--act-green, #16a34a);\n  color: var(--act-green, #16a34a);\n}\n\n/* ===== Action Tab: Workbench ===== */\n\n.act-deadline-hint.is-overdue {\n  color: var(--act-red) !important;\n  font-weight: 600;\n  background: rgba(220, 38, 38, 0.08) !important;\n}\n\n.act-deadline-hint.is-urgent {\n  color: var(--act-orange) !important;\n  font-weight: 600;\n  background: rgba(245, 158, 11, 0.08) !important;\n}\n\n.act-head-remark {\n  font-weight: 400;\n  color: var(--act-text-faint) !important;\n  background: transparent !important;\n  font-style: italic;\n  max-width: 300px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.act-progress-head-meta {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 11px;\n  color: var(--act-text-faint);\n  margin-top: 2px;\n}\n\n.act-progress-head-meta span {\n  padding: 1px 6px;\n  background: var(--act-bg-muted);\n  border-radius: 4px;\n}\n\n.act-workbench-next {\n  margin-top: 12px;\n  padding: 12px;\n  background: var(--act-warm-yellow);\n  border: 1px solid var(--act-warm-yellow-border);\n  border-radius: var(--act-r-sm);\n}\n\n.act-workbench-next.is-empty {\n  background: var(--act-bg-muted);\n  border-color: var(--act-border);\n}\n\n.act-workbench-next-title {\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--act-orange);\n  margin-bottom: 8px;\n}\n\n.act-workbench-next.is-empty .act-workbench-next-title {\n  color: var(--act-text-faint);\n}\n\n.act-workbench-todo {\n  display: flex;\n  align-items: baseline;\n  gap: 6px;\n  padding: 3px 0;\n  font-size: 13px;\n  color: var(--act-text);\n}\n\n.act-workbench-todo.is-done {\n  text-decoration: line-through;\n  opacity: 0.5;\n}\n\n.act-workbench-todo .act-focus-action-check {\n  margin-top: 2px;\n}\n\n.act-workbench-todo.is-done .act-focus-action-check > div {\n  border-color: var(--act-green);\n  background: var(--act-green);\n}\n\n.act-workbench-todo-plain {\n  padding: 3px 0;\n  font-size: 13px;\n  color: var(--act-text-soft);\n}\n\n/* Workbench Editor (always visible) */\n\n.act-workbench-editor {\n  margin-top: 12px;\n  padding: 10px;\n  background: var(--act-bg-muted);\n  border: 1px solid var(--act-border);\n  border-radius: var(--act-r-sm);\n}\n\n.act-workbench-editor .act-progress-type-row {\n  margin-bottom: 8px;\n}\n\n.act-workbench-input-row {\n  display: flex;\n  gap: 8px;\n  align-items: flex-start;\n}\n\n.act-workbench-input-row .act-progress-input {\n  flex: 1;\n  min-height: 160px;\n  transition: min-height 0.2s ease;\n}\n\n.act-workbench-input-row .act-progress-input.is-expanded {\n  min-height: 420px;\n}\n\n.act-progress-btn-group {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  align-self: stretch;\n  justify-content: flex-end;\n}\n\n.act-progress-expand {\n  flex: 1;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 42px;\n  border: 1.5px solid var(--act-border-strong);\n  border-radius: 12px;\n  background: var(--act-card);\n  color: var(--act-text-faint);\n  cursor: pointer;\n  transition: all 0.15s;\n}\n\n.act-progress-expand:hover {\n  border-color: var(--act-green);\n  color: var(--act-green);\n  background: var(--act-green-light);\n}\n\n.act-progress-expand svg {\n  width: 16px;\n  height: 16px;\n}\n\n.act-workbench-input-row .act-progress-save {\n  flex-shrink: 0;\n  align-self: flex-end;\n}\n\n/* Workbench Recent Progress */\n\n.act-workbench-recent {\n  margin-top: 12px;\n}\n\n.act-workbench-section-title {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--act-text-faint);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  margin-bottom: 6px;\n}\n\n/* Workbench Foldable Sections */\n\n.act-workbench-folds {\n  margin-top: 12px;\n  border-top: 1px solid var(--act-border);\n  padding-top: 8px;\n}\n\n.act-fold {\n  margin-bottom: 4px;\n}\n\n.act-fold-toggle {\n  display: block;\n  width: 100%;\n  padding: 6px 8px;\n  border: none;\n  border-radius: var(--act-r-sm);\n  background: transparent;\n  cursor: pointer;\n  font-size: 12px;\n  color: var(--act-text-faint);\n  text-align: left;\n}\n\n.act-fold-toggle:hover {\n  color: var(--act-text);\n  background: var(--act-bg-muted);\n}\n\n.act-fold.is-collapsed .act-fold-body {\n  display: none;\n}\n\n.act-fold-body {\n  padding: 8px 8px 8px 16px;\n  font-size: 13px;\n  color: var(--act-text-soft);\n  line-height: 1.6;\n}\n\n.theme-dark .act-workbench-next {\n  background: rgba(209, 154, 102, 0.08);\n  border-color: rgba(209, 154, 102, 0.2);\n}\n\n.theme-dark .act-workbench-editor {\n  background: rgba(255, 255, 255, 0.03);\n  border-color: rgba(255, 255, 255, 0.08);\n}\n\n/* ===== Goal-Task Association ===== */\n\n.act-goal-box {\n  margin-top: 10px;\n  padding: 10px 12px;\n  background: rgba(255, 255, 255, 0.5);\n  border-radius: var(--act-r-sm);\n}\n\n.act-section[data-theme="dark"] .act-goal-box {\n  background: rgba(255, 255, 255, 0.08);\n}\n\n.act-section[data-theme="dark"] .act-goal-title {\n  color: rgba(255, 255, 255, 0.95);\n}\n\n.act-section[data-theme="dark"] .act-goal-title:hover {\n  color: #fff;\n}\n\n.act-section[data-theme="dark"] .act-goal-task-name {\n  color: rgba(255, 255, 255, 0.7);\n}\n\n.act-section[data-theme="dark"] .act-goal-task-name:hover {\n  color: #fff;\n}\n\n.act-goal-head {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.act-goal-title {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--act-text);\n  text-decoration: none;\n}\n\n.act-goal-title:hover {\n  color: var(--act-green-deep);\n}\n\n.act-goal-tasks {\n  margin-top: 6px;\n  padding-left: 4px;\n}\n\n.act-goal-task-row {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 3px 0;\n}\n\n.act-goal-task-status {\n  font-size: 10px;\n  font-weight: 600;\n  padding: 1px 6px;\n  border-radius: 3px;\n  flex-shrink: 0;\n}\n\n.act-goal-task-status.is-active {\n  background: rgba(22, 163, 74, 0.12);\n  color: #16a34a;\n}\n\n.act-goal-task-status.is-waiting {\n  background: rgba(217, 119, 6, 0.12);\n  color: var(--act-orange);\n}\n\n.act-goal-task-status.is-paused {\n  background: rgba(107, 114, 128, 0.12);\n  color: #6b7280;\n}\n\n.act-goal-task-status.is-none {\n  background: rgba(107, 114, 128, 0.08);\n  color: #9ca3af;\n}\n\n.act-goal-task-name {\n  font-size: 12px;\n  color: var(--act-text-soft);\n  text-decoration: none;\n  cursor: pointer;\n}\n\n.act-goal-task-name:hover {\n  color: var(--act-green-deep);\n}\n\n/* ===== Action Tab: List Header + Add Button ===== */\n\n.act-action-list-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 8px 8px 4px;\n}\n\n.act-action-list-header .act-section-title {\n  font-size: 12px;\n  margin: 0;\n}\n\n.act-action-add-btn {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 24px;\n  height: 24px;\n  border: 1px dashed var(--act-border);\n  border-radius: var(--act-r-sm);\n  background: transparent;\n  color: var(--act-text-faint);\n  cursor: pointer;\n  padding: 0;\n}\n\n.act-action-add-btn:hover {\n  color: var(--act-orange);\n  border-color: var(--act-orange);\n  background: rgba(217, 119, 6, 0.06);\n}\n\n.act-action-add-btn svg {\n  width: 14px;\n  height: 14px;\n}\n\n/* ===== Folder Choice Modal ===== */\n\n.act-folder-choice-hint {\n  font-size: 13px;\n  color: var(--text-muted);\n  margin-bottom: 12px;\n}\n\n.act-folder-choice-btn {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  justify-content: center;\n  gap: 4px;\n  width: 100%;\n  min-height: 72px;\n  height: auto;\n  padding: 14px 18px;\n  margin-bottom: 10px;\n  border: 1px solid var(--background-modifier-border);\n  border-radius: 8px;\n  background: var(--background-primary);\n  cursor: pointer;\n  text-align: left;\n  white-space: normal;\n}\n\n.act-folder-choice-btn:hover {\n  border-color: var(--interactive-accent);\n  background: var(--background-secondary);\n}\n\n.act-folder-choice-label {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--text-normal);\n  line-height: 1.35;\n}\n\n.act-folder-choice-desc {\n  font-size: 12px;\n  color: var(--text-muted);\n  line-height: 1.45;\n  margin-top: 0;\n  white-space: normal;\n}\n\n/* ===== Progress Entry Type Tags ===== */\n\n.act-progress-tag {\n  display: inline-block;\n  margin-left: 6px;\n  padding: 1px 6px;\n  border-radius: 3px;\n  font-size: 10px;\n  font-weight: 600;\n  font-family: var(--act-sans);\n  letter-spacing: 0.3px;\n}\n\n.act-progress-tag.is-\u5361\u70B9 {\n  background: rgba(239, 68, 68, 0.12);\n  color: #dc2626;\n}\n\n.act-progress-tag.is-\u5224\u65AD {\n  background: rgba(59, 130, 246, 0.12);\n  color: #2563eb;\n}\n\n.act-progress-tag.is-\u60C5\u7EEA {\n  background: rgba(168, 85, 247, 0.12);\n  color: #9333ea;\n}\n\n.act-progress-tag.is-\u4E0B\u4E00\u6B65 {\n  background: rgba(34, 197, 94, 0.12);\n  color: #16a34a;\n}\n\n.act-progress-entry.is-type-\u5361\u70B9 {\n  border-left-color: #dc2626;\n}\n\n.act-progress-entry.is-type-\u5224\u65AD {\n  border-left-color: #2563eb;\n}\n\n.act-progress-entry.is-type-\u60C5\u7EEA {\n  border-left-color: #9333ea;\n}\n\n.act-progress-entry.is-type-\u4E0B\u4E00\u6B65 {\n  border-left-color: #16a34a;\n}\n\n.act-workbench-recent .act-progress-entry-time {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n\n/* ===== Workbench Editor Title ===== */\n\n.act-workbench-editor-title {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--act-text-faint);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  margin-bottom: 6px;\n}\n\n/* ===== Status Switcher Label ===== */\n\n.act-status-switcher-label {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--act-text-faint);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  margin-bottom: 4px;\n}\n\n/* ===== Card Tab: Pending Board ===== */\n\n.act-pending-group {\n  margin-top: 10px;\n}\n\n.act-pending-label {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--act-text-faint);\n  margin-bottom: 4px;\n}\n\n.act-pending-item {\n  display: block;\n  padding: 5px 10px;\n  font-size: 13px;\n  color: var(--act-text-soft);\n  text-decoration: none;\n  border-radius: var(--act-r-sm);\n  cursor: pointer;\n}\n\n.act-pending-item:hover {\n  background: var(--act-bg-muted);\n  color: var(--act-text);\n}\n\n/* ===== Card Tab: Index Card Overview ===== */\n\n.act-index-group {\n  margin-top: 10px;\n}\n\n.act-index-group-label {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--act-text-faint);\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n  margin-bottom: 6px;\n}\n\n.act-index-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 4px 10px;\n  margin: 0 4px 4px 0;\n  border: 1px solid var(--act-border);\n  border-radius: var(--act-r-sm);\n  font-size: 12px;\n  color: var(--act-text-soft);\n  text-decoration: none;\n  cursor: pointer;\n  transition: all 0.15s ease;\n}\n\n.act-index-chip:hover {\n  border-color: var(--act-green);\n  color: var(--act-green-deep);\n  background: rgba(34, 197, 94, 0.06);\n}\n\n.act-index-chip-count {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 16px;\n  height: 16px;\n  padding: 0 4px;\n  border-radius: 8px;\n  background: var(--act-green);\n  color: white;\n  font-size: 10px;\n  font-weight: 700;\n}\n\n/* Startup screen */\n.act-startup {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  min-height: 360px;\n  padding: 48px 24px;\n  animation: act-startup-fadein 0.6s ease-out both;\n}\n@keyframes act-startup-fadein {\n  from { opacity: 0; transform: translateY(12px); }\n  to { opacity: 1; transform: translateY(0); }\n}\n\n.act-startup-brand {\n  display: flex;\n  gap: 10px;\n  margin-bottom: 6px;\n}\n.act-startup-letter {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  font-size: 22px;\n  font-weight: 800;\n  letter-spacing: 0;\n  color: var(--act-card);\n  background: var(--act-green);\n  box-shadow: 0 2px 8px rgba(45, 106, 79, 0.2);\n  opacity: 0;\n  animation: act-letter-in 0.4s ease-out forwards;\n}\n.act-startup-letter:nth-child(1) { animation-delay: 0.1s; }\n.act-startup-letter:nth-child(2) { animation-delay: 0.25s; }\n.act-startup-letter:nth-child(3) { animation-delay: 0.4s; }\n@keyframes act-letter-in {\n  from { opacity: 0; transform: scale(0.6) translateY(8px); }\n  to { opacity: 1; transform: scale(1) translateY(0); }\n}\n\n.act-startup-label {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--act-text-faint);\n  letter-spacing: 4px;\n  margin-bottom: 24px;\n  opacity: 0;\n  animation: act-startup-fadein 0.5s ease-out 0.5s forwards;\n}\n\n.act-startup-meta {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13px;\n  color: var(--act-text-soft);\n  margin-bottom: 10px;\n  opacity: 0;\n  animation: act-startup-fadein 0.5s ease-out 0.6s forwards;\n}\n.act-startup-dot {\n  color: var(--act-text-faint);\n}\n\n.act-startup-quote {\n  font-size: 14px;\n  color: var(--act-green-deep);\n  font-weight: 500;\n  letter-spacing: 1px;\n  margin-bottom: 32px;\n  opacity: 0;\n  animation: act-startup-fadein 0.5s ease-out 0.75s forwards;\n}\n\n.act-startup-bar {\n  width: 120px;\n  height: 3px;\n  border-radius: 2px;\n  background: var(--act-border);\n  overflow: hidden;\n  opacity: 0;\n  animation: act-startup-fadein 0.3s ease-out 0.9s forwards;\n}\n.act-startup-bar-fill {\n  width: 40%;\n  height: 100%;\n  border-radius: 2px;\n  background: var(--act-green);\n  animation: act-bar-slide 1.8s ease-in-out 1s infinite;\n}\n@keyframes act-bar-slide {\n  0% { width: 20%; margin-left: 0; }\n  50% { width: 50%; margin-left: 50%; }\n  100% { width: 20%; margin-left: 0; }\n}\n';

// main.ts
var VIEW_TYPE = "act-workspace-view";
var RECENT_THOUGHTS_LIMIT = 3;
var DIDA_WEB_URL = "https://dida365.com";
var DIDA_API_BASE = "https://api.dida365.com";
var DIDA_PREVIEW_LIMIT = 10;
var WEEK_IMPORTANT_HEADINGS = ["\u672C\u5468\u8981\u4E8B", "\u4ECA\u65E5\u884C\u52A8", "\u6BCF\u65E5\u884C\u52A8"];
var RENDER_DEBOUNCE_MS = 350;
var STARTUP_RENDER_DELAY_MS = 1600;
var STARTUP_AUTO_OPEN_DELAY_MS = 1800;
var DIDA_ACTIVE_CACHE_MS = 5e3;
var QUICK_SKILLS = [];
var DEFAULT_FOLDERS = {
  inbox: "ACT/+",
  focusAction: "ACT/01-Action/11-Focus-\u805A\u7126\u627F\u8BFA",
  activeAction: "ACT/01-Action/12-Active-\u6D3B\u8DC3\u8DDF\u8FDB",
  maybeAction: "ACT/01-Action/13-Maybe-\u5C06\u6765\u4E5F\u8BB8",
  daily: "ACT/03-Time/34-Daily-\u65E5\u5FD7",
  weekly: "ACT/03-Time/33-Weekly-\u6BCF\u5468",
  cycle: "ACT/03-Time/32-12Week-\u5341\u4E8C\u5468",
  vision: "ACT/03-Time/31-Vision-\u613F\u666F",
  monthly: "ACT/03-Time/35-Monthly-\u6708\u5EA6",
  card: "ACT/02-Card",
  mainCard: "ACT/02-Card/23-MainCard-\u6838\u5FC3\u5361",
  bibCard: "ACT/02-Card/22-BibCard-\u9605\u8BFB\u5361",
  indexCard: "ACT/02-Card/21-IndexCard-\u7D22\u5F15\u5361",
  knowledgeCard: "ACT/02-Card/24-KnowledgeCard-\u77E5\u8BC6\u5361",
  sessionCard: "ACT/02-Card/25-Session-\u8FC7\u7A0B\u8BB0\u5F55",
  numberingRegistry: "ACT/02-Card/_numbering-\u7F16\u53F7\u767B\u8BB0.md",
  newCard: "",
  thought: "ACT/+/ACT\u95EA\u5FF5",
  thoughtFile: "ACT/+/ACT\u95EA\u5FF5/\u6BCF\u65E5\u95EA\u5FF5.md"
};
var DEFAULT_DIDA = {
  enabled: false,
  accessToken: "",
  lookbackDays: 14,
  completedLogTarget: "weekly",
  completedLogPathTemplate: "{weeklyFolder}/{weekId}.md",
  completedLogHeading: "## \u6BCF\u65E5\u8BB0\u5F55"
};
var DEFAULT_DV_PATHS = {
  mainCard: "",
  bibCard: "",
  indexCard: "",
  knowledgeCard: "",
  sessionCard: "",
  newCard: ""
};
var DEFAULT_PROGRESS_LOG = {
  heading: "## \u8FDB\u5C55\u8BB0\u5F55",
  format: "heading-time"
};
var DEFAULT_SETTINGS = {
  promptDrafts: {},
  progressDrafts: {},
  progressLog: { ...DEFAULT_PROGRESS_LOG },
  skillItems: QUICK_SKILLS.map((s) => ({ ...s })),
  skillCommandTemplate: "cd {{vault}} && codex '{{skill}}'",
  terminalMode: "terminal",
  cycleMode: "monthly",
  dvPaths: { ...DEFAULT_DV_PATHS },
  folders: { ...DEFAULT_FOLDERS },
  dida: { ...DEFAULT_DIDA },
  updateRepo: "",
  updateToken: "",
  hideCompletedNotes: false,
  renderProcessCards: true,
  cardVisibility: { mainCard: true, bibCard: true, indexCard: true, knowledgeCard: true, sessionCard: true, newCard: false },
  capture: null
};
function pad(n) {
  return String(n).padStart(2, "0");
}
function formatDateOnly(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
function extractLeadingId(name) {
  const m = String(name).match(/^(\d+)/);
  return m ? m[1] : null;
}
function nextChildId(parentId, childNames) {
  let max = 0;
  const re = new RegExp("^" + parentId.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(\\d+)(?:-|$)");
  for (const name of childNames) {
    const m = String(name).match(re);
    if (m) max = Math.max(max, parseInt(m[1], 10));
  }
  return `${parentId}${max + 1}`;
}

function formatDateTime(date) {
  return `${formatDateOnly(date)} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
function formatShortDateTime(date) {
  return `${String(date.getFullYear()).slice(2)}${pad(date.getMonth() + 1)}${pad(date.getDate())}-${pad(date.getHours())}${pad(date.getMinutes())}`;
}
function getWeekdayShortName(date) {
  return ["\u65E5", "\u4E00", "\u4E8C", "\u4E09", "\u56DB", "\u4E94", "\u516D"][date.getDay()];
}
function formatDailyDate(date) {
  return formatDateOnly(date);
}
function getDailyPath(dailyFolder, date) {
  const year = String(date.getFullYear());
  const month = pad(date.getMonth() + 1);
  const dayFile = formatDailyDate(date);
  return `${dailyFolder}/${year}/${month}/${dayFile}.md`;
}
function formatWeeklyLogHeading(date) {
  return `${pad(date.getMonth() + 1)}-${pad(date.getDate())} \u5468${getWeekdayShortName(date)}`;
}
function getWeekNumber(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d.getTime() - yearStart.getTime()) / 864e5 + 1) / 7);
}
function formatWeekId(date) {
  return `${date.getFullYear()}-W${pad(getWeekNumber(date))}`;
}
function weekIdToDate(weekId) {
  const [yearStr, weekStr] = weekId.split("-W");
  const year = parseInt(yearStr);
  const week = parseInt(weekStr);
  const jan4 = new Date(year, 0, 4);
  const dayOfWeek = jan4.getDay() || 7;
  const week1Monday = new Date(jan4);
  week1Monday.setDate(jan4.getDate() - (dayOfWeek - 1));
  const target = new Date(week1Monday);
  target.setDate(week1Monday.getDate() + (week - 1) * 7);
  return target;
}
function getWeekBounds(date) {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(d.setDate(diff));
  monday.setHours(0, 0, 0, 0);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  return { monday, sunday };
}
function getNextMonday(date) {
  const next = new Date(date);
  const day = next.getDay();
  const diff = day === 0 ? 1 : 8 - day;
  next.setDate(next.getDate() + diff);
  return next;
}
function getCycleInfo(date, mode) {
  if (mode === "monthly") {
    const month = date.getMonth();
    const quarter = Math.floor(month / 3);
    const cycle2 = `Y${quarter + 1}`;
    const qStart = new Date(date.getFullYear(), quarter * 3, 1);
    const qEnd = new Date(date.getFullYear(), (quarter + 1) * 3, 0);
    const dayOfQ = Math.floor((date.getTime() - qStart.getTime()) / 864e5);
    const weekOfCycle = Math.floor(dayOfQ / 7) + 1;
    const totalDays = Math.floor((qEnd.getTime() - qStart.getTime()) / 864e5) + 1;
    const totalWeeks = Math.ceil(totalDays / 7);
    return { cycle: cycle2, weekOfCycle, totalWeeks };
  }
  const weekNum = getWeekNumber(date);
  const cycle = weekNum <= 12 ? "Y1" : weekNum <= 24 ? "Y2" : weekNum <= 36 ? "Y3" : "Y4";
  return { cycle, weekOfCycle: (weekNum - 1) % 12 + 1, totalWeeks: 12 };
}
function getNextYearCycle(year, cycle) {
  const order = ["Y1", "Y2", "Y3", "Y4"];
  const index = order.indexOf(cycle);
  if (index >= 0 && index < order.length - 1) return { year, cycle: order[index + 1] };
  return { year: year + 1, cycle: "Y1" };
}
function safeFileName(input) {
  return input.trim().replace(/[\\/:*?"<>|#^[\]]/g, "").replace(/\s+/g, "-").slice(0, 48) || "\u672A\u547D\u540D";
}
var TEMPLATE_FOLDER = "ACT/+/_storage/42-template-\u6A21\u677F";
async function loadTemplateFile(app, fileName, fallback) {
  const templatePath = `${TEMPLATE_FOLDER}/${fileName}.md`;
  const templateFile = app.vault.getAbstractFileByPath(templatePath);
  if (templateFile instanceof import_obsidian.TFile) {
    return await app.vault.cachedRead(templateFile);
  }
  return fallback;
}
function renderTemplate(template, vars) {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key) => {
    return vars[key] !== undefined ? String(vars[key]) : match;
  });
}
function normalizeInlineText(input) {
  return input.replace(/-->/g, "").replace(/\s+/g, " ").trim();
}
function shellQuote(input) {
  return `'${input.replace(/'/g, "'\\''")}'`;
}
function toAppleScriptString(input) {
  return `"${input.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}
var DEFAULT_UPDATE_REPO = "hopewang123456/ACT_Notebook";
var UPDATE_CHECK_INTERVAL_MS = 5 * 60 * 1e3;
function normalizeGitHubRepo(input) {
  const trimmed = input.trim().replace(/\/+$/, "");
  if (!trimmed) return "";
  const sshMatch = trimmed.match(/^git@github\.com:(.+?\/.+?)(?:\.git)?$/i);
  const urlMatch = trimmed.match(/^https?:\/\/github\.com\/([^/\s]+\/[^/\s#?]+)(?:\.git)?(?:[/?#].*)?$/i);
  const shortMatch = trimmed.match(/^([^/\s]+\/[^/\s]+)$/);
  const repo = sshMatch?.[1] ?? urlMatch?.[1] ?? shortMatch?.[1] ?? "";
  return repo.replace(/\.git$/i, "").replace(/\/+$/, "");
}
function getGitHubRepoUrl(input) {
  const repo = normalizeGitHubRepo(input);
  return repo ? `https://github.com/${repo}` : "";
}
function formatWeekRange(weekId) {
  if (!/^\d{4}-W\d{2}$/.test(weekId)) return "";
  const monday = weekIdToDate(weekId);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  return `${pad(monday.getMonth() + 1)}.${pad(monday.getDate())} - ${pad(sunday.getMonth() + 1)}.${pad(sunday.getDate())}`;
}
function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function parseCheckboxes(content) {
  const tasks = [];
  for (const line of content.split("\n")) {
    const m = line.match(/^[-*]\s*\[([ xX])\]\s*(.+)/);
    if (m) tasks.push({ done: m[1].toLowerCase() === "x", text: m[2].trim() });
  }
  return tasks;
}
function parseConfigHeading(input, fallbackLevel, fallbackTitle) {
  const trimmed = input.trim();
  if (!trimmed) return { level: fallbackLevel, title: fallbackTitle };
  const match = trimmed.match(/^(#{1,3})\s+(.+)$/);
  if (!match) return { level: fallbackLevel, title: trimmed };
  return { level: match[1].length, title: match[2].trim() || fallbackTitle };
}
function findProgressSection(content, headingSetting = DEFAULT_PROGRESS_LOG.heading) {
  const target = parseConfigHeading(headingSetting, 2, "\u8FDB\u5C55\u8BB0\u5F55");
  const lines = content.split("\n");
  for (let index = 0; index < lines.length; index += 1) {
    const match = lines[index].match(/^(#{1,6})\s+(.+?)\s*$/);
    if (!match || match[1].length !== target.level || match[2].trim() !== target.title) continue;
    const level = target.level;
    let end = lines.length;
    for (let next = index + 1; next < lines.length; next += 1) {
      const nextHeading = lines[next].match(/^(#{1,6})\s+/);
      if (nextHeading && nextHeading[1].length <= level) {
        end = next;
        break;
      }
    }
    return { start: index + 1, end, level };
  }
  return null;
}
function extractTaskSection(content, matchHeading) {
  const lines = content.split("\n");
  for (let index = 0; index < lines.length; index += 1) {
    const match = lines[index].match(/^##\s+(.+?)\s*$/);
    if (!match || !matchHeading(match[1].trim())) continue;
    let end = lines.length;
    for (let next = index + 1; next < lines.length; next += 1) {
      const nextHeading = lines[next].match(/^(#{1,6})\s+/);
      if (nextHeading && nextHeading[1].length <= 2) {
        end = next;
        break;
      }
    }
    return lines.slice(index + 1, end).join("\n").trim();
  }
  return "";
}
function normalizeLineEndings(content) {
  return content.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
}
function findTaskSection(content, matchHeading) {
  const lines = normalizeLineEndings(content).split("\n");
  for (let index = 0; index < lines.length; index += 1) {
    const match = lines[index].match(/^(#{1,6})\s+(.+?)\s*$/);
    if (!match || !matchHeading(match[2].trim())) continue;
    const level = match[1].length;
    let end = lines.length;
    for (let next = index + 1; next < lines.length; next += 1) {
      const nextHeading = lines[next].match(/^(#{1,6})\s+/);
      if (nextHeading && nextHeading[1].length <= level) {
        end = next;
        break;
      }
    }
    return { start: index + 1, end, level };
  }
  return null;
}
function getNextActionSection(content) {
  return findTaskSection(content, (heading) => heading === "\u4E0B\u6B65\u884C\u52A8" || heading === "\u4E0B\u4E00\u6B65\u884C\u52A8" || heading === "\u884C\u52A8\u6E05\u5355");
}
function extractSectionBlock(content, heading) {
  return extractTaskSection(content, (title) => title === heading);
}
function extractProgressEntries(content, headingSetting = DEFAULT_PROGRESS_LOG.heading) {
  const section = findProgressSection(content, headingSetting);
  if (!section) return [];
  const lines = content.split("\n").slice(section.start, section.end);
  const entries = [];
  let current = null;
  const pushCurrent = () => {
    if (current && current.text.trim()) entries.push({ marker: current.marker, text: current.text.trim() });
    current = null;
  };
  for (const line of lines) {
    const heading = line.match(/^#{3,6}\s+(.+)/);
    if (heading) {
      pushCurrent();
      current = { marker: heading[1].trim(), text: "" };
      continue;
    }
    const bullet = line.match(/^\s*[-*]\s+(.+)/);
    if (bullet) {
      const marker = extractProgressMarker(bullet[1]);
      if (marker) {
        pushCurrent();
        current = { marker, text: bullet[1].trim() };
        continue;
      }
    }
    if (current && line.trim()) {
      current.text = current.text ? `${current.text}
${line.trim()}` : line.trim();
    }
  }
  pushCurrent();
  return entries.sort((a, b) => {
    const aTime = parseProgressMarkerTime(a.marker);
    const bTime = parseProgressMarkerTime(b.marker);
    if (!Number.isNaN(aTime) && !Number.isNaN(bTime)) return bTime - aTime;
    if (!Number.isNaN(aTime)) return -1;
    if (!Number.isNaN(bTime)) return 1;
    return 0;
  });
}
function extractProgressMarker(text) {
  return text.match(/^(\[\[\d{4}[-/]\d{1,2}[-/]\d{1,2}[^\]]*\]\]|\d{4}[-/]\d{1,2}[-/]\d{1,2}(?:\s+\d{1,2}:\d{2})?)/)?.[1] ?? "";
}
function parseProgressMarkerTime(marker) {
  const match = marker.match(/(\d{4})[-/](\d{1,2})[-/](\d{1,2})(?:\s+(\d{1,2}):(\d{2}))?/);
  if (!match) return Number.NaN;
  return new Date(
    parseInt(match[1]),
    parseInt(match[2]) - 1,
    parseInt(match[3]),
    match[4] ? parseInt(match[4]) : 0,
    match[5] ? parseInt(match[5]) : 0
  ).getTime();
}
function extractProgressTypeTag(text) {
  const match = text.match(/^【(判断|卡点|情绪|下一步)】\s*/);
  if (match) return { tag: match[1], body: text.slice(match[0].length).trim() };
  return { tag: "", body: text };
}
function buildProgressEntry(text, format, headingLevel = 3) {
  const time = formatDateTime(/* @__PURE__ */ new Date());
  const body = text.trim();
  if (format === "bullet-time") return `- ${time} ${body}`;
  return `${"#".repeat(headingLevel)} ${time}

${body}`;
}
function appendProgressEntry(content, text, progressLog = DEFAULT_PROGRESS_LOG) {
  const target = parseConfigHeading(progressLog.heading, 2, "\u8FDB\u5C55\u8BB0\u5F55");
  const entryHeadingLevel = target.level >= 3 ? Math.min(6, target.level + 1) : 3;
  const entry = buildProgressEntry(text, progressLog.format, entryHeadingLevel);
  const section = findProgressSection(content, progressLog.heading);
  if (!section) {
    const trimmed = content.replace(/\s*$/, "");
    return `${trimmed}

${"#".repeat(target.level)} ${target.title}

${entry}
`;
  }
  const lines = content.split("\n");
  let insertAt = section.start;
  while (insertAt < section.end && lines[insertAt].trim() === "") insertAt += 1;
  lines.splice(insertAt, 0, entry, "");
  return lines.join("\n").replace(/\s*$/, "\n");
}
function parseCheckboxesInSection(content, heading) {
  const sectionLines = [];
  let inSection = false;
  let sectionLevel = 0;
  for (const line of content.split("\n")) {
    const headingMatch = line.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const title = headingMatch[2].trim();
      if (title === heading) {
        inSection = true;
        sectionLevel = level;
        continue;
      }
      if (inSection && level <= sectionLevel) break;
    }
    if (inSection) sectionLines.push(line);
  }
  return parseCheckboxes(sectionLines.join("\n"));
}
function parsePriorityTasks(content, sectionHeading = "\u6BCF\u65E5\u884C\u52A8") {
  const tasks = [];
  const headings = Array.isArray(sectionHeading) ? sectionHeading : [sectionHeading];
  const lines = content.split("\n");
  let inSection = false;
  for (const line of lines) {
    if (headings.some((heading) => line.match(new RegExp(`^##\\s+${escapeRegExp(heading)}\\s*$`)))) {
      inSection = true;
      continue;
    }
    if (inSection && line.match(/^##\s+/)) break;
    if (!inSection) continue;
    const m = line.match(/^[-*]\s*\[([ xX])\]\s*(.+)/);
    if (!m) continue;
    const done = m[1].toLowerCase() === "x";
    const rawText = m[2].trim();
    const leadingMatch = rawText.match(/^([!！]{1,3})\s+/);
    const trailingMatch = rawText.match(/\s*([!！]{1,3})\s*(?:✅.*)?$/);
    const priority = leadingMatch ? leadingMatch[1].length : trailingMatch ? trailingMatch[1].length : 0;
    const doneDateMatch = rawText.match(/✅\s*(\d{4}-\d{2}-\d{2})/);
    const doneDate = doneDateMatch ? doneDateMatch[1] : "";
    const displayText = rawText.replace(/^[!！]{1,3}\s+/, "").replace(/\s*[!！]{1,3}\s*(?:✅.*)?$/, "").replace(/\s*✅.*$/, "").trim();
    tasks.push({ text: rawText, done, priority, displayText, doneDate });
  }
  return tasks;
}
function parseMarkedActions(content) {
  const items = [];
  const lines = normalizeLineEndings(content).split("\n");
  const section = getNextActionSection(content);
  if (!section) return items;
  for (let lineIndex = section.start; lineIndex < section.end; lineIndex += 1) {
    const line = lines[lineIndex];
    const m = line.match(/^\s*[-*]\s*\[([ xX])\]\s*(.+)/);
    if (!m) {
      const plain = line.match(/^\s*[-*]\s+([!！]{1,3})\s+(.+)/);
      if (plain) {
        items.push({ text: plain[2].trim(), priority: plain[1].length, done: false, doneDate: "", lineIndex });
      }
      continue;
    }
    const done = m[1].toLowerCase() === "x";
    const rawText = m[2].trim();
    const leadingMatch = rawText.match(/^([!！]{1,3})\s+/);
    const trailingMatch = rawText.match(/\s*([!！]{1,3})\s*(?:✅.*)?$/);
    const priority = leadingMatch ? leadingMatch[1].length : trailingMatch ? trailingMatch[1].length : 0;
    if (priority === 0) continue;
    const doneDateMatch = rawText.match(/✅\s*(\d{4}-\d{2}-\d{2})/);
    const doneDate = doneDateMatch ? doneDateMatch[1] : "";
    const text = rawText.replace(/^[!！]{1,3}\s+/, "").replace(/\s*[!！]{1,3}\s*(?:✅.*)?$/, "").replace(/\s*✅.*$/, "").trim();
    items.push({ text, priority, done, doneDate, lineIndex });
  }
  items.sort((a, b) => b.priority - a.priority);
  return items;
}
function completeTaskActionLine(content, lineIndex, completedDate) {
  const lines = content.split("\n");
  const line = lines[lineIndex];
  if (!line) return content;
  if (/^\s*[-*]\s*\[x\]/i.test(line)) {
    if (/✅\s*\d{4}-\d{2}-\d{2}/.test(line)) return content;
    lines[lineIndex] = `${line.trimEnd()} \u2705 ${completedDate}`;
    return lines.join("\n");
  }
  const openCheckbox = line.match(/^(\s*[-*]\s*)\[ \](\s*.+)$/);
  if (openCheckbox) {
    const nextLine = `${openCheckbox[1]}[x]${openCheckbox[2].trimEnd()}`;
    lines[lineIndex] = /✅\s*\d{4}-\d{2}-\d{2}/.test(nextLine) ? nextLine : `${nextLine} \u2705 ${completedDate}`;
    return lines.join("\n");
  }
  const plain = line.match(/^(\s*[-*]\s+)(.+)$/);
  if (plain) {
    const nextLine = `${plain[1]}[x] ${plain[2].trimEnd()}`;
    lines[lineIndex] = /✅\s*\d{4}-\d{2}-\d{2}/.test(nextLine) ? nextLine : `${nextLine} \u2705 ${completedDate}`;
    return lines.join("\n");
  }
  return content;
}
function readFrontmatterLine(fm, pattern) {
  return fm.match(new RegExp(`^${pattern}:[^\\S\\r\\n]*(.*)$`, "m"))?.[1]?.trim() ?? "";
}
function parseFrontmatterAction(content) {
  const fmMatch = normalizeLineEndings(content).match(/^---\n([\s\S]*?)\n---/);
  if (!fmMatch) return { tags: [], aiNote: "", personalNote: "", deadline: "", priority: "" };
  const fm = fmMatch[1];
  const tags = [];
  const tagsBlock = fm.match(/^tags:\s*\n((?:[ \t]+-[^\n]*\n?)*)/m);
  if (tagsBlock) {
    const tagRe = /[ \t]+-\s*(.+)/g;
    let tagMatch;
    while ((tagMatch = tagRe.exec(tagsBlock[1])) !== null) tags.push(tagMatch[1].trim());
  }
  const aiNote = readFrontmatterLine(fm, "AI[ \\t]?\u5907\u6CE8");
  const personalNote = readFrontmatterLine(fm, "\u4E2A\u4EBA\u5907\u6CE8");
  const deadlineRaw = readFrontmatterLine(fm, "(?:t-deadline|\u622A\u6B62\u65E5\u671F)").replace(/^["'](.*)["']$/, "$1");
  const priority = readFrontmatterLine(fm, "(?:priority|\u4F18\u5148\u7EA7)");
  return { tags, aiNote, personalNote, deadline: /\d/.test(deadlineRaw) ? deadlineRaw : "", priority };
}
function parseDidaLogHeading(input) {
  const trimmed = input.trim() || "## \u6BCF\u65E5\u8BB0\u5F55";
  const match = trimmed.match(/^(#{1,3})\s+(.+)$/);
  if (!match) return { level: 2, title: trimmed };
  return { level: match[1].length, title: match[2].trim() || "\u6BCF\u65E5\u8BB0\u5F55" };
}
function renderDidaLogTemplate(template, date) {
  const weekId = formatWeekId(date);
  const dateKey = formatDateOnly(date);
  return template.replace(/\{weekId\}/g, weekId).replace(/\{date\}/g, dateKey).replace(/\{dailyDate\}/g, formatDailyDate(date)).replace(/\{dateHeading\}/g, formatWeeklyLogHeading(date)).replace(/\{year\}/g, String(date.getFullYear())).replace(/\{month\}/g, pad(date.getMonth() + 1)).replace(/\{day\}/g, pad(date.getDate()));
}
function findHeadingIndex(lines, level, title, start = 0, end = lines.length) {
  const headingRe = new RegExp(`^#{${level}}\\s+${escapeRegExp(title)}\\s*$`);
  for (let i = start; i < end; i++) {
    if (headingRe.test(lines[i])) return i;
  }
  return -1;
}
function findSectionEnd(lines, headingIndex, level, limit = lines.length) {
  for (let i = headingIndex + 1; i < limit; i++) {
    const match = lines[i].match(/^(#{1,6})\s+/);
    if (match && match[1].length <= level) return i;
  }
  return limit;
}
function ensureHeading(lines, level, title) {
  let index = findHeadingIndex(lines, level, title);
  if (index !== -1) return index;
  if (lines.length > 0 && lines[lines.length - 1].trim() !== "") lines.push("");
  lines.push(`${"#".repeat(level)} ${title}`, "");
  index = lines.length - 2;
  return index;
}
function insertLinesAtSectionEnd(lines, sectionEnd, newLines) {
  const prefixBlank = lines[sectionEnd - 1]?.trim() === "" ? [] : [""];
  lines.splice(sectionEnd, 0, ...prefixBlank, ...newLines, "");
}
function insertDidaCompletedLines(content, date, linesToAdd, headingSetting) {
  const newLines = linesToAdd.filter((line) => !content.includes(line.match(/<!--\s*(?:dida|action):[^>]+-->/)?.[0] ?? line));
  if (newLines.length === 0) return { content, added: 0 };
  const lines = content.split("\n");
  const target = parseDidaLogHeading(renderDidaLogTemplate(headingSetting, date));
  const targetIndex = ensureHeading(lines, target.level, target.title);
  const targetEnd = findSectionEnd(lines, targetIndex, target.level);
  if (target.level >= 3) {
    insertLinesAtSectionEnd(lines, targetEnd, newLines);
    return { content: lines.join("\n"), added: newLines.length };
  }
  const dayLevel = target.level + 1;
  const dayHeading = formatWeeklyLogHeading(date);
  let dayIndex = findHeadingIndex(lines, dayLevel, dayHeading, targetIndex + 1, targetEnd);
  if (dayIndex === -1) {
    const prefixBlank = lines[targetEnd - 1]?.trim() === "" ? [] : [""];
    lines.splice(targetEnd, 0, ...prefixBlank, `${"#".repeat(dayLevel)} ${dayHeading}`, ...newLines, "");
    return { content: lines.join("\n"), added: newLines.length };
  }
  const dayEnd = findSectionEnd(lines, dayIndex, dayLevel, targetEnd);
  insertLinesAtSectionEnd(lines, dayEnd, newLines);
  return { content: lines.join("\n"), added: newLines.length };
}
function formatDeadline(dateStr) {
  const m = dateStr.match(/(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
  if (!m) return { text: dateStr, cls: "act-deadline-normal" };
  const target = new Date(parseInt(m[1]), parseInt(m[2]) - 1, parseInt(m[3]));
  target.setHours(0, 0, 0, 0);
  const today = /* @__PURE__ */ new Date();
  today.setHours(0, 0, 0, 0);
  const diff = Math.ceil((target.getTime() - today.getTime()) / 864e5);
  if (diff < 0) return { text: "\u5DF2\u8FC7\u671F", cls: "act-deadline-overdue" };
  if (diff === 0) return { text: "\u4ECA\u5929\u622A\u6B62", cls: "act-deadline-today" };
  if (diff <= 3) return { text: `\u5269 ${diff} \u5929`, cls: "act-deadline-urgent" };
  if (diff <= 7) return { text: `\u5269 ${diff} \u5929`, cls: "act-deadline-soon" };
  return { text: `${target.getMonth() + 1}\u6708${target.getDate()}\u65E5`, cls: "act-deadline-normal" };
}
function parseDeadlineDate(dateStr) {
  const m = dateStr.match(/(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
  if (!m) return null;
  const target = new Date(parseInt(m[1]), parseInt(m[2]) - 1, parseInt(m[3]));
  target.setHours(0, 0, 0, 0);
  return target;
}
function countOpenTasks(tasks) {
  return tasks.filter((task) => !task.done).length;
}
function getNodeRequire() {
  try {
    const globalRequire = globalThis.require;
    return globalRequire ?? eval("require");
  } catch {
    return null;
  }
}
function getNodeChildProcess() {
  const req = getNodeRequire();
  if (!req) return null;
  try {
    return req("child_process");
  } catch {
    return null;
  }
}
var NotePromptModal = class extends import_obsidian.Modal {
  constructor(app, title, titlePlaceholder, bodyPlaceholder, draft, onDraftChange, onDraftClear, onSubmit, options = {}) {
    super(app);
    this.draftSaveTimer = null;
    this.submitted = false;
    this.titleText = title;
    this.titlePlaceholder = titlePlaceholder;
    this.bodyPlaceholder = bodyPlaceholder;
    this.draft = draft;
    this.options = options;
    this.onDraftChange = onDraftChange;
    this.onDraftClear = onDraftClear;
    this.onSubmit = onSubmit;
  }
  onOpen() {
    this.modalEl.addClass("act-note-modal");
    this.contentEl.empty();
    this.contentEl.addClass("act-modal");
    this.contentEl.createEl("h2", { text: this.titleText });
    this.titleInputEl = this.contentEl.createEl("input", { type: "text", placeholder: this.titlePlaceholder, cls: "act-input" });
    this.bodyInputEl = this.contentEl.createEl("textarea", { placeholder: this.bodyPlaceholder, cls: "act-input act-textarea" });
    this.titleInputEl.value = this.draft.title;
    this.bodyInputEl.value = this.draft.body;
    this.titleInputEl.addEventListener("input", () => this.scheduleDraftSave());
    this.bodyInputEl.addEventListener("input", () => this.scheduleDraftSave());
    if (this.options.helperText) {
      this.contentEl.createDiv({ cls: "act-modal-helper", text: this.options.helperText });
    }
    if (this.options.dueDateLabel || this.options.dueTimeLabel || this.options.priorityLabel) {
      const row = this.contentEl.createDiv({ cls: "act-modal-field-row" });
      if (this.options.dueDateLabel) {
        const field = row.createDiv({ cls: "act-modal-field" });
        field.createEl("label", { text: this.options.dueDateLabel });
        this.dueDateInputEl = field.createEl("input", { type: "date", cls: "act-input" });
        this.dueDateInputEl.value = this.draft.dueDate ?? this.options.defaultDueDate ?? "";
        this.dueDateInputEl.addEventListener("input", () => this.scheduleDraftSave());
        this.renderDueDateQuickActions(field);
      }
      if (this.options.dueTimeLabel) {
        const field = row.createDiv({ cls: "act-modal-field" });
        field.createEl("label", { text: this.options.dueTimeLabel });
        this.dueTimeInputEl = field.createEl("input", { type: "time", cls: "act-input" });
        this.dueTimeInputEl.value = this.draft.dueTime ?? "";
        this.dueTimeInputEl.addEventListener("input", () => this.scheduleDraftSave());
      }
      if (this.options.priorityLabel) {
        const field = row.createDiv({ cls: "act-modal-field" });
        field.createEl("label", { text: this.options.priorityLabel });
        this.prioritySelectEl = field.createEl("select", { cls: "act-input" });
        [
          { value: "0", label: "\u65E0\u4F18\u5148\u7EA7" },
          { value: "1", label: "\u4F4E\u4F18\u5148\u7EA7" },
          { value: "3", label: "\u4E2D\u4F18\u5148\u7EA7" },
          { value: "5", label: "\u9AD8\u4F18\u5148\u7EA7" }
        ].forEach((option) => {
          this.prioritySelectEl?.createEl("option", { value: option.value, text: option.label });
        });
        this.prioritySelectEl.value = this.draft.priority ?? this.options.defaultPriority ?? "0";
        this.prioritySelectEl.addEventListener("change", () => this.scheduleDraftSave());
      }
    }
    this.titleInputEl.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && !event.isComposing) {
        event.preventDefault();
        this.bodyInputEl.focus();
      }
      if (event.key === "Escape") this.close();
    });
    this.bodyInputEl.addEventListener("keydown", (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "Enter") void this.submit();
      if (event.key === "Escape") this.close();
    });
    const actions = this.contentEl.createDiv({ cls: "act-modal-actions" });
    new import_obsidian.ButtonComponent(actions).setButtonText("\u53D6\u6D88").onClick(() => this.close());
    new import_obsidian.ButtonComponent(actions).setButtonText("\u786E\u5B9A").setCta().onClick(() => void this.submit());
    this.titleInputEl.focus();
  }
  renderDueDateQuickActions(container) {
    const quick = container.createDiv({ cls: "act-due-quick" });
    const today = /* @__PURE__ */ new Date();
    const options = [
      { label: "\u4ECA\u65E5", date: today },
      { label: "\u660E\u5929", date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1) },
      { label: "\u4E0B\u5468\u4E00", date: getNextMonday(today) }
    ];
    for (const option of options) {
      const button = quick.createEl("button", { text: option.label, attr: { type: "button" } });
      button.addEventListener("click", () => {
        if (!this.dueDateInputEl) return;
        this.dueDateInputEl.value = formatDateOnly(option.date);
        this.scheduleDraftSave();
      });
    }
    const clear = quick.createEl("button", { text: "\u6E05\u7A7A", cls: "is-clear", attr: { type: "button" } });
    clear.addEventListener("click", () => {
      if (this.dueDateInputEl) this.dueDateInputEl.value = "";
      if (this.dueTimeInputEl) this.dueTimeInputEl.value = "";
      this.scheduleDraftSave();
    });
  }
  onClose() {
    if (this.draftSaveTimer !== null) {
      window.clearTimeout(this.draftSaveTimer);
      this.draftSaveTimer = null;
    }
    if (!this.submitted && this.titleInputEl && this.bodyInputEl) void this.saveDraftNow();
  }
  currentValue() {
    return {
      title: this.titleInputEl.value,
      body: this.bodyInputEl.value,
      dueDate: this.dueDateInputEl?.value,
      dueTime: this.dueTimeInputEl?.value,
      priority: this.prioritySelectEl?.value
    };
  }
  scheduleDraftSave() {
    if (this.draftSaveTimer !== null) window.clearTimeout(this.draftSaveTimer);
    this.draftSaveTimer = window.setTimeout(() => {
      this.draftSaveTimer = null;
      void this.saveDraftNow();
    }, 350);
  }
  async saveDraftNow() {
    await this.onDraftChange(this.currentValue());
  }
  async submit() {
    const title = this.titleInputEl.value.trim();
    const body = this.bodyInputEl.value.trim();
    if (!title) {
      new import_obsidian.Notice("\u6807\u9898\u4E0D\u80FD\u4E3A\u7A7A");
      return;
    }
    try {
      await this.onSubmit({
        ...this.currentValue(),
        title,
        body
      });
      this.submitted = true;
      await this.onDraftClear();
      this.close();
    } catch (error) {
      console.error("Failed to save note prompt", error);
      new import_obsidian.Notice("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u67E5\u770B\u5F00\u53D1\u8005\u63A7\u5236\u53F0");
    }
  }
};
// ===== ACT Capture (merged) =====
var CAPTURE_VIEW_TYPE = "act-capture-view";
var PAGE_SIZE = 10;
var MAX_PREVIEW_LIMIT = 50;
var MOBILE_STARTUP_OPEN_DELAY_MS = 900;
var DESKTOP_STARTUP_OPEN_DELAY_MS = 0;
var MOBILE_PREVIEW_LOAD_DELAY_MS = 700;
var DESKTOP_PREVIEW_LOAD_DELAY_MS = 80;
var MOBILE_AUTO_FOCUS_DELAY_MS = 650;
var DESKTOP_AUTO_FOCUS_DELAY_MS = 120;
var UPDATE_REPO = "hopewang123456/ACT_Notebook";
var UPDATE_CHECK_INTERVAL_MS = 5 * 60 * 1e3;
var CAPTURE_DEFAULT_SETTINGS = {
  storageMode: "daily",
  dailyConfigSource: "custom",
  weeklyConfigSource: "custom",
  dailyFolder: "Daily Notes",
  dailyFileNameFormat: "YYYY-MM-DD",
  weeklyFolder: "Weekly Notes",
  weeklyFileNameFormat: "gggg-[W]ww",
  dailyTemplatePath: "",
  weeklyTemplatePath: "",
  thoughtHeading: "\u6BCF\u65E5\u95EA\u5FF5",
  singleNotePath: "\u6BCF\u65E5\u95EA\u5FF5.md",
  singleEntryHeadingFormat: "YYYYMMDD HH:mm",
  projectNotesFolder: "",
  selectedProjectNotePath: "",
  openOnMobileStartup: true,
  openOnDesktopStartup: false,
  draftText: "",
  draftUpdatedAt: 0
};
var LARK_QUICK_DEFAULT = {
  appId: "",
  appSecret: "",
  chatId: "",
  enabled: false,
  imported: {},
  lastSyncAt: 0
};
var LARK_API_BASE = "https://open.feishu.cn/open-apis";
var LARK_SYNC_INTERVAL_MS = 10 * 60 * 1e3;
var LARK_MAX_PAGES = 4;
function isMobileRuntime() {
  return import_obsidian.Platform.isMobileApp || import_obsidian.Platform.isMobile;
}
function getWeekdayShortName(date) {
  return ["\u65E5", "\u4E00", "\u4E8C", "\u4E09", "\u56DB", "\u4E94", "\u516D"][date.getDay()];
}
function getWeekdayFullName(date) {
  return `\u5468${getWeekdayShortName(date)}`;
}
function getWeekdayDisplayName(date) {
  const shortName = getWeekdayShortName(date);
  return shortName === "\u65E5" ? "\u661F\u671F\u65E5" : `\u661F\u671F${shortName}`;
}
function formatTime(date) {
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
function formatDateTime(date) {
  return `${formatDateOnly(date)} ${formatTime(date)}`;
}
function formatEditorDateLabel(date) {
  return `\u4ECA\u5929\uFF0C${getWeekdayDisplayName(date)}`;
}
function formatCompactDate(date) {
  return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}`;
}
function getMomentFactory() {
  const moment = window.moment;
  return typeof moment === "function" ? moment : null;
}
function getIsoWeekInfo(date) {
  const target = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const weekday = target.getUTCDay() || 7;
  target.setUTCDate(target.getUTCDate() + 4 - weekday);
  const yearStart = new Date(Date.UTC(target.getUTCFullYear(), 0, 1));
  return {
    year: target.getUTCFullYear(),
    week: Math.ceil(((target.getTime() - yearStart.getTime()) / 864e5 + 1) / 7)
  };
}
function cleanHeadingText(value) {
  return value.trim().replace(/^#{1,6}\s*/, "").trim() || CAPTURE_DEFAULT_SETTINGS.thoughtHeading;
}
function expandLegacyDateVariables(format, date) {
  return format.replace(/\{date\}/g, formatDateOnly(date)).replace(/\{compactDate\}/g, formatCompactDate(date)).replace(/\{datetime\}/g, formatDateTime(date)).replace(/\{time\}/g, formatTime(date)).replace(/\{year\}/g, `${date.getFullYear()}`).replace(/\{month\}/g, pad(date.getMonth() + 1)).replace(/\{day\}/g, pad(date.getDate())).replace(/\{weekdayFull\}/g, getWeekdayFullName(date)).replace(/\{weekday\}/g, getWeekdayShortName(date));
}
function applyDateFormat(format, date) {
  const expandedFormat = expandLegacyDateVariables(format, date);
  const moment = getMomentFactory();
  if (moment) return moment(date).format(expandedFormat);
  const isoWeek = getIsoWeekInfo(date);
  return expandedFormat.replace(/GGGG|gggg/g, `${isoWeek.year}`).replace(/WW|ww/g, pad(isoWeek.week)).replace(/W|w/g, `${isoWeek.week}`).replace(/YYYY/g, `${date.getFullYear()}`).replace(/YY/g, `${date.getFullYear()}`.slice(-2)).replace(/MM/g, pad(date.getMonth() + 1)).replace(/DD/g, pad(date.getDate())).replace(/HH/g, pad(date.getHours())).replace(/mm/g, pad(date.getMinutes()));
}
function formatLogFileName(format, date, fallbackFormat) {
  const safeFormat = format.trim() || fallbackFormat;
  const fileName = applyDateFormat(safeFormat, date).replace(/[\\:*?"<>|]/g, "-");
  return fileName.endsWith(".md") ? fileName : `${fileName}.md`;
}
function formatSingleEntryHeading(format, date) {
  const safeFormat = format.trim() || CAPTURE_DEFAULT_SETTINGS.singleEntryHeadingFormat;
  return applyDateFormat(safeFormat, date).trim() || formatDateTime(date);
}
function joinVaultPath(folder, fileName) {
  const cleanFolder = normalizeFolderPath(folder);
  return (0, import_obsidian.normalizePath)(cleanFolder ? `${cleanFolder}/${fileName}` : fileName);
}
function normalizeFolderPath(path) {
  const cleanPath = path.trim().replace(/^\/+|\/+$/g, "");
  return cleanPath ? (0, import_obsidian.normalizePath)(cleanPath) : "";
}
function normalizeNotePath(path) {
  const cleanPath = (0, import_obsidian.normalizePath)(path.trim().replace(/^\/+/, "") || CAPTURE_DEFAULT_SETTINGS.singleNotePath);
  return cleanPath.endsWith(".md") ? cleanPath : `${cleanPath}.md`;
}
function normalizeProjectNoteName(name) {
  const cleanName = sanitizeFileName(name).replace(/\.md$/i, "").trim();
  return cleanName ? `${cleanName}.md` : "";
}
function getParentFolderPath(path) {
  const parts = path.split("/");
  parts.pop();
  return parts.join("/");
}
function sanitizeFileName(fileName) {
  const cleanName = fileName.trim().replace(/[\\/:*?"<>|]/g, "-").replace(/\s+/g, " ");
  return cleanName || "\u9644\u4EF6";
}
function buildAttachmentEmbed(file) {
  const isImage = /^(png|jpe?g|gif|webp|svg|bmp)$/i.test(file.extension);
  return `${isImage ? "!" : ""}[[${file.path}]]`;
}
function squeezeBlankLines(text) {
  if (text.includes("```") || text.includes("~~~")) return text;
  return text.replace(/\n{4,}/g, "\n\n\n");
}
function isTimestampLikeHeading(title) {
  return /^\d/.test(title.trim()) && (title.match(/\d/g) ?? []).length >= 6;
}
function isHeading(line) {
  return /^#{1,6}\s+/.test(line);
}
function isThoughtHeading(line, heading) {
  const pattern = new RegExp(`^#{1,6}\\s*${escapeRegExp(cleanHeadingText(heading))}\\s*$`);
  return pattern.test(line.trim());
}
function buildEntry(text, date) {
  const lines = text.trim().split(/\r?\n/);
  const firstLine = lines.shift() ?? "";
  const rest = lines.map((line) => `  ${line}`);
  return [`- ${formatTime(date)} ${firstLine}`, ...rest].join("\n");
}
function buildSingleNoteEntry(text, title) {
  return `## ${title}

${text.trim()}`;
}
function insertThought(content, entry, heading) {
  const lines = content.split("\n");
  const cleanHeading = cleanHeadingText(heading);
  const existingHeadingIndex = lines.findIndex((line) => isThoughtHeading(line, cleanHeading));
  if (existingHeadingIndex >= 0) {
    let insertIndex2 = lines.length;
    for (let i = existingHeadingIndex + 1; i < lines.length; i++) {
      if (isHeading(lines[i]) || /^---\s*$/.test(lines[i])) {
        insertIndex2 = i;
        break;
      }
    }
    const before2 = lines.slice(0, insertIndex2);
    const after2 = lines.slice(insertIndex2);
    if (before2[before2.length - 1]?.trim()) before2.push("");
    before2.push(entry);
    before2.push("");
    return squeezeBlankLines([...before2, ...after2].join("\n"));
  }
  const summaryIndex = lines.findIndex((line) => /^##\s+今日总结\s*$/.test(line.trim()));
  let insertIndex = summaryIndex >= 0 ? summaryIndex : lines.length;
  if (summaryIndex > 0 && /^---\s*$/.test(lines[summaryIndex - 2]?.trim())) {
    insertIndex = summaryIndex - 2;
  } else if (summaryIndex > 0 && /^---\s*$/.test(lines[summaryIndex - 1]?.trim())) {
    insertIndex = summaryIndex - 1;
  }
  const section = ["", `## ${cleanHeading}`, "", entry, ""];
  const before = lines.slice(0, insertIndex);
  const after = lines.slice(insertIndex);
  while (before.length > 0 && before[before.length - 1] === "") before.pop();
  return squeezeBlankLines([...before, ...section, ...after].join("\n"));
}
function insertThoughtLink(content, link, heading) {
  const lines = content.split("\n");
  const cleanHeading = cleanHeadingText(heading);
  const existingHeadingIndex = lines.findIndex((line) => isThoughtHeading(line, cleanHeading));
  if (existingHeadingIndex >= 0) {
    let insertIndex2 = lines.length;
    for (let i = existingHeadingIndex + 1; i < lines.length; i++) {
      if (isHeading(lines[i]) || /^---\s*$/.test(lines[i])) {
        insertIndex2 = i;
        break;
      }
    }
    const before2 = lines.slice(0, insertIndex2);
    const after2 = lines.slice(insertIndex2);
    if (before2[before2.length - 1]?.trim()) before2.push("");
    before2.push(link);
    before2.push("");
    return squeezeBlankLines([...before2, ...after2].join("\n"));
  }
  const summaryIndex = lines.findIndex((line) => /^##\s+今日总结\s*$/.test(line.trim()));
  let insertIndex = summaryIndex >= 0 ? summaryIndex : lines.length;
  if (summaryIndex > 0 && /^---\s*$/.test(lines[summaryIndex - 2]?.trim())) {
    insertIndex = summaryIndex - 2;
  } else if (summaryIndex > 0 && /^---\s*$/.test(lines[summaryIndex - 1]?.trim())) {
    insertIndex = summaryIndex - 1;
  }
  const section = ["", `## ${cleanHeading}`, "", link, ""];
  const before = lines.slice(0, insertIndex);
  const after = lines.slice(insertIndex);
  while (before.length > 0 && before[before.length - 1] === "") before.pop();
  return squeezeBlankLines([...before, ...section, ...after].join("\n"));
}
function isThoughtEntryStart(line) {
  return /^-\s+\d{2}:\d{2}\s*/.test(line.trim());
}
function sortThoughtsNewestFirst(thoughts) {
  return thoughts.sort((a, b) => b.time.localeCompare(a.time));
}
function extractThoughts(content, heading) {
  const lines = content.split("\n");
  const headingIndex = lines.findIndex((line) => isThoughtHeading(line, heading));
  if (headingIndex < 0) return [];
  const thoughts = [];
  let i = headingIndex + 1;
  while (i < lines.length) {
    const line = lines[i];
    if (isHeading(line) || /^---\s*$/.test(line)) break;
    const match = line.trim().match(/^-\s+(\d{2}:\d{2})\s*(.*)$/);
    if (!match) {
      i++;
      continue;
    }
    const startLine = i;
    const bodyLines = [match[2] ?? ""];
    i++;
    while (i < lines.length) {
      const nextLine = lines[i];
      if (isHeading(nextLine) || /^---\s*$/.test(nextLine) || isThoughtEntryStart(nextLine)) break;
      bodyLines.push(nextLine.replace(/^\s{2}/, ""));
      i++;
    }
    const endLine = i - 1;
    thoughts.push({
      startLine,
      endLine,
      time: match[1],
      body: bodyLines.join("\n").trim(),
      source: lines.slice(startLine, endLine + 1).join("\n")
    });
  }
  return sortThoughtsNewestFirst(thoughts);
}
function findThoughtRange(content, target, heading) {
  const lines = content.split("\n");
  let startLine = target.startLine;
  let endLine = target.endLine;
  const currentSource = lines.slice(startLine, endLine + 1).join("\n");
  if (currentSource !== target.source) {
    const thoughts = extractThoughts(content, heading);
    const freshTarget = thoughts.find((thought) => thought.source === target.source);
    if (!freshTarget) throw new Error("Thought entry was not found.");
    startLine = freshTarget.startLine;
    endLine = freshTarget.endLine;
  }
  return { startLine, endLine };
}
function replaceThought(content, target, newBody, heading) {
  const lines = content.split("\n");
  const { startLine, endLine } = findThoughtRange(content, target, heading);
  const replacement = buildEntry(newBody, /* @__PURE__ */ new Date()).replace(/^- \d{2}:\d{2}/, `- ${target.time}`).split("\n");
  lines.splice(startLine, endLine - startLine + 1, ...replacement);
  return lines.join("\n");
}
function deleteThought(content, target, heading) {
  const lines = content.split("\n");
  const { startLine, endLine } = findThoughtRange(content, target, heading);
  let deleteEnd = endLine;
  if (lines[deleteEnd + 1] === "") deleteEnd++;
  lines.splice(startLine, deleteEnd - startLine + 1);
  return squeezeBlankLines(lines.join("\n"));
}
function isSingleEntryHeading(line) {
  return /^##\s+\S+/.test(line.trim());
}
function extractSingleNoteThoughts(content, limit) {
  const lines = content.split("\n");
  const thoughts = [];
  let i = 0;
  while (i < lines.length) {
    const match = lines[i].trim().match(/^##\s+(.+)$/);
    if (!match) {
      i++;
      continue;
    }
    const startLine = i;
    const time = match[1].trim();
    const bodyLines = [];
    i++;
    while (i < lines.length) {
      if (isSingleEntryHeading(lines[i])) break;
      bodyLines.push(lines[i]);
      i++;
    }
    const endLine = i - 1;
    const body = bodyLines.join("\n").trim();
    thoughts.push({
      startLine,
      endLine,
      time,
      body,
      source: lines.slice(startLine, endLine + 1).join("\n").trim()
    });
    if (limit !== void 0 && thoughts.length >= limit) break;
  }
  return sortThoughtsNewestFirst(thoughts);
}
function extractSingleNotePreviewThoughts(content, limit) {
  const thoughts = [];
  let index = 0;
  let lineNumber = 0;
  let current = null;
  const finishCurrent = (sourceEnd, endLine) => {
    if (!current) return;
    thoughts.push({
      startLine: current.startLine,
      endLine,
      time: current.time,
      body: current.bodyLines.join("\n").trim(),
      source: content.slice(current.sourceStart, sourceEnd).trim()
    });
    current = null;
  };
  while (index <= content.length) {
    const nextNewline = content.indexOf("\n", index);
    const lineEnd = nextNewline === -1 ? content.length : nextNewline;
    const rawLine = content.slice(index, lineEnd).replace(/\r$/, "");
    const headingMatch = rawLine.trim().match(/^##\s+(.+)$/);
    if (headingMatch) {
      finishCurrent(index, lineNumber - 1);
      if (thoughts.length >= limit) break;
      current = {
        startLine: lineNumber,
        sourceStart: index,
        time: headingMatch[1].trim(),
        bodyLines: []
      };
    } else if (current) {
      current.bodyLines.push(rawLine);
    }
    if (nextNewline === -1) break;
    index = nextNewline + 1;
    lineNumber++;
  }
  if (thoughts.length < limit) finishCurrent(content.length, lineNumber);
  return sortThoughtsNewestFirst(thoughts);
}
function findSingleNoteThoughtRange(content, target) {
  const lines = content.split("\n");
  let startLine = target.startLine;
  let endLine = target.endLine;
  const currentSource = lines.slice(startLine, endLine + 1).join("\n").trim();
  if (currentSource !== target.source) {
    const thoughts = extractSingleNoteThoughts(content);
    const freshTarget = thoughts.find((thought) => thought.source === target.source);
    if (!freshTarget) throw new Error("Thought entry was not found.");
    startLine = freshTarget.startLine;
    endLine = freshTarget.endLine;
  }
  return { startLine, endLine };
}
function insertSingleNoteThought(content, entry) {
  const cleanContent = content.replace(/\s+$/g, "");
  if (!cleanContent) return `${entry}
`;
  const lines = cleanContent.split("\n");
  const firstEntryIndex = lines.findIndex(isSingleEntryHeading);
  if (firstEntryIndex >= 0) {
    const before = lines.slice(0, firstEntryIndex);
    const after = lines.slice(firstEntryIndex);
    while (before.length > 0 && before[before.length - 1] === "") before.pop();
    return squeezeBlankLines([...before, "", entry, "", ...after].join("\n"));
  }
  return `${cleanContent}

${entry}
`;
}
function sortSingleNoteContentNewestFirst(content) {
  const lines = content.split("\n");
  const firstEntryIndex = lines.findIndex(isSingleEntryHeading);
  if (firstEntryIndex < 0) return content;
  const leading = lines.slice(0, firstEntryIndex).join("\n").replace(/\s+$/g, "");
  const thoughts = extractSingleNoteThoughts(content);
  if (thoughts.some((thought) => !isTimestampLikeHeading(thought.time))) return content;
  const body = thoughts.map((thought) => thought.source).join("\n\n");
  return leading ? `${leading}

${body}
` : `${body}
`;
}
function replaceSingleNoteThought(content, target, newBody) {
  const lines = content.split("\n");
  const { startLine, endLine } = findSingleNoteThoughtRange(content, target);
  const replacement = buildSingleNoteEntry(newBody, target.time).split("\n");
  lines.splice(startLine, endLine - startLine + 1, ...replacement);
  return squeezeBlankLines(lines.join("\n"));
}
function deleteSingleNoteThought(content, target) {
  const lines = content.split("\n");
  const { startLine, endLine } = findSingleNoteThoughtRange(content, target);
  let deleteEnd = endLine;
  while (lines[deleteEnd + 1] === "") deleteEnd++;
  lines.splice(startLine, deleteEnd - startLine + 1);
  return squeezeBlankLines(lines.join("\n"));
}
var ProjectNoteNameModal = class extends import_obsidian.Modal {
  constructor(app, onSubmit) {
    super(app);
    this.submitted = false;
    this.value = "";
    this.onSubmit = onSubmit;
  }
  onOpen() {
    this.setTitle("\u65B0\u5EFA\u9879\u76EE\u7B14\u8BB0");
    let textInputEl = null;
    const submit = () => {
      const trimmedValue = this.value.trim();
      if (!trimmedValue) {
        new import_obsidian.Notice("\u8BF7\u8F93\u5165\u7B14\u8BB0\u540D\u79F0");
        textInputEl?.focus();
        return;
      }
      this.submitted = true;
      this.onSubmit(trimmedValue);
      this.close();
    };
    new import_obsidian.Setting(this.contentEl).setName("\u7B14\u8BB0\u540D\u79F0").setDesc("\u521B\u5EFA\u540E\u4F1A\u4FDD\u5B58\u5230\u5F53\u524D\u9879\u76EE\u95EA\u5FF5\u6587\u4EF6\u5939\uFF0C\u5E76\u81EA\u52A8\u5207\u6362\u4E3A\u5199\u5165\u76EE\u6807\u3002").addText((text) => {
      text.setPlaceholder("\u4F8B\u5982\uFF1A\u8BFE\u7A0B\u601D\u8003").onChange((value) => {
        this.value = value;
      });
      textInputEl = text.inputEl;
      text.inputEl.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          submit();
        }
      });
      window.setTimeout(() => text.inputEl.focus(), 30);
    });
    new import_obsidian.Setting(this.contentEl).addButton((button) => {
      button.setButtonText("\u53D6\u6D88").onClick(() => this.close());
    }).addButton((button) => {
      button.setButtonText("\u521B\u5EFA").setCta().onClick(() => submit());
    });
  }
  onClose() {
    this.contentEl.empty();
    if (!this.submitted) this.onSubmit("");
  }
};
var ProjectNoteSelectModal = class extends import_obsidian.Modal {
  constructor(app, files, currentPath, onSelect) {
    super(app);
    this.files = files;
    this.currentPath = currentPath;
    this.onSelect = onSelect;
  }
  onOpen() {
    this.setTitle("\u9009\u62E9\u5199\u5165\u7B14\u8BB0");
    const listEl = this.contentEl.createDiv({ cls: "act-capture-note-select" });
    if (this.files.length === 0) {
      listEl.createDiv({
        cls: "act-capture-note-select__empty",
        text: "\u9879\u76EE\u95EA\u5FF5\u6587\u4EF6\u5939\u91CC\u8FD8\u6CA1\u6709\u53EF\u9009\u7B14\u8BB0\u3002"
      });
      return;
    }
    for (const file of this.files) {
      const button = listEl.createEl("button", {
        cls: `act-capture-note-select__item ${file.path === this.currentPath ? "is-active" : ""}`,
        attr: { type: "button" }
      });
      button.createSpan({ cls: "act-capture-note-select__name", text: file.basename });
      button.createSpan({ cls: "act-capture-note-select__path", text: file.path });
      if (file.path === this.currentPath) {
        button.createSpan({ cls: "act-capture-note-select__current", text: "\u5F53\u524D" });
      }
      button.addEventListener("click", () => {
        void this.onSelect(file);
        this.close();
      });
    }
  }
  onClose() {
    this.contentEl.empty();
  }
};
var DailyCaptureView = class extends import_obsidian.ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.inputEl = null;
    this.currentProjectLabelEl = null;
    this.previewEl = null;
    this.footerEl = null;
    this.draftSaveTimer = null;
    this.previewLoadTimer = null;
    this.lastSelectionStart = 0;
    this.lastSelectionEnd = 0;
    this.visibleLimit = PAGE_SIZE;
    this.plugin = plugin;
  }
  getViewType() {
    return CAPTURE_VIEW_TYPE;
  }
  getDisplayText() {
    return "ACT \u95EA\u5FF5\u7C3F";
  }
  getIcon() {
    return "message-square-plus";
  }
  async onOpen() {
    this.clearPreviewLoadTimer();
    const root = this.containerEl.children[1];
    root.empty();
    root.addClass("act-capture");
    if (!this.app.workspace.layoutReady) {
      window.setTimeout(() => this.buildUI(root), 0);
      return;
    }
    this.buildUI(root);
  }
  buildUI(root) {
    const composer = root.createDiv({ cls: "act-capture__composer" });
    const topbar = composer.createDiv({ cls: "act-capture__topbar" });
    const topbarMain = topbar.createDiv({ cls: "act-capture__topbar-main" });
    const topbarActions = topbar.createDiv({ cls: "act-capture__topbar-actions" });
    if (this.plugin.settings.storageMode === "single") {
      const selectButton = topbarActions.createEl("button", {
        cls: "act-capture__secondary act-capture__compact-action act-capture__select-note",
        text: "\u9009\u62E9",
        attr: {
          type: "button",
          "aria-label": "\u9009\u62E9\u5199\u5165\u7B14\u8BB0"
        }
      });
      (0, import_obsidian.setTooltip)(selectButton, "\u9009\u62E9\u5199\u5165\u7B14\u8BB0");
      selectButton.addEventListener("click", () => {
        this.openProjectNoteSelector();
      });
      const newNoteButton = topbarActions.createEl("button", {
        cls: "act-capture__secondary act-capture__compact-action act-capture__new-note",
        text: "\u65B0\u5EFA"
      });
      newNoteButton.addEventListener("click", () => {
        void this.createProjectNote();
      });
    }
    const fullscreenButton = topbarActions.createEl("button", {
      cls: "act-capture__secondary act-capture__compact-action act-capture__focus-toggle",
      text: "\u805A\u7126"
    });
    fullscreenButton.addEventListener("click", () => {
      this.toggleMainFullscreen(composer, fullscreenButton);
    });
    const saveButton = topbarActions.createEl("button", {
      cls: "act-capture__primary act-capture__topbar-save",
      text: "\u4FDD\u5B58 \u2192"
    });
    saveButton.addEventListener("click", () => {
      void this.saveInput();
    });
    this.createProjectNoteStatus(topbarMain);
    const editor = composer.createDiv({ cls: "act-capture__editor" });
    const editorHeader = editor.createDiv({ cls: "act-capture__editor-header" });
    editorHeader.createSpan({ cls: "act-capture__editor-dot" });
    editorHeader.createSpan({ cls: "act-capture__editor-time", text: formatEditorDateLabel(/* @__PURE__ */ new Date()) });
    const openNoteButton = editorHeader.createEl("button", {
      cls: "act-capture__editor-menu",
      text: "\u22EF",
      attr: {
        type: "button",
        "aria-label": "\u6253\u5F00\u5F53\u524D\u5199\u5165\u7B14\u8BB0"
      }
    });
    (0, import_obsidian.setTooltip)(openNoteButton, "\u6253\u5F00\u5F53\u524D\u5199\u5165\u7B14\u8BB0");
    openNoteButton.addEventListener("click", () => {
      void this.plugin.openCaptureNote();
    });
    this.inputEl = editor.createEl("textarea", {
      cls: "act-capture__input",
      attr: {
        placeholder: "\u4F60\u73B0\u5728\u5728\u60F3\u4EC0\u4E48\uFF1F",
        rows: "7"
      }
    });
    this.inputEl.value = this.plugin.settings.draftText;
    const editorFooter = editor.createDiv({ cls: "act-capture__editor-footer" });
    const toolbar = editorFooter.createDiv({ cls: "act-capture__toolbar" });
    this.createEditorToolButton(toolbar, "\u6807\u9898", "heading", "#", () => this.insertAtCursor("#"));
    this.createEditorToolButton(toolbar, "\u52A0\u7C97", "bold", "B", () => this.wrapSelection("**", "**", "\u52A0\u7C97\u6587\u5B57"));
    this.createEditorToolButton(toolbar, "\u9879\u76EE\u7B26\u53F7", "list", null, () => this.insertBullet());
    this.createEditorToolButton(toolbar, "\u6DFB\u52A0\u9644\u4EF6", "paperclip", null, () => {
      void this.pickAttachment();
    });
    this.inputEl.addEventListener("keydown", (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
        event.preventDefault();
        void this.saveInput();
        return;
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "b") {
        event.preventDefault();
        this.wrapSelection("**", "**", "\u52A0\u7C97\u6587\u5B57");
        return;
      }
      if (event.key === "Escape" && composer.hasClass("is-focus-editor")) {
        event.preventDefault();
        this.setMainFullscreen(composer, fullscreenButton, false);
        return;
      }
      this.handleListKeydown(event);
    });
    this.inputEl.addEventListener("input", () => {
      this.rememberInputSelection();
      this.queueDraftSave();
    });
    this.inputEl.addEventListener("select", () => {
      this.rememberInputSelection();
    });
    this.inputEl.addEventListener("keyup", () => {
      this.rememberInputSelection();
    });
    this.inputEl.addEventListener("mouseup", () => {
      this.rememberInputSelection();
    });
    this.inputEl.addEventListener("touchend", () => {
      window.setTimeout(() => this.rememberInputSelection(), 0);
    });
    this.inputEl.addEventListener("focus", () => {
      this.rememberInputSelection();
      this.setKeyboardMode(root, true);
    });
    this.inputEl.addEventListener("blur", () => {
      this.setKeyboardMode(root, false);
      void this.flushDraft();
    });
    const preview = root.createDiv({ cls: "act-capture__preview" });
    const sectionTitle = this.plugin.settings.storageMode === "single" ? "\u6700\u8FD1\u7684\u95EA\u5FF5" : "\u4ECA\u5929\u7684\u95EA\u5FF5";
    preview.createDiv({ cls: "act-capture__section-title", text: sectionTitle });
    this.previewEl = preview.createDiv({ cls: "act-capture__list" });
    this.footerEl = preview.createDiv({ cls: "act-capture__footer" });
    this.previewEl.createDiv({
      cls: "act-capture__empty",
      text: "\u6B63\u5728\u8F7D\u5165\u6700\u8FD1\u95EA\u5FF5..."
    });
    this.schedulePreviewLoad();
    window.setTimeout(
      () => this.inputEl?.focus(),
      isMobileRuntime() ? MOBILE_AUTO_FOCUS_DELAY_MS : DESKTOP_AUTO_FOCUS_DELAY_MS
    );
  }
  createProjectNoteStatus(container) {
    if (this.plugin.settings.storageMode !== "single") return;
    this.currentProjectLabelEl = container.createDiv({ cls: "act-capture__current-note" });
    this.updateCurrentProjectLabel();
  }
  updateCurrentProjectLabel() {
    if (!this.currentProjectLabelEl) return;
    this.currentProjectLabelEl.setText(`\u5199\u5165\uFF1A${this.plugin.getCaptureDisplayName(/* @__PURE__ */ new Date())}`);
  }
  openProjectNoteSelector() {
    const files = this.plugin.getProjectNoteFiles();
    const currentPath = this.plugin.getSingleCapturePath();
    new ProjectNoteSelectModal(this.app, files, currentPath, async (file) => {
      await this.plugin.setSelectedProjectNotePath(file.path);
      this.updateCurrentProjectLabel();
      this.visibleLimit = PAGE_SIZE;
      await this.refreshPreview();
      this.inputEl?.focus();
    }).open();
  }
  async createProjectNote() {
    new ProjectNoteNameModal(this.app, (name) => {
      if (!name) return;
      void this.finishCreatingProjectNote(name);
    }).open();
  }
  async finishCreatingProjectNote(name) {
    const file = await this.plugin.createProjectNote(name);
    if (!file) return;
    await this.plugin.setSelectedProjectNotePath(file.path);
    this.updateCurrentProjectLabel();
    this.visibleLimit = PAGE_SIZE;
    await this.refreshPreview();
    this.inputEl?.focus();
    new import_obsidian.Notice(`\u5DF2\u65B0\u5EFA\u9879\u76EE\u7B14\u8BB0\uFF1A${file.basename}`);
  }
  createEditorToolButton(container, tooltip, icon, text, onClick) {
    const button = container.createEl("button", {
      cls: "act-capture__tool-button",
      attr: {
        type: "button",
        "aria-label": tooltip
      }
    });
    if (text) {
      button.setText(text);
    } else {
      (0, import_obsidian.setIcon)(button, icon);
    }
    (0, import_obsidian.setTooltip)(button, tooltip);
    let handledByPointer = false;
    button.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      this.restoreInputSelection();
    });
    button.addEventListener("pointerup", (event) => {
      event.preventDefault();
      event.stopPropagation();
      handledByPointer = true;
      this.restoreInputSelection();
      onClick();
      window.setTimeout(() => {
        handledByPointer = false;
      }, 0);
    });
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (handledByPointer) return;
      this.restoreInputSelection();
      onClick();
    });
    return button;
  }
  setKeyboardMode(root, active) {
    if (!isMobileRuntime()) return;
    root.toggleClass("is-keyboard-active", active);
    if (active) {
      window.setTimeout(() => {
        this.inputEl?.closest(".act-capture__editor")?.scrollIntoView({
          block: "start",
          behavior: "smooth"
        });
      }, 80);
    }
  }
  rememberInputSelection() {
    if (!this.inputEl) return;
    this.lastSelectionStart = this.inputEl.selectionStart ?? this.inputEl.value.length;
    this.lastSelectionEnd = this.inputEl.selectionEnd ?? this.lastSelectionStart;
  }
  restoreInputSelection() {
    if (!this.inputEl) return;
    const valueLength = this.inputEl.value.length;
    const start = Math.min(this.lastSelectionStart, valueLength);
    const end = Math.min(this.lastSelectionEnd, valueLength);
    this.inputEl.focus({ preventScroll: true });
    this.inputEl.setSelectionRange(start, end);
  }
  getInputSelection() {
    if (!this.inputEl) return { start: 0, end: 0 };
    if (document.activeElement === this.inputEl) {
      this.rememberInputSelection();
    } else {
      this.restoreInputSelection();
    }
    return {
      start: this.lastSelectionStart,
      end: this.lastSelectionEnd
    };
  }
  insertAtCursor(text) {
    if (!this.inputEl) return;
    const { start, end } = this.getInputSelection();
    this.inputEl.setRangeText(text, start, end, "end");
    this.inputEl.dispatchEvent(new Event("input", { bubbles: true }));
    this.restoreInputSelection();
    this.queueDraftSave();
  }
  wrapSelection(prefix, suffix, placeholder) {
    if (!this.inputEl) return;
    const { start, end } = this.getInputSelection();
    const selectedText = this.inputEl.value.slice(start, end) || placeholder;
    const replacement = `${prefix}${selectedText}${suffix}`;
    this.inputEl.setRangeText(replacement, start, end, "select");
    this.inputEl.selectionStart = start + prefix.length;
    this.inputEl.selectionEnd = start + prefix.length + selectedText.length;
    this.inputEl.dispatchEvent(new Event("input", { bubbles: true }));
    this.rememberInputSelection();
    this.restoreInputSelection();
    this.queueDraftSave();
  }
  insertLinePrefix(prefix) {
    if (!this.inputEl) return;
    const { start, end } = this.getInputSelection();
    const value = this.inputEl.value;
    const lineStart = value.lastIndexOf("\n", Math.max(start - 1, 0)) + 1;
    const selectedText = value.slice(start, end);
    if (selectedText.includes("\n")) {
      const replacement = selectedText.split("\n").map((line) => line.trim() ? `${prefix}${line}` : line).join("\n");
      this.inputEl.setRangeText(replacement, start, end, "end");
    } else {
      this.inputEl.setRangeText(prefix, lineStart, lineStart, "end");
    }
    this.inputEl.dispatchEvent(new Event("input", { bubbles: true }));
    this.restoreInputSelection();
    this.queueDraftSave();
  }
  insertBullet() {
    if (!this.inputEl) return;
    const { start, end } = this.getInputSelection();
    const selectedText = this.inputEl.value.slice(start, end);
    if (selectedText.includes("\n")) {
      const bulletText = selectedText.split("\n").map((line) => line.trim() ? `- ${line}` : line).join("\n");
      this.inputEl.setRangeText(bulletText, start, end, "end");
    } else {
      const lineStart = this.inputEl.value.lastIndexOf("\n", Math.max(start - 1, 0)) + 1;
      const beforeCursor = this.inputEl.value.slice(lineStart, start);
      const insertText = beforeCursor.trim().length === 0 ? "- " : "\n- ";
      this.inputEl.setRangeText(insertText, start, end, "end");
    }
    this.inputEl.dispatchEvent(new Event("input", { bubbles: true }));
    this.restoreInputSelection();
    this.queueDraftSave();
  }
  insertTask() {
    if (!this.inputEl) return;
    const { start, end } = this.getInputSelection();
    const selectedText = this.inputEl.value.slice(start, end);
    if (selectedText.includes("\n")) {
      const taskText = selectedText.split("\n").map((line) => line.trim() ? `- [ ] ${line}` : line).join("\n");
      this.inputEl.setRangeText(taskText, start, end, "end");
    } else {
      const lineStart = this.inputEl.value.lastIndexOf("\n", Math.max(start - 1, 0)) + 1;
      const beforeCursor = this.inputEl.value.slice(lineStart, start);
      const insertText = beforeCursor.trim().length === 0 ? "- [ ] " : "\n- [ ] ";
      this.inputEl.setRangeText(insertText, start, end, "end");
    }
    this.inputEl.dispatchEvent(new Event("input", { bubbles: true }));
    this.restoreInputSelection();
    this.queueDraftSave();
  }
  insertMarkdownLink() {
    if (!this.inputEl) return;
    const { start, end } = this.getInputSelection();
    const selectedText = this.inputEl.value.slice(start, end) || "\u94FE\u63A5\u6587\u5B57";
    const replacement = `[${selectedText}](https://)`;
    this.inputEl.setRangeText(replacement, start, end, "select");
    const urlStart = start + selectedText.length + 3;
    this.inputEl.selectionStart = urlStart;
    this.inputEl.selectionEnd = urlStart + "https://".length;
    this.inputEl.dispatchEvent(new Event("input", { bubbles: true }));
    this.rememberInputSelection();
    this.restoreInputSelection();
    this.queueDraftSave();
  }
  handleListKeydown(event) {
    if (!this.inputEl) return;
    const cursor = this.inputEl.selectionStart ?? this.inputEl.value.length;
    const lineStart = this.inputEl.value.lastIndexOf("\n", Math.max(cursor - 1, 0)) + 1;
    const lineBeforeCursor = this.inputEl.value.slice(lineStart, cursor);
    if (event.key === "Enter") {
      const bulletMatch = lineBeforeCursor.match(/^(\s*)-\s(?:\[( |x|X)\]\s)?(.*)$/);
      if (!bulletMatch) return;
      event.preventDefault();
      if (bulletMatch[3].trim().length === 0) {
        this.inputEl.setRangeText("\n", lineStart, cursor, "end");
      } else {
        const marker = bulletMatch[2] === void 0 ? "- " : "- [ ] ";
        this.inputEl.setRangeText(`
${bulletMatch[1]}${marker}`, cursor, cursor, "end");
      }
      this.inputEl.dispatchEvent(new Event("input", { bubbles: true }));
      this.queueDraftSave();
      return;
    }
    if (event.key === "Tab") {
      const lineEnd = this.inputEl.value.indexOf("\n", cursor);
      const currentLine = this.inputEl.value.slice(lineStart, lineEnd === -1 ? void 0 : lineEnd);
      if (!/^\s*-\s/.test(currentLine)) return;
      event.preventDefault();
      if (event.shiftKey) {
        const removeCount = this.inputEl.value.slice(lineStart, lineStart + 2) === "  " ? 2 : 0;
        if (removeCount > 0) this.inputEl.setRangeText("", lineStart, lineStart + removeCount, "end");
      } else {
        this.inputEl.setRangeText("  ", lineStart, lineStart, "end");
      }
      this.inputEl.dispatchEvent(new Event("input", { bubbles: true }));
      this.queueDraftSave();
    }
  }
  async pickAttachment() {
    if (!this.inputEl) return;
    const picker = document.createElement("input");
    picker.type = "file";
    picker.multiple = true;
    picker.addEventListener("change", async () => {
      const files = Array.from(picker.files ?? []);
      if (files.length === 0) return;
      const embeds = [];
      for (const file of files) {
        const savedFile = await this.plugin.importAttachment(file);
        embeds.push(buildAttachmentEmbed(savedFile));
      }
      this.insertAtCursor(embeds.join("\n"));
      new import_obsidian.Notice(files.length === 1 ? "\u9644\u4EF6\u5DF2\u63D2\u5165" : `\u5DF2\u63D2\u5165 ${files.length} \u4E2A\u9644\u4EF6`);
    });
    picker.click();
  }
  toggleMainFullscreen(composer, button) {
    this.setMainFullscreen(composer, button, !composer.hasClass("is-focus-editor"));
  }
  setMainFullscreen(composer, button, expanded) {
    const root = composer.closest(".act-capture");
    composer.toggleClass("is-focus-editor", expanded);
    root?.toggleClass("is-focus-mode", expanded);
    button.setText(expanded ? "\u9000\u51FA" : "\u805A\u7126");
    if (expanded) {
      window.setTimeout(() => this.inputEl?.focus(), 30);
    } else {
      this.inputEl?.blur();
    }
  }
  async onClose() {
    this.clearPreviewLoadTimer();
    await this.flushDraft();
  }
  async rebuildUI() {
    await this.flushDraft();
    const root = this.containerEl.children[1];
    root.empty();
    root.addClass("act-capture");
    this.buildUI(root);
  }
  async saveInput() {
    const value = this.inputEl?.value.trim() ?? "";
    if (!value) {
      new import_obsidian.Notice("\u5148\u5199\u4E00\u70B9\u5185\u5BB9");
      this.inputEl?.focus();
      return;
    }
    await this.plugin.saveThought(value);
    if (this.inputEl) this.inputEl.value = "";
    await this.plugin.saveDraft("");
    this.visibleLimit = PAGE_SIZE;
    await this.refreshPreview();
    this.inputEl?.focus();
    new import_obsidian.Notice("\u4FDD\u5B58\u6210\u529F");
  }
  queueDraftSave() {
    if (this.draftSaveTimer !== null) window.clearTimeout(this.draftSaveTimer);
    this.draftSaveTimer = window.setTimeout(() => {
      this.draftSaveTimer = null;
      void this.flushDraft();
    }, 300);
  }
  async flushDraft() {
    if (this.draftSaveTimer !== null) {
      window.clearTimeout(this.draftSaveTimer);
      this.draftSaveTimer = null;
    }
    await this.plugin.saveDraft(this.inputEl?.value ?? "");
  }
  schedulePreviewLoad() {
    this.clearPreviewLoadTimer();
    this.previewLoadTimer = window.setTimeout(() => {
      this.previewLoadTimer = null;
      void this.refreshPreview();
    }, isMobileRuntime() ? MOBILE_PREVIEW_LOAD_DELAY_MS : DESKTOP_PREVIEW_LOAD_DELAY_MS);
  }
  clearPreviewLoadTimer() {
    if (this.previewLoadTimer === null) return;
    window.clearTimeout(this.previewLoadTimer);
    this.previewLoadTimer = null;
  }
  async refreshPreview() {
    if (!this.previewEl) return;
    this.previewEl.empty();
    this.footerEl?.empty();
    const file = await this.plugin.getCaptureFile(false);
    if (!file) {
      this.previewEl.createDiv({
        cls: "act-capture__empty",
        text: "\u8FD8\u6CA1\u6709\u76EE\u6807\u7B14\u8BB0\uFF0C\u4FDD\u5B58\u7B2C\u4E00\u6761\u95EA\u5FF5\u65F6\u4F1A\u81EA\u52A8\u521B\u5EFA\u3002"
      });
      return;
    }
    const content = await this.app.vault.cachedRead(file);
    const thoughts = this.plugin.extractPreviewThoughts(content, MAX_PREVIEW_LIMIT);
    if (thoughts.length === 0) {
      this.previewEl.createDiv({
        cls: "act-capture__empty",
        text: "\u4ECA\u5929\u8FD8\u6CA1\u6709\u95EA\u5FF5\u3002"
      });
      return;
    }
    const cappedThoughts = thoughts.slice(0, MAX_PREVIEW_LIMIT);
    const visibleThoughts = cappedThoughts.slice(0, this.visibleLimit);
    for (const thought of visibleThoughts) {
      await this.renderThought(file, thought);
    }
    if (this.footerEl) {
      const shown = Math.min(visibleThoughts.length, MAX_PREVIEW_LIMIT);
      const total = Math.min(cappedThoughts.length, MAX_PREVIEW_LIMIT);
      this.footerEl.createSpan({
        cls: "act-capture__count",
        text: `\u5DF2\u663E\u793A ${shown}/${total}`
      });
      if (shown < total) {
        const moreButton = this.footerEl.createEl("button", {
          cls: "act-capture__secondary act-capture__more",
          text: "\u5237\u65B0\u66F4\u591A"
        });
        moreButton.addEventListener("click", () => {
          this.visibleLimit = Math.min(this.visibleLimit + PAGE_SIZE, MAX_PREVIEW_LIMIT);
          void this.refreshPreview();
        });
      }
    }
  }
  async renderThought(file, thought) {
    if (!this.previewEl) return;
    const item = this.previewEl.createDiv({ cls: "act-capture__item" });
    const contentEl = item.createDiv({ cls: "act-capture__item-content" });
    await import_obsidian.MarkdownRenderer.render(this.app, thought.source, contentEl, file.path, this);
    const actions = item.createDiv({ cls: "act-capture__item-actions" });
    const openButton = actions.createEl("button", {
      cls: "act-capture__item-button",
      text: "\u8DF3\u8F6C"
    });
    openButton.addEventListener("click", () => {
      void this.plugin.openThought(thought);
    });
    const editButton = actions.createEl("button", {
      cls: "act-capture__item-button",
      text: "\u7F16\u8F91"
    });
    editButton.addEventListener("click", () => {
      this.renderInlineEditor(item, thought);
    });
    const deleteButton = actions.createEl("button", {
      cls: "act-capture__item-button act-capture__item-button--danger",
      text: "\u5220\u9664"
    });
    deleteButton.addEventListener("click", async () => {
      if (!window.confirm("\u5220\u9664\u8FD9\u6761\u95EA\u5FF5\uFF1F")) return;
      await this.plugin.deleteThought(thought);
      await this.refreshPreview();
      new import_obsidian.Notice("\u95EA\u5FF5\u5DF2\u5220\u9664");
    });
  }
  renderInlineEditor(item, thought) {
    item.empty();
    const editor = item.createEl("textarea", {
      cls: "act-capture__edit-input",
      attr: {
        rows: "5"
      }
    });
    editor.value = thought.body;
    const actions = item.createDiv({ cls: "act-capture__edit-actions" });
    const cancelButton = actions.createEl("button", {
      cls: "act-capture__item-button",
      text: "\u53D6\u6D88"
    });
    cancelButton.addEventListener("click", () => {
      void this.refreshPreview();
    });
    const fullscreenButton = actions.createEl("button", {
      cls: "act-capture__item-button",
      text: "\u5168\u5C4F"
    });
    fullscreenButton.addEventListener("click", () => {
      const expanded = !item.hasClass("is-fullscreen-editor");
      item.toggleClass("is-fullscreen-editor", expanded);
      fullscreenButton.setText(expanded ? "\u7F29\u5C0F" : "\u5168\u5C4F");
      window.setTimeout(() => editor.focus(), 30);
    });
    editor.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && item.hasClass("is-fullscreen-editor")) {
        event.preventDefault();
        item.removeClass("is-fullscreen-editor");
        fullscreenButton.setText("\u5168\u5C4F");
      }
    });
    const saveButton = actions.createEl("button", {
      cls: "act-capture__item-button act-capture__item-button--primary",
      text: "\u4FDD\u5B58"
    });
    saveButton.addEventListener("click", async () => {
      const value = editor.value.trim();
      if (!value) {
        new import_obsidian.Notice("\u5185\u5BB9\u4E0D\u80FD\u4E3A\u7A7A");
        editor.focus();
        return;
      }
      await this.plugin.updateThought(thought, value);
      await this.refreshPreview();
      new import_obsidian.Notice("\u95EA\u5FF5\u5DF2\u66F4\u65B0");
    });
    window.setTimeout(() => editor.focus(), 60);
  }
};
var ActCaptureBridge = class {
  constructor(host) {
    this.host = host;
    this.app = host.app;
    this.updateCheckTimes = [];
  }
  get settings() {
    return this.host.settings.capture;
  }
  get manifest() {
    return this.host.manifest;
  }
  registerView(type, cb) {
    return this.host.registerView(type, cb);
  }
  addCommand(cmd) {
    return this.host.addCommand(cmd);
  }
  addSettingTab(tab) {
    return this.host.addSettingTab(tab);
  }
  getUpdateRepo() {
    if (this.host && typeof this.host.getUpdateRepo === "function") {
      return this.host.getUpdateRepo();
    }
    return UPDATE_REPO;
  }
  async initCapture() {
    this.registerView(CAPTURE_VIEW_TYPE, (leaf) => new DailyCaptureView(leaf, this));
    this.addCommand({
      id: "act-capture-open",
      name: "\u6253\u5F00\u95EA\u5FF5\u7C3F",
      callback: () => {
        void this.activateView();
      }
    });
    this.addCommand({
      id: "open-today-daily-note",
      name: "\u6253\u5F00\u95EA\u5FF5\u4FDD\u5B58\u7B14\u8BB0",
      callback: () => {
        void this.openCaptureNote();
      }
    });
    this.app.workspace.onLayoutReady(() => {
      if (this.shouldOpenOnStartup()) {
        const delay = isMobileRuntime() ? MOBILE_STARTUP_OPEN_DELAY_MS : DESKTOP_STARTUP_OPEN_DELAY_MS;
        window.setTimeout(() => void this.activateView(), delay);
      }
    });
  }
  async activateView() {
    const existing = this.app.workspace.getLeavesOfType(CAPTURE_VIEW_TYPE);
    if (existing.length > 0) {
      this.app.workspace.revealLeaf(existing[0]);
      return;
    }
    const leaf = this.app.workspace.getLeaf(false);
    await leaf.setViewState({ type: CAPTURE_VIEW_TYPE, active: true });
    this.app.workspace.revealLeaf(leaf);
  }
  shouldOpenOnStartup() {
    if (isMobileRuntime()) return this.settings.openOnMobileStartup;
    return this.settings.openOnDesktopStartup;
  }
  async saveThought(text) {
    const file = await this.getCaptureFile(true);
    if (!file) throw new Error("Capture note was not created.");
    if (this.settings.storageMode === "single") {
      const entry2 = buildSingleNoteEntry(text, this.getSingleEntryHeading(/* @__PURE__ */ new Date()));
      await this.app.vault.process(file, (content) => sortSingleNoteContentNewestFirst(insertSingleNoteThought(content, entry2)));
      await this.syncSingleThoughtToDaily(text);
      return;
    }
    const entry = buildEntry(text, /* @__PURE__ */ new Date());
    await this.app.vault.process(file, (content) => insertThought(content, entry, this.getThoughtHeading()));
  }
  async updateThought(thought, text) {
    const file = await this.getCaptureFile(false);
    if (!file) throw new Error("Capture note was not found.");
    if (this.settings.storageMode === "single") {
      await this.app.vault.process(file, (content) => replaceSingleNoteThought(content, thought, text));
      return;
    }
    await this.app.vault.process(file, (content) => replaceThought(content, thought, text, this.getThoughtHeading()));
  }
  async deleteThought(thought) {
    const file = await this.getCaptureFile(false);
    if (!file) throw new Error("Capture note was not found.");
    if (this.settings.storageMode === "single") {
      await this.app.vault.process(file, (content) => deleteSingleNoteThought(content, thought));
      return;
    }
    await this.app.vault.process(file, (content) => deleteThought(content, thought, this.getThoughtHeading()));
  }
  async openCaptureNote() {
    const file = await this.getCaptureFile(true);
    if (!file) throw new Error("Capture note was not created.");
    await this.sortSingleNoteIfNeeded(file);
    const leaf = this.getOrCreateLeafForFile(file);
    await leaf.openFile(file);
    this.app.workspace.setActiveLeaf(leaf, { focus: true });
  }
  async openThought(thought) {
    const file = await this.getCaptureFile(false);
    if (!file) throw new Error("Capture note was not found.");
    let targetLine = thought.startLine;
    const sortedContent = await this.sortSingleNoteIfNeeded(file);
    if (sortedContent) {
      const freshThought = extractSingleNoteThoughts(sortedContent).find((entry) => entry.source === thought.source);
      if (freshThought) targetLine = freshThought.startLine;
    }
    const leaf = this.getOrCreateLeafForFile(file);
    await leaf.openFile(file, {
      active: true,
      eState: { line: targetLine }
    });
    this.app.workspace.setActiveLeaf(leaf, { focus: true });
  }
  getOrCreateLeafForFile(file) {
    let existingLeaf = null;
    this.app.workspace.iterateAllLeaves((leaf) => {
      if (!existingLeaf && leaf.view instanceof import_obsidian.MarkdownView && leaf.view.file?.path === file.path) {
        existingLeaf = leaf;
      }
    });
    return existingLeaf ?? this.app.workspace.getLeaf("split", "vertical");
  }
  async sortSingleNoteIfNeeded(file) {
    if (this.settings.storageMode !== "single") return null;
    const content = await this.app.vault.read(file);
    const sorted = sortSingleNoteContentNewestFirst(content);
    if (sorted !== content) await this.app.vault.modify(file, sorted);
    return sorted;
  }
  async syncSingleThoughtToDaily(text) {
    const now = /* @__PURE__ */ new Date();
    const dailyPath = this.getCurrentLogPath(now);
    if (!dailyPath) return;
    const existing = this.app.vault.getAbstractFileByPath(dailyPath);
    let dailyFile = existing instanceof import_obsidian.TFile ? existing : null;
    if (!dailyFile) {
      const parentPath = getParentFolderPath(dailyPath);
      if (parentPath) await this.ensureParentFolder(dailyPath);
      const logSettings = this.getActiveLogSettings("daily");
      const template = await this.readLogTemplate(logSettings.template);
      const fallback = `# ${formatLogFileName(logSettings.format, now, CAPTURE_DEFAULT_SETTINGS.dailyFileNameFormat).replace(/\.md$/i, "")}

## ${this.getThoughtHeading()}

`;
      dailyFile = await this.app.vault.create(dailyPath, template ?? fallback);
    }
    const heading = this.getThoughtHeading();
    const anchor = this.getSingleEntryHeading(now).replace(/\s+/g, " ");
    const thoughtPath = this.getSingleCapturePath();
    const displayName = thoughtPath.split("/").pop()?.replace(/\.md$/i, "") || "每日闪念";
    const link = `- [[${displayName}#${anchor}]]`;
    await this.app.vault.process(dailyFile, (content) => insertThoughtLink(content, link, heading));
  }
  getLogConfigSource(period) {
    return period === "daily" ? this.settings.dailyConfigSource : this.settings.weeklyConfigSource;
  }
  getCustomLogSettings(period) {
    if (period === "weekly") {
      return {
        folder: normalizeFolderPath(this.settings.weeklyFolder),
        format: this.settings.weeklyFileNameFormat.trim() || CAPTURE_DEFAULT_SETTINGS.weeklyFileNameFormat,
        template: this.settings.weeklyTemplatePath.trim()
      };
    }
    return {
      folder: normalizeFolderPath(this.settings.dailyFolder),
      format: this.settings.dailyFileNameFormat.trim() || CAPTURE_DEFAULT_SETTINGS.dailyFileNameFormat,
      template: this.settings.dailyTemplatePath.trim()
    };
  }
  getObsidianLogSettings(period) {
    const appWithPlugins = this.app;
    if (period === "daily") {
      const dailyPlugin = appWithPlugins.internalPlugins?.getPluginById?.("daily-notes") ?? appWithPlugins.internalPlugins?.plugins?.["daily-notes"];
      const options = dailyPlugin?.instance?.options;
      if (!options) return null;
      return {
        folder: normalizeFolderPath(options.folder ?? ""),
        format: options.format?.trim() || CAPTURE_DEFAULT_SETTINGS.dailyFileNameFormat,
        template: options.template?.trim() || ""
      };
    }
    const periodicNotes = appWithPlugins.plugins?.getPlugin?.("periodic-notes");
    const weekly = periodicNotes?.settings?.weekly;
    if (weekly) {
      return {
        folder: normalizeFolderPath(weekly.folder ?? ""),
        format: weekly.format?.trim() || CAPTURE_DEFAULT_SETTINGS.weeklyFileNameFormat,
        template: weekly.template?.trim() || ""
      };
    }
    const calendar = appWithPlugins.plugins?.getPlugin?.("calendar")?.options;
    if (!calendar) return null;
    return {
      folder: normalizeFolderPath(calendar.weeklyNoteFolder ?? ""),
      format: calendar.weeklyNoteFormat?.trim() || CAPTURE_DEFAULT_SETTINGS.weeklyFileNameFormat,
      template: calendar.weeklyNoteTemplate?.trim() || ""
    };
  }
  getActiveLogSettings(period) {
    if (this.getLogConfigSource(period) === "obsidian") {
      return this.getObsidianLogSettings(period) ?? this.getCustomLogSettings(period);
    }
    return this.getCustomLogSettings(period);
  }
  getLogSettingsSourceName(period) {
    if (period === "daily") return "Obsidian \u6838\u5FC3\u300C\u6BCF\u65E5\u7B14\u8BB0\u300D";
    return "Periodic Notes\u300C\u6BCF\u5468\u7B14\u8BB0\u300D\u6216 Calendar\u300C\u6BCF\u5468\u7B14\u8BB0\u300D";
  }
  async getCaptureFile(createIfMissing) {
    const path = this.getCapturePath(/* @__PURE__ */ new Date());
    const existing = this.app.vault.getAbstractFileByPath(path);
    if (existing instanceof import_obsidian.TFile) return existing;
    if (!createIfMissing) return null;
    await this.ensureParentFolder(path);
    const template = await this.getCaptureTemplate(/* @__PURE__ */ new Date());
    await this.app.vault.create(path, template);
    const created = this.app.vault.getAbstractFileByPath(path);
    if (created instanceof import_obsidian.TFile) return created;
    throw new Error(`Failed to create capture note: ${path}`);
  }
  async getCaptureTemplate(date) {
    if (this.settings.storageMode === "single") {
      const title2 = this.settings.singleNotePath.split("/").pop()?.replace(/\.md$/i, "") || CAPTURE_DEFAULT_SETTINGS.thoughtHeading;
      return `# ${title2}

`;
    }
    const period = this.settings.storageMode === "weekly" ? "weekly" : "daily";
    const logSettings = this.getActiveLogSettings(period);
    const template = await this.readLogTemplate(logSettings.template);
    if (template !== null) return this.applyLogTemplateVariables(template, date, logSettings.format);
    const title = formatLogFileName(logSettings.format, date, period === "weekly" ? CAPTURE_DEFAULT_SETTINGS.weeklyFileNameFormat : CAPTURE_DEFAULT_SETTINGS.dailyFileNameFormat).replace(/\.md$/i, "");
    return `# ${title}

## ${this.getThoughtHeading()}

`;
  }
  async readLogTemplate(templatePath) {
    const normalizedPath = (0, import_obsidian.normalizePath)(templatePath.trim());
    if (!normalizedPath) return null;
    const templateFile = this.app.metadataCache.getFirstLinkpathDest(normalizedPath, "") ?? this.app.vault.getAbstractFileByPath(normalizedPath);
    return templateFile instanceof import_obsidian.TFile ? this.app.vault.cachedRead(templateFile) : null;
  }
  applyLogTemplateVariables(template, date, format) {
    const filename = formatLogFileName(format, date, CAPTURE_DEFAULT_SETTINGS.dailyFileNameFormat).replace(/\.md$/i, "");
    const moment = getMomentFactory();
    const now = moment?.();
    return template.replace(/\{\{\s*date\s*\}\}/gi, filename).replace(/\{\{\s*title\s*\}\}/gi, filename).replace(/\{\{\s*time\s*\}\}/gi, formatTime(/* @__PURE__ */ new Date())).replace(
      /\{\{\s*(date|time)\s*(([+-]\d+)([yqmwdhs]))?\s*(:.+?)?\}\}/gi,
      (_match, _kind, calculation, amount, unit, formatPart) => {
        if (!moment) return filename;
        const current = moment(date).set({
          hour: Number(now?.format("H") ?? date.getHours()),
          minute: Number(now?.format("m") ?? date.getMinutes()),
          second: Number(now?.format("s") ?? date.getSeconds())
        });
        if (calculation && amount && unit) current.add(Number(amount), unit);
        return formatPart ? current.format(formatPart.slice(1).trim()) : current.format(format);
      }
    ).replace(/\{\{\s*yesterday\s*\}\}/gi, this.formatRelativeLogDate(date, -1, format)).replace(/\{\{\s*tomorrow\s*\}\}/gi, this.formatRelativeLogDate(date, 1, format));
  }
  formatRelativeLogDate(date, offset, format) {
    const moment = getMomentFactory();
    if (moment) return moment(date).add(offset, "day").format(format);
    const target = new Date(date);
    target.setDate(target.getDate() + offset);
    return applyDateFormat(format, target);
  }
  extractThoughts(content) {
    if (this.settings.storageMode === "single") return extractSingleNoteThoughts(content);
    return extractThoughts(content, this.getThoughtHeading());
  }
  extractPreviewThoughts(content, limit) {
    if (this.settings.storageMode === "single") return extractSingleNotePreviewThoughts(content, limit);
    return extractThoughts(content, this.getThoughtHeading()).slice(0, limit);
  }
  getThoughtHeading() {
    return cleanHeadingText(this.settings.thoughtHeading);
  }
  getStorageModeLabel() {
    if (this.settings.storageMode === "single") return "\u5355\u4E00\u7B14\u8BB0";
    return this.settings.storageMode === "weekly" ? "\u6BCF\u5468\u7B14\u8BB0" : "\u6BCF\u65E5\u65E5\u5FD7";
  }
  getCaptureDisplayName(date) {
    const path = this.getCapturePath(date);
    const fileName = path.split("/").pop() ?? path;
    return fileName.replace(/\.md$/i, "");
  }
  getSingleEntryHeading(date) {
    return formatSingleEntryHeading(this.settings.singleEntryHeadingFormat, date);
  }
  getCurrentLogPath(date) {
    const period = this.settings.storageMode === "weekly" ? "weekly" : "daily";
    const logSettings = this.getActiveLogSettings(period);
    return joinVaultPath(
      logSettings.folder,
      formatLogFileName(logSettings.format, date, period === "weekly" ? CAPTURE_DEFAULT_SETTINGS.weeklyFileNameFormat : CAPTURE_DEFAULT_SETTINGS.dailyFileNameFormat)
    );
  }
  getCapturePath(date) {
    if (this.settings.storageMode === "single") return this.getSingleCapturePath();
    return this.getCurrentLogPath(date);
  }
  getSingleCapturePath() {
    const files = this.getProjectNoteFiles();
    const selected = (0, import_obsidian.normalizePath)(this.settings.selectedProjectNotePath.trim());
    if (selected && files.some((file) => file.path === selected)) return selected;
    if (files.length > 0) return files[0].path;
    return normalizeNotePath(this.settings.singleNotePath);
  }
  getProjectNoteFiles() {
    const folderPath = normalizeFolderPath(this.settings.projectNotesFolder);
    if (!folderPath) return [];
    const folder = this.app.vault.getAbstractFileByPath(folderPath);
    if (!(folder instanceof import_obsidian.TFolder)) return [];
    return folder.children.filter((child) => child instanceof import_obsidian.TFile && child.extension === "md").sort((a, b) => a.basename.localeCompare(b.basename, "zh-CN"));
  }
  getVaultFolders() {
    return this.app.vault.getAllLoadedFiles().filter((file) => file instanceof import_obsidian.TFolder && file.path.length > 0).sort((a, b) => a.path.localeCompare(b.path, "zh-CN"));
  }
  async setSelectedProjectNotePath(path) {
    this.settings.selectedProjectNotePath = path;
    if (path) this.settings.singleNotePath = path;
    await this.saveSettings();
  }
  async createProjectNote(name) {
    const fileName = normalizeProjectNoteName(name);
    if (!fileName) return null;
    const folderPath = normalizeFolderPath(this.settings.projectNotesFolder);
    if (!folderPath) {
      new import_obsidian.Notice("\u8BF7\u5148\u5728\u8BBE\u7F6E\u4E2D\u914D\u7F6E\u9879\u76EE\u95EA\u5FF5\u6587\u4EF6\u5939");
      return null;
    }
    const path = (0, import_obsidian.normalizePath)(`${folderPath}/${fileName}`);
    const existing = this.app.vault.getAbstractFileByPath(path);
    if (existing instanceof import_obsidian.TFile) {
      await this.setSelectedProjectNotePath(existing.path);
      return existing;
    }
    if (existing) {
      new import_obsidian.Notice("\u540C\u540D\u8DEF\u5F84\u5DF2\u5B58\u5728\uFF0C\u4F46\u4E0D\u662F\u7B14\u8BB0\u6587\u4EF6");
      return null;
    }
    await this.ensureParentFolder(path);
    const title = fileName.replace(/\.md$/i, "");
    const file = await this.app.vault.create(path, `# ${title}

`);
    await this.setSelectedProjectNotePath(file.path);
    return file;
  }
  async importAttachment(file) {
    const capturePath = this.getCapturePath(/* @__PURE__ */ new Date());
    const parentFolder = getParentFolderPath(capturePath);
    const attachmentFolder = (0, import_obsidian.normalizePath)(parentFolder ? `${parentFolder}/\u9644\u4EF6` : "\u9644\u4EF6");
    const fileName = sanitizeFileName(file.name);
    const targetPath = await this.getAvailableAttachmentPath(attachmentFolder, fileName);
    await this.ensureParentFolder(targetPath);
    return this.app.vault.createBinary(targetPath, await file.arrayBuffer());
  }
  async getAvailableAttachmentPath(folder, fileName) {
    const normalizedName = sanitizeFileName(fileName);
    const dotIndex = normalizedName.lastIndexOf(".");
    const baseName = dotIndex > 0 ? normalizedName.slice(0, dotIndex) : normalizedName;
    const extension = dotIndex > 0 ? normalizedName.slice(dotIndex) : "";
    let index = 0;
    while (true) {
      const suffix = index === 0 ? "" : `-${index}`;
      const candidate = (0, import_obsidian.normalizePath)(`${folder}/${baseName}${suffix}${extension}`);
      if (!this.app.vault.getAbstractFileByPath(candidate)) return candidate;
      index++;
    }
  }
  async ensureParentFolder(path) {
    const parts = path.split("/");
    parts.pop();
    if (parts.length === 0) return;
    let currentPath = "";
    for (const part of parts) {
      currentPath = currentPath ? `${currentPath}/${part}` : part;
      const existing = this.app.vault.getAbstractFileByPath(currentPath);
      if (existing instanceof import_obsidian.TFolder) continue;
      if (existing) throw new Error(`Path exists and is not a folder: ${currentPath}`);
      await this.app.vault.createFolder(currentPath);
    }
  }
  async loadSettings() {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
  }
  async saveSettings() {
    await this.saveData(this.settings);
  }
  async saveDraft(text) {
    if (this.settings.draftText === text) return;
    this.settings.draftText = text;
    this.settings.draftUpdatedAt = text ? Date.now() : 0;
    await this.saveSettings();
  }
  refreshOpenViews() {
    for (const leaf of this.app.workspace.getLeavesOfType(CAPTURE_VIEW_TYPE)) {
      if (leaf.view instanceof DailyCaptureView) void leaf.view.rebuildUI();
    }
  }
  // 从 Release 附件读取 manifest.json，保证「检查到的版本」与「实际下载的文件」来自同一发布
  async fetchLatestReleaseVersion() {
    const resp = await (0, import_obsidian.requestUrl)({
      url: `https://github.com/${this.getUpdateRepo()}/releases/latest/download/manifest.json`
    });
    const latest = resp.json?.version ?? "";
    if (!latest) throw new Error("\u65E0\u6CD5\u83B7\u53D6\u6700\u65B0\u7248\u672C\u53F7");
    return latest;
  }
  async sha256Hex(data) {
    const digest = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  // 读取 Release 附件 checksums.json；旧版 Release 没有该文件时返回 null（跳过校验）
  async fetchReleaseChecksums() {
    try {
      const resp = await (0, import_obsidian.requestUrl)({
        url: `https://github.com/${this.getUpdateRepo()}/releases/latest/download/checksums.json`
      });
      const data = resp.json;
      if (data && typeof data === "object") return data;
    } catch {
    }
    return null;
  }
  isNewerVersion(latest, current) {
    const a = latest.split(".").map((n) => parseInt(n) || 0);
    const b = current.split(".").map((n) => parseInt(n) || 0);
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
      const diff = (a[i] ?? 0) - (b[i] ?? 0);
      if (diff !== 0) return diff > 0;
    }
    return false;
  }
  async checkForUpdate() {
    const now = Date.now();
    this.updateCheckTimes = this.updateCheckTimes.filter((t) => now - t < UPDATE_CHECK_INTERVAL_MS);
    if (this.updateCheckTimes.length >= 2) {
      const oldest = this.updateCheckTimes[0];
      const remain = Math.ceil((UPDATE_CHECK_INTERVAL_MS - (now - oldest)) / 1e3);
      throw new Error(`\u8BF7 ${remain} \u79D2\u540E\u518D\u8BD5`);
    }
    this.updateCheckTimes.push(now);
    try {
      const latest = await this.fetchLatestReleaseVersion();
      return { hasUpdate: this.isNewerVersion(latest, this.manifest.version), latest, current: this.manifest.version };
    } catch (err) {
      this.updateCheckTimes.pop();
      throw err;
    }
  }
  async performUpdate() {
    const latest = await this.fetchLatestReleaseVersion();
    if (!this.isNewerVersion(latest, this.manifest.version)) return latest;
    const pluginDir = this.manifest.dir;
    if (!pluginDir) throw new Error("\u65E0\u6CD5\u786E\u5B9A\u63D2\u4EF6\u76EE\u5F55");
    const requiredFiles = ["main.js", "manifest.json"];
    const optionalFiles = ["styles.css"];
    const downloaded = /* @__PURE__ */ new Map();
    for (const filename of requiredFiles) {
      const fileResp = await (0, import_obsidian.requestUrl)({
        url: `https://github.com/${this.getUpdateRepo()}/releases/latest/download/${filename}`
      });
      if (!fileResp.arrayBuffer || fileResp.arrayBuffer.byteLength === 0) {
        throw new Error(`\u4E0B\u8F7D\u7684 ${filename} \u4E3A\u7A7A\uFF0C\u5DF2\u53D6\u6D88\u66F4\u65B0`);
      }
      downloaded.set(filename, fileResp.arrayBuffer);
    }
    for (const filename of optionalFiles) {
      try {
        const fileResp = await (0, import_obsidian.requestUrl)({
          url: `https://github.com/${this.getUpdateRepo()}/releases/latest/download/${filename}`
        });
        if (fileResp.arrayBuffer && fileResp.arrayBuffer.byteLength > 0) {
          downloaded.set(filename, fileResp.arrayBuffer);
        }
      } catch {
      }
    }
    const checksums = await this.fetchReleaseChecksums();
    if (checksums) {
      for (const [filename, data] of downloaded) {
        const expected = checksums[filename]?.toLowerCase();
        if (!expected) throw new Error(`checksums.json \u4E2D\u7F3A\u5C11 ${filename} \u7684\u6821\u9A8C\u503C\uFF0C\u5DF2\u53D6\u6D88\u66F4\u65B0`);
        const actual = await this.sha256Hex(data);
        if (actual !== expected) throw new Error(`${filename} \u6821\u9A8C\u5931\u8D25\uFF08\u6587\u4EF6\u53EF\u80FD\u5DF2\u635F\u574F\u6216\u88AB\u7BE1\u6539\uFF09\uFF0C\u5DF2\u53D6\u6D88\u66F4\u65B0`);
      }
    }
    for (const [filename, data] of downloaded) {
      await this.app.vault.adapter.writeBinary(`${pluginDir}/${filename}`, data);
    }
    return latest;
  }
  async fetchReleaseNotes(version) {
    try {
      const resp = await (0, import_obsidian.requestUrl)({
        url: `https://raw.githubusercontent.com/${this.getUpdateRepo()}/main/releases.json`
      });
      const notes = resp.json ?? {};
      const items = notes[version];
      if (items && items.length > 0) return items.join("\n");
    } catch {
    }
    return "";
  }
};
var MobileDailyCaptureSettingTab = class extends import_obsidian.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.activeTab = 0;
    this.plugin = plugin;
  }
  display() {
    const { containerEl } = this;
    containerEl.empty();
    containerEl.addClass("act-capture-settings");
    const tabs = ["\u914D\u7F6E", "\u66F4\u65B0", "\u652F\u6301"];
    if (this.activeTab >= tabs.length) this.activeTab = 0;
    const tabBar = containerEl.createDiv({ cls: "act-capture-settings__tab-bar" });
    const contentEl = containerEl.createDiv({ cls: "act-capture-settings__content" });
    for (let i = 0; i < tabs.length; i++) {
      const tab = tabBar.createDiv({
        text: tabs[i],
        cls: `act-capture-settings__tab${i === this.activeTab ? " is-active" : ""}`
      });
      tab.addEventListener("click", () => {
        this.activeTab = i;
        tabBar.querySelectorAll(".act-capture-settings__tab").forEach((el, idx) => {
          el.toggleClass("is-active", idx === i);
        });
        this.renderTabContent(contentEl);
      });
    }
    this.renderTabContent(contentEl);
  }
  renderTabContent(container) {
    container.empty();
    switch (this.activeTab) {
      case 0:
        this.displayConfigTab(container);
        break;
      case 1:
        this.displayUpdateSection(container);
        break;
      case 2:
        this.displaySupportSection(container);
        break;
    }
  }
  displayConfigTab(containerEl) {
    containerEl.createEl("h3", { text: "\u542F\u52A8" });
    new import_obsidian.Setting(containerEl).setName("\u624B\u673A\u7AEF\u542F\u52A8\u65F6\u6253\u5F00").setDesc("\u5728\u624B\u673A\u7AEF\u6253\u5F00 Obsidian \u540E\uFF0C\u81EA\u52A8\u8FDB\u5165\u95EA\u5FF5\u7C3F\u3002").addToggle((toggle) => {
      toggle.setValue(this.plugin.settings.openOnMobileStartup).onChange(async (value) => {
        this.plugin.settings.openOnMobileStartup = value;
        await this.plugin.saveSettings();
      });
    });
    new import_obsidian.Setting(containerEl).setName("\u7535\u8111\u7AEF\u542F\u52A8\u65F6\u6253\u5F00").setDesc("\u5728\u7535\u8111\u7AEF\u6253\u5F00 Obsidian \u540E\uFF0C\u81EA\u52A8\u8FDB\u5165\u95EA\u5FF5\u7C3F\u3002").addToggle((toggle) => {
      toggle.setValue(this.plugin.settings.openOnDesktopStartup).onChange(async (value) => {
        this.plugin.settings.openOnDesktopStartup = value;
        await this.plugin.saveSettings();
      });
    });
    new import_obsidian.Setting(containerEl).setName("\u4FDD\u5B58\u6A21\u5F0F").setDesc("\u9009\u62E9\u628A\u95EA\u5FF5\u4FDD\u5B58\u5230\u6BCF\u65E5\u65E5\u5FD7\u3001\u6BCF\u5468\u7B14\u8BB0\uFF0C\u6216\u4FDD\u5B58\u5230\u4E00\u7BC7\u56FA\u5B9A\u7B14\u8BB0\u3002").addDropdown((dropdown) => {
      dropdown.addOption("daily", "\u6BCF\u65E5\u65E5\u5FD7").addOption("weekly", "\u6BCF\u5468\u7B14\u8BB0").addOption("single", "\u5355\u4E00\u7B14\u8BB0").setValue(this.plugin.settings.storageMode).onChange(async (value) => {
        this.plugin.settings.storageMode = value;
        await this.plugin.saveSettings();
        this.plugin.refreshOpenViews();
        if (this.onConfigChange) this.onConfigChange();
        else this.display();
      });
    });
    if (this.plugin.settings.storageMode === "single") {
      this.displaySingleModeSettings(containerEl);
    } else {
      this.displayLogModeSettings(containerEl, this.plugin.settings.storageMode);
    }
  }
  displaySingleModeSettings(containerEl) {
    containerEl.createEl("h3", { text: "\u5355\u4E00\u7B14\u8BB0\u6A21\u5F0F" });
    new import_obsidian.Setting(containerEl).setName("\u9879\u76EE\u95EA\u5FF5\u6587\u4EF6\u5939").setDesc("\u4FDD\u5B58\u6A21\u5F0F\u4E3A\u201C\u5355\u4E00\u7B14\u8BB0\u201D\u65F6\uFF0C\u9996\u9875\u53EF\u4ECE\u8FD9\u4E2A\u6587\u4EF6\u5939\u4E0B\u5DF2\u6709\u7684 Markdown \u7B14\u8BB0\u4E2D\u9009\u62E9\u5199\u5165\u76EE\u6807\u3002").addSearch((search) => {
      const folders = this.plugin.getVaultFolders();
      const currentFolder = normalizeFolderPath(this.plugin.settings.projectNotesFolder);
      const listId = "act-capture-project-folder-options";
      const optionsEl = containerEl.createEl("datalist");
      optionsEl.id = listId;
      if (currentFolder && !folders.some((folder) => folder.path === currentFolder)) {
        optionsEl.createEl("option", { attr: { value: currentFolder } });
      }
      for (const folder of folders) {
        optionsEl.createEl("option", { attr: { value: folder.path } });
      }
      search.inputEl.setAttribute("list", listId);
      search.inputEl.setAttribute("autocomplete", "off");
      search.setPlaceholder("\u8F93\u5165\u6216\u9009\u62E9\u9879\u76EE\u95EA\u5FF5\u6587\u4EF6\u5939").setValue(currentFolder).onChange(async (value) => {
        this.plugin.settings.projectNotesFolder = normalizeFolderPath(value);
        const files = this.plugin.getProjectNoteFiles();
        if (!files.some((file) => file.path === this.plugin.settings.selectedProjectNotePath)) {
          this.plugin.settings.selectedProjectNotePath = files[0]?.path ?? "";
        }
        await this.plugin.saveSettings();
        this.plugin.refreshOpenViews();
      });
    });
    new import_obsidian.Setting(containerEl).setName("\u95EA\u5FF5\u4E8C\u7EA7\u6807\u9898\u683C\u5F0F").setDesc("\u7528\u4E8E\u5355\u4E00\u7B14\u8BB0\u4E2D\u6BCF\u6761\u95EA\u5FF5\u7684 `##` \u6807\u9898\u3002\u5EFA\u8BAE\u4F7F\u7528\u5E38\u89C1\u683C\u5F0F\uFF1AYYYYMMDD HH:mm\u3002\u4E5F\u652F\u6301 YYYY\u3001YY\u3001MM\u3001DD\u3001HH\u3001mm\uFF0C\u4EE5\u53CA\u65E7\u53D8\u91CF {date}\u3001{time}\u3001{weekday} \u7B49\u3002").addText((text) => {
      const preview = containerEl.createDiv({ cls: "act-capture-setting-preview" });
      const updatePreview = (format) => {
        preview.setText(`\u5F53\u524D\u6548\u679C\uFF1A## ${formatSingleEntryHeading(format, /* @__PURE__ */ new Date())}`);
      };
      updatePreview(this.plugin.settings.singleEntryHeadingFormat);
      text.setPlaceholder("YYYYMMDD HH:mm").setValue(this.plugin.settings.singleEntryHeadingFormat).onChange(async (value) => {
        this.plugin.settings.singleEntryHeadingFormat = value.trim() || CAPTURE_DEFAULT_SETTINGS.singleEntryHeadingFormat;
        updatePreview(this.plugin.settings.singleEntryHeadingFormat);
        await this.plugin.saveSettings();
      });
    });
    new import_obsidian.Setting(containerEl).setName("\u5355\u4E00\u7B14\u8BB0\u8DEF\u5F84").setDesc("\u5F53\u201C\u9879\u76EE\u95EA\u5FF5\u6587\u4EF6\u5939\u201D\u91CC\u6CA1\u6709\u53EF\u9009\u7B14\u8BB0\u65F6\uFF0C\u95EA\u5FF5\u4F1A\u4FDD\u5B58\u5230\u8FD9\u7BC7\u7B14\u8BB0\u3002\u6BCF\u6761\u95EA\u5FF5\u4F1A\u7528\u4E0B\u65B9\u683C\u5F0F\u751F\u6210 `##` \u4E8C\u7EA7\u6807\u9898\u3002").addText((text) => {
      text.setPlaceholder("\u6BCF\u65E5\u95EA\u5FF5.md").setValue(this.plugin.settings.singleNotePath).onChange(async (value) => {
        this.plugin.settings.singleNotePath = normalizeNotePath(value);
        await this.plugin.saveSettings();
        this.plugin.refreshOpenViews();
      });
    });
  }
  displayLogModeSettings(containerEl, period) {
    const isWeekly = period === "weekly";
    const modeName = isWeekly ? "\u6BCF\u5468\u7B14\u8BB0" : "\u6BCF\u65E5\u65E5\u5FD7";
    const itemName = isWeekly ? "\u7B14\u8BB0" : "\u65E5\u5FD7";
    const customFolder = isWeekly ? this.plugin.settings.weeklyFolder : this.plugin.settings.dailyFolder;
    const customFormat = isWeekly ? this.plugin.settings.weeklyFileNameFormat : this.plugin.settings.dailyFileNameFormat;
    const customTemplate = isWeekly ? this.plugin.settings.weeklyTemplatePath : this.plugin.settings.dailyTemplatePath;
    const defaultFormat = isWeekly ? CAPTURE_DEFAULT_SETTINGS.weeklyFileNameFormat : CAPTURE_DEFAULT_SETTINGS.dailyFileNameFormat;
    const folderListId = isWeekly ? "act-capture-weekly-folder-options" : "act-capture-daily-folder-options";
    const templateListId = isWeekly ? "act-capture-weekly-template-options" : "act-capture-daily-template-options";
    const useObsidianSettings = this.plugin.getLogConfigSource(period) === "obsidian";
    containerEl.createEl("h3", { text: `${modeName}\u6A21\u5F0F` });
    new import_obsidian.Setting(containerEl).setName(`${itemName}\u914D\u7F6E`).setDesc(isWeekly ? "\u53EF\u81EA\u884C\u8BBE\u7F6E\uFF0C\u6216\u76F4\u63A5\u8BFB\u53D6 Periodic Notes \u7684\u6BCF\u5468\u7B14\u8BB0\u914D\u7F6E\uFF1B\u672A\u5B89\u88C5\u65F6\u4F1A\u5C1D\u8BD5\u8BFB\u53D6 Calendar \u7684\u6BCF\u5468\u7B14\u8BB0\u914D\u7F6E\u3002" : "\u53EF\u81EA\u884C\u8BBE\u7F6E\uFF0C\u6216\u76F4\u63A5\u8BFB\u53D6 Obsidian \u6838\u5FC3\u300C\u6BCF\u65E5\u7B14\u8BB0\u300D\u7684\u6587\u4EF6\u5939\u3001\u547D\u540D\u683C\u5F0F\u548C\u6A21\u677F\u3002").addDropdown((dropdown) => {
      dropdown.addOption("custom", "\u81EA\u5B9A\u4E49").addOption("obsidian", `\u76F4\u63A5\u4F7F\u7528 Obsidian ${itemName}\u8BBE\u7F6E`).setValue(this.plugin.getLogConfigSource(period)).onChange(async (value) => {
        if (period === "weekly") this.plugin.settings.weeklyConfigSource = value;
        else this.plugin.settings.dailyConfigSource = value;
        await this.plugin.saveSettings();
        this.plugin.refreshOpenViews();
        if (this.onConfigChange) this.onConfigChange();
        else this.display();
      });
    });
    if (useObsidianSettings) {
      const linkedSettings = this.plugin.getObsidianLogSettings(period);
      const sourceName = this.plugin.getLogSettingsSourceName(period);
      const description = linkedSettings ? `\u5F53\u524D\u8BFB\u53D6 ${sourceName}\uFF1A\u6587\u4EF6\u5939 ${linkedSettings.folder || "Vault \u6839\u76EE\u5F55"}\uFF1B\u683C\u5F0F ${linkedSettings.format}\uFF1B\u6A21\u677F ${linkedSettings.template || "\u672A\u8BBE\u7F6E"}\u3002\u4FEE\u6539\u539F\u65E5\u5FD7\u8BBE\u7F6E\u540E\uFF0C\u8FD9\u91CC\u4F1A\u81EA\u52A8\u8DDF\u968F\u3002` : `\u672A\u8BFB\u53D6\u5230 ${sourceName} \u7684\u914D\u7F6E\u3002\u8BF7\u542F\u7528\u5BF9\u5E94\u65E5\u5FD7\u63D2\u4EF6\u5E76\u5B8C\u6210\u8BBE\u7F6E\uFF0C\u6216\u5207\u6362\u56DE\u201C\u81EA\u5B9A\u4E49\u201D\u3002`;
      new import_obsidian.Setting(containerEl).setName(`\u5F53\u524D${itemName}\u8BBE\u7F6E`).setDesc(description);
      return;
    }
    new import_obsidian.Setting(containerEl).setName(`${itemName}\u6587\u4EF6\u5939`).setDesc(`${modeName}\u6240\u5728\u6587\u4EF6\u5939\u3002\u7559\u7A7A\u5219\u4FDD\u5B58\u5230 Vault \u6839\u76EE\u5F55\u3002`).addSearch((search) => {
      const folders = this.plugin.getVaultFolders();
      const currentFolder = normalizeFolderPath(customFolder);
      const optionsEl = containerEl.createEl("datalist");
      optionsEl.id = folderListId;
      if (currentFolder && !folders.some((folder) => folder.path === currentFolder)) {
        optionsEl.createEl("option", { attr: { value: currentFolder } });
      }
      for (const folder of folders) optionsEl.createEl("option", { attr: { value: folder.path } });
      search.inputEl.setAttribute("list", folderListId);
      search.inputEl.setAttribute("autocomplete", "off");
      search.setPlaceholder("\u8F93\u5165\u6216\u9009\u62E9\u6587\u4EF6\u5939\uFF0C\u7559\u7A7A\u4E3A\u6839\u76EE\u5F55").setValue(currentFolder).onChange(async (value) => {
        if (isWeekly) this.plugin.settings.weeklyFolder = normalizeFolderPath(value);
        else this.plugin.settings.dailyFolder = normalizeFolderPath(value);
        await this.plugin.saveSettings();
        this.plugin.refreshOpenViews();
      });
    });
    let updateDescriptionPreview = (_format) => void 0;
    const formatSetting = new import_obsidian.Setting(containerEl).setName("\u81EA\u5B9A\u4E49\u683C\u5F0F").addText((text) => {
      text.setPlaceholder(isWeekly ? "gggg-[W]ww" : "YYYYMMDD").setValue(customFormat).onChange(async (value) => {
        const normalizedFormat = value.trim() || defaultFormat;
        if (isWeekly) this.plugin.settings.weeklyFileNameFormat = normalizedFormat;
        else this.plugin.settings.dailyFileNameFormat = normalizedFormat;
        updateDescriptionPreview(normalizedFormat);
        await this.plugin.saveSettings();
        this.plugin.refreshOpenViews();
      });
      text.inputEl.addEventListener("input", () => {
        updateDescriptionPreview(text.inputEl.value.trim() || defaultFormat);
      });
    });
    formatSetting.descEl.empty();
    formatSetting.descEl.createSpan({ text: "\u66F4\u591A\u8BED\u6CD5\uFF0C\u8BF7\u53C2\u9605\uFF1A" });
    const formatLink = formatSetting.descEl.createEl("a", {
      text: "\u65F6\u95F4\u683C\u5F0F\u53C2\u8003",
      href: "https://momentjs.com/docs/#/displaying/format/"
    });
    formatLink.setAttribute("target", "_blank");
    formatLink.setAttribute("rel", "noopener");
    formatSetting.descEl.createEl("br");
    formatSetting.descEl.createSpan({ text: "\u8FD9\u662F\u5F53\u524D\u6240\u7528\u683C\u5F0F\u7684\u6837\u4F8B\uFF1A" });
    const formatPreview = formatSetting.descEl.createSpan({ cls: "act-capture-setting-format-example" });
    updateDescriptionPreview = (format) => {
      formatPreview.setText(formatLogFileName(format, /* @__PURE__ */ new Date(), defaultFormat).replace(/\.md$/i, ""));
    };
    updateDescriptionPreview(customFormat);
    new import_obsidian.Setting(containerEl).setName("\u4FDD\u5B58\u6807\u9898").setDesc(`\u95EA\u5FF5\u4FDD\u5B58\u5230\u8FD9\u4E2A Markdown \u6807\u9898\u4E0B\u9762\u3002\u53EF\u586B\u5199\u201C${isWeekly ? "\u6BCF\u5468\u95EA\u5FF5" : "\u6BCF\u65E5\u95EA\u5FF5"}\u201D\u6216\u201C## ${isWeekly ? "\u6BCF\u5468\u95EA\u5FF5" : "\u6BCF\u65E5\u95EA\u5FF5"}\u201D\u3002`).addText((text) => {
      text.setPlaceholder(isWeekly ? "\u6BCF\u5468\u95EA\u5FF5" : "\u6BCF\u65E5\u95EA\u5FF5").setValue(this.plugin.settings.thoughtHeading).onChange(async (value) => {
        this.plugin.settings.thoughtHeading = cleanHeadingText(value);
        await this.plugin.saveSettings();
        this.plugin.refreshOpenViews();
      });
    });
    new import_obsidian.Setting(containerEl).setName(`${itemName}\u6A21\u677F\u8DEF\u5F84`).setDesc(`\u65B0\u5EFA${itemName}\u65F6\u4F7F\u7528\u7684 Markdown \u6A21\u677F\u3002\u53EF\u8F93\u5165\u8DEF\u5F84\uFF0C\u4E5F\u53EF\u4ECE Vault \u5185\u73B0\u6709 Markdown \u7B14\u8BB0\u4E2D\u7B5B\u9009\uFF1B\u7559\u7A7A\u5219\u81EA\u52A8\u751F\u6210\u57FA\u7840\u683C\u5F0F\u3002`).addSearch((search) => {
      const templates = this.plugin.app.vault.getMarkdownFiles().sort((a, b) => a.path.localeCompare(b.path, "zh-CN"));
      const optionsEl = containerEl.createEl("datalist");
      optionsEl.id = templateListId;
      if (customTemplate && !templates.some((file) => file.path === customTemplate)) {
        optionsEl.createEl("option", { attr: { value: customTemplate } });
      }
      for (const template of templates) optionsEl.createEl("option", { attr: { value: template.path } });
      search.inputEl.setAttribute("list", templateListId);
      search.inputEl.setAttribute("autocomplete", "off");
      search.setPlaceholder(isWeekly ? "templates/weekly.md" : "templates/daily.md").setValue(customTemplate).onChange(async (value) => {
        if (isWeekly) this.plugin.settings.weeklyTemplatePath = value.trim();
        else this.plugin.settings.dailyTemplatePath = value.trim();
        await this.plugin.saveSettings();
      });
    });
  }
  displayUpdateSection(containerEl) {
    const section = containerEl.createDiv({ cls: "act-capture-update-section" });
    const header = section.createDiv({ cls: "act-capture-update-header" });
    header.createSpan({ text: `ACT \u95EA\u5FF5\u7C3F  v${this.plugin.manifest.version}`, cls: "act-capture-update-version" });
    const statusEl = section.createDiv({ cls: "act-capture-update-status" });
    section.createDiv({
      text: "\u70B9\u51FB\u300C\u68C0\u67E5\u66F4\u65B0\u300D\u83B7\u53D6\u6700\u65B0\u7248\u672C\u3002\u66F4\u65B0\u4E0D\u4F1A\u5F71\u54CD\u4F60\u7684\u914D\u7F6E\u548C\u6570\u636E\u3002",
      cls: "setting-item-description"
    });
    const checkBtn = section.createEl("button", { text: "\u68C0\u67E5\u66F4\u65B0", cls: "act-capture-update-btn" });
    checkBtn.addEventListener("click", async () => {
      checkBtn.disabled = true;
      checkBtn.textContent = "\u68C0\u67E5\u4E2D...";
      statusEl.empty();
      try {
        const result = await this.plugin.checkForUpdate();
        if (result.hasUpdate) {
          statusEl.createSpan({ text: `\u53D1\u73B0\u65B0\u7248\u672C v${result.latest}` });
          const preNotes = await this.plugin.fetchReleaseNotes(result.latest);
          if (preNotes) {
            const notesEl = statusEl.createDiv({ cls: "act-capture-update-notes" });
            for (const line of preNotes.split("\n")) {
              notesEl.createDiv({ text: line });
            }
          }
          const updateBtn = statusEl.createEl("button", { text: "\u7ACB\u5373\u66F4\u65B0" });
          updateBtn.addEventListener("click", async () => {
            updateBtn.disabled = true;
            updateBtn.textContent = "\u4E0B\u8F7D\u4E2D...";
            try {
              const version = await this.plugin.performUpdate();
              const notes = await this.plugin.fetchReleaseNotes(version);
              statusEl.empty();
              statusEl.createSpan({ text: `\u5DF2\u66F4\u65B0\u5230 v${version}\uFF0C\u8BF7\u91CD\u542F Obsidian \u6216\u91CD\u65B0\u52A0\u8F7D\u63D2\u4EF6` });
              if (notes) {
                const notesEl = statusEl.createDiv({ cls: "act-capture-update-notes" });
                notesEl.createDiv({ text: "\u66F4\u65B0\u5185\u5BB9\uFF1A", attr: { style: "font-weight:600;margin-bottom:4px" } });
                for (const line of notes.split("\n")) {
                  notesEl.createDiv({ text: line });
                }
              }
              new import_obsidian.Notice(`ACT \u95EA\u5FF5\u7C3F\u5DF2\u66F4\u65B0\u5230 v${version}\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u63D2\u4EF6`);
            } catch (err) {
              updateBtn.disabled = false;
              updateBtn.textContent = "\u7ACB\u5373\u66F4\u65B0";
              new import_obsidian.Notice(`\u66F4\u65B0\u5931\u8D25\uFF1A${err instanceof Error ? err.message : String(err)}`);
            }
          });
        } else {
          statusEl.createSpan({ text: "\u5DF2\u662F\u6700\u65B0\u7248\u672C \u2713" });
        }
      } catch (err) {
        statusEl.createSpan({ text: `\u68C0\u67E5\u5931\u8D25\uFF1A${err instanceof Error ? err.message : String(err)}` });
      } finally {
        checkBtn.disabled = false;
        checkBtn.textContent = "\u68C0\u67E5\u66F4\u65B0";
      }
    });
  }
  displaySupportSection(containerEl) {
    const supportEl = containerEl.createDiv({ cls: "act-capture-setting-support" });
    supportEl.createEl("h3", { text: "\u652F\u6301\u4E0E\u8D44\u6E90" });
    supportEl.createEl("p", {
      text: "\u516C\u4F17\u53F7\uFF1Akiven\u5927\u6C49\u5821\uFF08\u540C\u540D\uFF09",
      cls: "act-capture-setting-support__lead"
    });
    supportEl.createDiv({ text: "\u2B07\uFE0F", cls: "act-capture-setting-support__arrow" });
    const listEl = supportEl.createDiv({ cls: "act-capture-setting-support__list" });
    listEl.createEl("p", { text: "\u5F80\u671F\u4E2A\u4EBA\u751F\u4EA7\u529B\u89C6\u9891\u5408\u96C6" });
    listEl.createEl("p", { text: "Obsidian \u5B98\u65B9\u540C\u6B65\u62FC\u8F66\uFF1A\u5DF2\u62FC 4000+" });
    listEl.createEl("p", { text: "Obsidian + AI \u7B14\u8BB0\u7CFB\u7EDF\u6559\u7A0B\uFF1A\u5B66\u5458 200+" });
    const websiteEl = supportEl.createEl("p", { cls: "act-capture-setting-support__website" });
    websiteEl.appendText("\u8BE6\u60C5\u4ECB\u7ECD\u4E0E\u8D2D\u4E70\uFF0C\u8BF7\u67E5\u770B\u4E2A\u4EBA\u535A\u5BA2\uFF1A");
    const linkEl = websiteEl.createEl("a", {
      text: "kivenbig.com",
      href: "https://kivenbig.com"
    });
    linkEl.addEventListener("click", (event) => {
      event.preventDefault();
      window.open("https://kivenbig.com", "_blank");
    });
  }
};

var ActWorkspaceView = class _ActWorkspaceView extends import_obsidian.ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.activeTab = "focus";
    this.selectedProgressTaskPath = "";
    this.focusActionFolder = "focus";
    this.didaUnscheduledExpanded = false;
    this.renderTimer = null;
    this.isRendering = false;
    this.renderQueued = false;
    this.didaActiveCache = null;
    this.plugin = plugin;
  }
  get progressDrafts() {
    return this.plugin.settings.progressDrafts;
  }
  get F() {
    return this.plugin.settings.folders;
  }
  getViewType() {
    return VIEW_TYPE;
  }
  getDisplayText() {
    return "\u5B50\u8A00 ACT \u5DE5\u4F5C\u53F0";
  }
  getIcon() {
    return "layout-dashboard";
  }
  async onOpen() {
    this.registerEvent(this.app.vault.on("modify", () => this.requestRender()));
    this.registerEvent(this.app.vault.on("create", () => this.requestRender()));
    this.registerEvent(this.app.vault.on("delete", () => this.requestRender()));
    this.registerEvent(this.app.vault.on("rename", () => this.requestRender()));
    this.renderStartupPlaceholder();
    this.requestRender(STARTUP_RENDER_DELAY_MS);
  }
  async onClose() {
    if (this.renderTimer !== null) {
      window.clearTimeout(this.renderTimer);
      this.renderTimer = null;
    }
  }
  requestRender(delay = RENDER_DEBOUNCE_MS) {
    if (this.renderTimer !== null) window.clearTimeout(this.renderTimer);
    this.renderTimer = window.setTimeout(() => {
      this.renderTimer = null;
      void this.render();
    }, delay);
  }
  renderStartupPlaceholder() {
    const container = this.containerEl.children[1];
    container.empty();
    container.addClass("act-root");
    const quotes = [
      "\u770B\u6E05\u5168\u5C40\uFF0C\u63A8\u8FDB\u4E00\u6B65\u3002",
      "\u884C\u52A8 \xB7 \u77E5\u8BC6 \xB7 \u65B9\u5411\uFF0C\u6B63\u5728\u5C31\u4F4D...",
      "\u4ECA\u5929\uFF0C\u4ECE\u8FD9\u91CC\u5F00\u59CB\u3002",
      "\u5C11\u5373\u662F\u591A\uFF0C\u5B8C\u6210\u5373\u5F00\u59CB\u3002"
    ];
    const now = /* @__PURE__ */ new Date();
    const weekday = ["\u65E5", "\u4E00", "\u4E8C", "\u4E09", "\u56DB", "\u4E94", "\u516D"][now.getDay()];
    const dateStr = `${now.getFullYear()}.${pad(now.getMonth() + 1)}.${pad(now.getDate())}`;
    const weekId = formatWeekId(now);
    const wrap = container.createDiv({ cls: "act-startup" });
    const brand = wrap.createDiv({ cls: "act-startup-brand" });
    brand.createSpan({ text: "A", cls: "act-startup-letter" });
    brand.createSpan({ text: "C", cls: "act-startup-letter" });
    brand.createSpan({ text: "T", cls: "act-startup-letter" });
    wrap.createDiv({ text: "\u5DE5\u4F5C\u53F0", cls: "act-startup-label" });
    const meta = wrap.createDiv({ cls: "act-startup-meta" });
    meta.createSpan({ text: `${dateStr}  \u661F\u671F${weekday}` });
    meta.createSpan({ text: "\xB7", cls: "act-startup-dot" });
    meta.createSpan({ text: weekId });
    wrap.createDiv({ text: quotes[Math.floor(Math.random() * quotes.length)], cls: "act-startup-quote" });
    const bar = wrap.createDiv({ cls: "act-startup-bar" });
    bar.createDiv({ cls: "act-startup-bar-fill" });
  }
  async render() {
    if (this.isRendering) {
      this.renderQueued = true;
      return;
    }
    this.isRendering = true;
    try {
      const container = this.containerEl.children[1];
      container.empty();
      container.addClass("act-root");
      this.renderOverview(container);
      this.renderMainTabs(container);
      const body = container.createDiv({ cls: "act-tab-body" });
      if (this.activeTab === "focus") await this.renderFocusTab(body);
      if (this.activeTab === "action") await this.renderActionTab(body);
      if (this.activeTab === "card") await this.renderCardTab(body);
      if (this.activeTab === "time") await this.renderTimeTab(body);
    } finally {
      this.isRendering = false;
      if (this.renderQueued) {
        this.renderQueued = false;
        this.requestRender();
      }
    }
  }
  renderOverview(container) {
    const card = container.createDiv({ cls: "act-overview" });
    const toolbar = card.createDiv({ cls: "act-ov-toolbar" });
    const header = toolbar.createDiv({ cls: "act-ov-skill-header" });
    header.createSpan({ text: "\u5E38\u7528\u6280\u80FD", cls: "act-ov-skill-title" });
    header.createSpan({ text: "\u4E00\u952E\u5524\u8D77 AI Agent\uFF0C\u8BA9\u7B14\u8BB0\u81EA\u5DF1\u601D\u8003", cls: "act-ov-skill-desc" });
    const skills = toolbar.createDiv({ cls: "act-ov-skills" });
    const skillItems = this.plugin.settings.skillItems.length > 0 ? this.plugin.settings.skillItems : QUICK_SKILLS;
    for (const item of skillItems) {
      const chip = skills.createEl("button", {
        text: item.label,
        cls: "act-ov-skill",
        attr: { title: `\u8FD0\u884C Skill\uFF1A${item.skill}` }
      });
      chip.addEventListener("click", () => this.plugin.openSkillInTerminal(item.skill));
    }
  }
  renderMainTabs(container) {
    const tabs = container.createDiv({ cls: "act-tabs" });
    this.tabButton(tabs, "focus", "\u{1F3AF}", "Today", "\u805A\u7126");
    this.tabButton(tabs, "action", "\u26A1", "Action", "\u884C\u52A8");
    this.tabButton(tabs, "card", "\u{1F48E}", "Card", "\u77E5\u8BC6");
    this.tabButton(tabs, "time", "\u{1F9ED}", "Time", "\u65B9\u5411");
  }
  tabButton(container, mode, icon, en, zh) {
    const button = container.createEl("button", { cls: `act-tab ${this.activeTab === mode ? "is-active" : ""}` });
    button.createSpan({ text: icon, cls: "act-tab-icon" });
    button.createSpan({ text: `${en} \xB7 ${zh}`, cls: "act-tab-label" });
    button.addEventListener("click", () => this.setTab(mode));
  }
  async setTab(mode) {
    this.activeTab = mode;
    await this.render();
  }
  async renderFocusTab(container) {
    const grid = container.createDiv({ cls: "act-panel-grid" });
    const main = grid.createDiv({ cls: "act-panel-main" });
    const side = grid.createDiv({ cls: "act-panel-side" });
    await this.renderFocusActions(main);
    await this.renderFixedSchedule(main);
    await this.renderTodayCompleted(side);
    await this.renderRecentThoughts(side);
  }
  async renderFocusActions(container) {
    const tabs = [
      { id: "focus", label: "\u805A\u7126\u627F\u8BFA", folder: this.F.focusAction },
      { id: "active", label: "\u6D3B\u8DC3\u8DDF\u8FDB", folder: this.F.activeAction },
      { id: "maybe", label: "\u5C06\u6765\u4E5F\u8BB8", folder: this.F.maybeAction }
    ];
    const current = tabs.find((t) => t.id === this.focusActionFolder) ?? tabs[0];
    const section = container.createDiv({ cls: "act-section" });
    section.setAttribute("data-label", "\u4EFB\u52A1\u6E05\u5355 \xB7 \u4ECA\u65E5");
    const tabBar = section.createDiv({ cls: "act-section-tabs" });
    for (const tab of tabs) {
      const btn = tabBar.createEl("button", { text: tab.label, cls: `act-section-tab ${tab.id === this.focusActionFolder ? "is-active" : ""}`, attr: { type: "button" } });
      btn.addEventListener("click", () => {
        this.focusActionFolder = tab.id;
        this.render();
      });
    }
    const infoTrigger = tabBar.createDiv({ cls: "act-info-trigger" });
    const infoIcon = infoTrigger.createSpan({ cls: "act-info-icon" });
    (0, import_obsidian.setIcon)(infoIcon, "info");
    const popup = infoTrigger.createDiv({ cls: "act-info-popup" });
    popup.createDiv({ text: "\u6570\u636E\u6765\u6E90", cls: "act-info-heading" });
    popup.createDiv({ text: current.folder, cls: "act-info-text" });
    popup.createDiv({ text: "\u663E\u793A\u89C4\u5219", cls: "act-info-heading" });
    popup.createDiv({ text: "\u4EC5\u663E\u793A\u5E26 #a-\u4EFB\u52A1\u7B14\u8BB0 \u6807\u7B7E\u7684\u7B14\u8BB0\u3002\u884C\u52A8\u9879\u8BFB\u53D6 ## \u4E0B\u6B65\u884C\u52A8 \u533A\u5757\u4E2D\u5E26 ! \u6216 \uFF01 \u6807\u8BB0\u7684\u672A\u5B8C\u6210\u5185\u5BB9\uFF1B\u5DF2\u5B8C\u6210\u884C\u52A8\u9879\u4E0D\u5728\u6B64\u5904\u663E\u793A\uFF0C\u4F1A\u8FDB\u5165\u300C\u4ECA\u65E5\u5DF2\u5B8C\u6210\u300D\u3002! / \uFF01 = \u4E00\u822C\uFF0C!! / \uFF01\uFF01 = \u91CD\u8981\uFF0C!!! / \uFF01\uFF01\uFF01 = \u6700\u4F18\u5148\u3002", cls: "act-info-text" });
    popup.createDiv({ text: "\u65B0\u5EFA\u89C4\u5219", cls: "act-info-heading" });
    popup.createDiv({ text: "\u70B9\u51FB + \u6309\u94AE\u65B0\u5EFA\u4EFB\u52A1\u7B14\u8BB0\uFF0C\u81EA\u52A8\u4FDD\u5B58\u5230\u5F53\u524D\u6240\u9009\u6587\u4EF6\u5939\u3002\u7B14\u8BB0\u81EA\u5E26 #a-\u4EFB\u52A1\u7B14\u8BB0 \u6807\u7B7E\u548C\u6807\u51C6\u6A21\u677F\uFF08\u4E0B\u6B65\u884C\u52A8 / \u8FDB\u5C55\u8BB0\u5F55 / \u80CC\u666F\u76EE\u6807\uFF09\u3002", cls: "act-info-text" });
    const addBtn = tabBar.createEl("button", { text: "+", cls: "act-section-tab act-section-tab-add", attr: { type: "button" } });
    addBtn.addEventListener("click", () => this.createFocusTaskNote(current));
    const folder = this.app.vault.getAbstractFileByPath(current.folder);
    if (!(folder instanceof import_obsidian.TFolder)) {
      this.empty(section, "\u6587\u4EF6\u5939\u4E0D\u5B58\u5728");
      return;
    }
    const todayStr = formatDateOnly(/* @__PURE__ */ new Date());
    let noteCount = 0;
    const allFiles = [];
    const collectFiles = (f) => {
      for (const child of f.children) {
        if (child instanceof import_obsidian.TFile && child.extension === "md") allFiles.push(child);
        else if (child instanceof import_obsidian.TFolder) collectFiles(child);
      }
    };
    collectFiles(folder);
    for (const child of allFiles) {
      const content = await this.app.vault.cachedRead(child);
      const { tags, deadline } = parseFrontmatterAction(content);
      if (!tags.includes("a-\u4EFB\u52A1\u7B14\u8BB0")) continue;
      const markedItems = parseMarkedActions(content);
      const pendingItems = markedItems.filter((item) => !item.done);
      const todayDoneItems = markedItems.filter((item) => item.done && item.doneDate === todayStr);
      const allDone = pendingItems.length === 0;
      if (this.plugin.settings.hideCompletedNotes && pendingItems.length === 0 && todayDoneItems.length === 0) continue;
      noteCount++;
      const group = section.createDiv({ cls: `act-focus-action-group ${allDone ? "is-all-done" : ""}` });
      const head = group.createDiv({ cls: "act-focus-action-head" });
      const titleLink = head.createEl("a", { text: child.basename, cls: "act-focus-action-title", href: "#" });
      titleLink.addEventListener("click", (e) => {
        e.preventDefault();
        this.plugin.openPath(child.path);
      });
      if (allDone) {
        head.createSpan({ text: "\u2713 \u5168\u90E8\u5B8C\u6210", cls: "act-focus-action-all-done" });
      }
      if (deadline) {
        const dl = formatDeadline(deadline);
        head.createSpan({ text: dl.text, cls: "act-focus-action-deadline" });
      }
      for (const item of pendingItems) {
        const row = group.createDiv({ cls: "act-focus-action-item" });
        const check = row.createDiv({ cls: "act-focus-action-check", attr: { role: "button", "aria-label": "\u5B8C\u6210\u884C\u52A8\u9879", title: "\u5B8C\u6210\u884C\u52A8\u9879" } });
        check.createDiv();
        check.addEventListener("click", async (event) => {
          event.preventDefault();
          event.stopPropagation();
          await this.plugin.completeTaskActionItem(child.path, item.lineIndex);
          await this.render();
        });
        row.createSpan({ text: item.text, cls: "act-focus-action-text" });
        if (item.priority >= 3) row.createSpan({ text: "!!!", cls: "act-focus-action-priority is-p1" });
        else if (item.priority >= 2) row.createSpan({ text: "!!", cls: "act-focus-action-priority is-p2" });
      }
      for (const item of todayDoneItems) {
        const row = group.createDiv({ cls: "act-focus-action-item is-done" });
        const check = row.createDiv({ cls: "act-focus-action-check" });
        check.createDiv();
        row.createSpan({ text: item.text, cls: "act-focus-action-text" });
        row.createSpan({ text: `\u2713 ${item.doneDate}`, cls: "act-focus-action-done-date" });
      }
    }
    if (noteCount === 0) {
      this.empty(section, "\u5F53\u524D\u6587\u4EF6\u5939\u6682\u65E0\u672A\u5B8C\u6210\u884C\u52A8\u9879");
    }
  }
  async renderTodayCompleted(container) {
    const section = this.section(container, "\u4ECA\u65E5\u5DF2\u5B8C\u6210", "\u805A\u7126 \xB7 \u5B8C\u6210");
    const today = /* @__PURE__ */ new Date();
    const todayStr = formatDateOnly(today);
    const weekId = formatWeekId(today);
    const weekPath = `${this.F.weekly}/${weekId}.md`;
    this.smallAction(section, "\u672C\u5468\u5B8C\u6210", () => this.plugin.openPath(weekPath));
    this.sectionInfo(section, {
      source: weekPath,
      rule: "\u7EDF\u4E00\u4ECE\u5468\u8BB0\u8BFB\u53D6\u3002\u70B9\u51FB\u6EF4\u7B54\u6E05\u5355\u533A\u57DF\u7684\u300C\u4EFB\u52A1\u66F4\u65B0\u300D\u6309\u94AE\u53EF\u540C\u6B65\u6EF4\u7B54\u6E05\u5355 + \u884C\u52A8\u6587\u4EF6\u5939\u7684\u5B8C\u6210\u8BB0\u5F55\u5230\u5468\u8BB0\u3002\u6765\u6E90\u8BC6\u522B\uFF1A\u6EF4\u7B54\u6E05\u5355\uFF1A\u2192 \u6EF4\u7B54\uFF1B\u805A\u7126/\u8DDF\u8FDB/\u4E5F\u8BB8\uFF1A\u2192 \u5BF9\u5E94\u884C\u52A8\u6765\u6E90\uFF1B\u5176\u4ED6 \u2192 \u8BA1\u5212\u3002"
    });
    const completed = [];
    // v2.0：优先读今日日报过程区完成块；无日报时回退读周报旧记录
    const todayDailyPath = getDailyPath(this.F.daily, today);
    const todayDaily = this.app.vault.getAbstractFileByPath(todayDailyPath);
    if (todayDaily instanceof import_obsidian.TFile) {
      const content = await this.app.vault.cachedRead(todayDaily);
      for (const d of this.plugin.collectDailyDoneV2(content)) {
        completed.push({ text: d.text, source: d.bucket });
      }
    } else {
      const weekFile = this.app.vault.getAbstractFileByPath(weekPath);
      if (weekFile instanceof import_obsidian.TFile) {
        const content = await this.app.vault.cachedRead(weekFile);
        for (const line of content.split("\n")) {
          if (/^\s*-\s*\[x\]/i.test(line) && line.includes(todayStr)) {
            let text = line.replace(/^\s*-\s*\[x\]\s*/i, "").replace(/<!--.*?-->/g, "").replace(/\s*✅\s*\d{4}-\d{2}-\d{2}/, "").replace(/~~/g, "").trim();
            const isDida = text.startsWith("\u6EF4\u7B54\u6E05\u5355\uFF1A") || text.startsWith("\u6EF4\u7B54\u6E05\u5355:");
            const actionMatch = text.match(/^(聚焦|跟进|也许)[：:]/);
            if (isDida) {
              text = text.replace(/^滴答清单[：:]/, "").trim();
              completed.push({ text, source: "\u6EF4\u7B54" });
            } else if (actionMatch) {
              text = text.replace(/^(?:聚焦|跟进|也许)[：:]/, "").trim();
              completed.push({ text, source: actionMatch[1] });
            } else {
              completed.push({ text, source: "\u8BA1\u5212" });
            }
          }
        }
      }
    }
    if (completed.length === 0) {
      this.empty(section, "\u4ECA\u5929\u8FD8\u6CA1\u6709\u5B8C\u6210\u8BB0\u5F55");
      return;
    }
    section.createDiv({ text: `\u4ECA\u65E5\u5B8C\u6210 ${completed.length} \u9879`, cls: "act-hint" });
    const sourceClsMap = { "\u6EF4\u7B54": "is-dida", "\u8BA1\u5212": "is-plan", "\u805A\u7126": "is-focus", "\u8DDF\u8FDB": "is-active", "\u4E5F\u8BB8": "is-maybe" };
    for (const item of completed) {
      const row = section.createDiv({ cls: "act-completed-row" });
      row.createSpan({ text: "\u2713", cls: "act-completed-check" });
      row.createSpan({ text: item.text, cls: "act-completed-text" });
      row.createSpan({ text: item.source, cls: `act-completed-source ${sourceClsMap[item.source] ?? ""}` });
    }
  }
  async renderRecentThoughts(container) {
    const section = this.section(container, "\u6700\u8FD1\u95EA\u5FF5", "\u95EA\u5FF5 \xB7 \u6700\u8FD1");
    this.sectionInfo(section, {
      source: this.F.thought,
      rule: "\u5217\u51FA ACT \u95EA\u5FF5\u6587\u4EF6\u5939\u4E0B\u7684\u95EA\u5FF5\u7B14\u8BB0\u3002\u8FD9\u91CC\u53EA\u663E\u793A\u7B14\u8BB0\u5165\u53E3\uFF0C\u4E0D\u8BFB\u53D6\u6B63\u6587\u5185\u5BB9\uFF1B\u70B9\u51FB\u6761\u76EE\u4F1A\u6253\u5F00\u5BF9\u5E94\u7B14\u8BB0\u3002"
    });
    const dailyPath = getDailyPath(this.F.daily, /* @__PURE__ */ new Date());
    const btnGroup = section.createDiv({ cls: "act-action-btn-group" });
    const dailyBtn = btnGroup.createEl("button", { text: "\u4ECA\u65E5\u65E5\u5FD7", cls: "act-small-action", attr: { type: "button" } });
    dailyBtn.addEventListener("click", () => this.plugin.openOrCreateDaily(dailyPath));
    const thoughtBtn = btnGroup.createEl("button", { text: "\u8BB0\u5F55\u95EA\u5FF5", cls: "act-small-action", attr: { type: "button" } });
    thoughtBtn.addEventListener("click", () => this.plugin.openDailyCapture());
    const folder = this.app.vault.getAbstractFileByPath(this.F.thought);
    if (!(folder instanceof import_obsidian.TFolder)) {
      this.empty(section, "ACT \u95EA\u5FF5\u6587\u4EF6\u5939\u4E0D\u5B58\u5728");
      return;
    }
    const notes = folder.children.filter((child) => child instanceof import_obsidian.TFile && child.extension === "md").sort((a, b) => b.stat.mtime - a.stat.mtime);
    if (notes.length === 0) {
      this.empty(section, "\u8FD8\u6CA1\u6709\u95EA\u5FF5\u7B14\u8BB0");
      return;
    }
    section.createDiv({ text: `${notes.length} \u7BC7\u95EA\u5FF5\u7B14\u8BB0`, cls: "act-hint" });
    for (const file of notes) {
      const row = section.createDiv({ cls: "act-thought-row" });
      row.createDiv({
        text: new Date(file.stat.mtime).toLocaleString("zh-CN", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }),
        cls: "act-thought-date"
      });
      row.createDiv({ text: file.basename, cls: "act-thought-preview" });
      row.addEventListener("click", () => this.plugin.openPath(file.path));
      row.addClass("is-clickable");
    }
  }
  static {
    this.ACTION_STATUSES = [
      { tag: "a-\u63A8\u8FDB\u4E2D", label: "\u63A8\u8FDB\u4E2D", css: "active" },
      { tag: "a-\u7B49\u5F85\u4E2D", label: "\u7B49\u5F85\u4E2D", css: "waiting" },
      { tag: "a-\u6682\u505C\u6401\u7F6E", label: "\u6682\u505C\u6401\u7F6E", css: "paused" },
      { tag: "a-\u5DF2\u5B8C\u6210", label: "\u5DF2\u5B8C\u6210", css: "done" }
    ];
  }
  getActionStatus(task) {
    for (const s of _ActWorkspaceView.ACTION_STATUSES) {
      if (task.tags.includes(s.tag)) return s.css;
    }
    return "none";
  }
  async setActionStatus(task, newTag) {
    const file = this.app.vault.getAbstractFileByPath(task.filePath);
    if (!(file instanceof import_obsidian.TFile)) return;
    const statusTags = _ActWorkspaceView.ACTION_STATUSES.map((s) => s.tag);
    await this.app.vault.process(file, (content) => {
      const fmMatch = content.match(/^(---\n)([\s\S]*?)(\n---)/);
      if (!fmMatch) return content;
      const before = fmMatch[1];
      let fm = fmMatch[2];
      const after = fmMatch[3];
      const rest = content.slice(fmMatch[0].length);
      const tagsBlock = fm.match(/^(tags:\s*\n)((?:[ \t]+-[^\n]*\n?)*)/m);
      if (!tagsBlock) {
        fm += `
tags:
  - ${newTag}
`;
        return before + fm + after + rest;
      }
      let tagLines = tagsBlock[2].split("\n").filter((l) => l.trim());
      tagLines = tagLines.filter((l) => {
        const t = l.replace(/^[ \t]+-\s*/, "").trim();
        return !statusTags.includes(t);
      });
      if (newTag) tagLines.push(`  - ${newTag}`);
      fm = fm.replace(tagsBlock[0], tagsBlock[1] + tagLines.join("\n") + (tagLines.length ? "\n" : ""));
      return before + fm + after + rest;
    });
    new import_obsidian.Notice(`\u72B6\u6001\u5DF2\u66F4\u65B0\u4E3A ${newTag || "\u65E0"}`);
  }
  async renderActionTab(container) {
    const tasks = (await this.parseActionTasks()).sort((a, b) => {
      const folderOrder = a.folder.localeCompare(b.folder);
      if (folderOrder !== 0) return folderOrder;
      const aDate = parseDeadlineDate(a.deadline)?.getTime() ?? Number.MAX_SAFE_INTEGER;
      const bDate = parseDeadlineDate(b.deadline)?.getTime() ?? Number.MAX_SAFE_INTEGER;
      return aDate - bDate || a.title.localeCompare(b.title, "zh-CN");
    });
    if (!this.selectedProgressTaskPath || !tasks.some((task) => task.filePath === this.selectedProgressTaskPath)) {
      this.selectedProgressTaskPath = tasks[0]?.filePath ?? "";
    }
    const grid = container.createDiv({ cls: "act-panel-grid act-action-grid" });
    const list = grid.createDiv({ cls: "act-panel-side" });
    const detail = grid.createDiv({ cls: "act-panel-main" });
    this.renderActionTaskList(list, tasks);
    const selectedTask = tasks.find((task) => task.filePath === this.selectedProgressTaskPath);
    if (selectedTask) await this.renderProgressDetail(detail, selectedTask);
    else this.empty(detail, "\u5148\u521B\u5EFA\u4E00\u4E2A\u4EFB\u52A1\u7B14\u8BB0");
  }
  renderActionTaskList(container, tasks) {
    const headerRow = container.createDiv({ cls: "act-action-list-header" });
    headerRow.createEl("h2", { text: "\u4EFB\u52A1\u5217\u8868", cls: "act-section-title" });
    const addBtn = headerRow.createEl("button", { cls: "act-action-add-btn", attr: { type: "button", "aria-label": "\u65B0\u5EFA\u4EFB\u52A1\u7B14\u8BB0" } });
    (0, import_obsidian.setIcon)(addBtn, "plus");
    addBtn.addEventListener("click", () => this.createActionTaskNote());
    this.sectionInfo(headerRow, {
      source: `${this.F.focusAction} \u4E0E ${this.F.activeAction} \u4E0B\u7684 Markdown \u6587\u4EF6`,
      rule: "\u4EC5\u663E\u793A tags \u5305\u542B a-\u4EFB\u52A1\u7B14\u8BB0 \u7684\u7B14\u8BB0\uFF0C\u8D44\u6599\u7B14\u8BB0\u4E0D\u4F1A\u51FA\u73B0\u3002\u6309\u6587\u4EF6\u5939\u5206\u7EC4\uFF08\u805A\u7126\u627F\u8BFA / \u6D3B\u8DC3\u8DDF\u8FDB\uFF09\uFF0C\u7EC4\u5185\u6309\u6267\u884C\u72B6\u6001\u6392\u5E8F\uFF1A\u63A8\u8FDB\u4E2D \u2192 \u7B49\u5F85\u4E2D \u2192 \u672A\u6807\u8BB0 \u2192 \u6682\u505C\u6401\u7F6E\u3002\u5DF2\u5B8C\u6210\u4EFB\u52A1\u9690\u85CF\u3002",
      props: [
        { name: "tags: a-\u4EFB\u52A1\u7B14\u8BB0", desc: "\u5FC5\u987B\u6709\u6B64\u6807\u7B7E\u624D\u4F1A\u663E\u793A\u5728\u5217\u8868\u4E2D" },
        { name: "tags: a-\u63A8\u8FDB\u4E2D", desc: "\u6B63\u5728\u63A8\u8FDB\u7684\u4EFB\u52A1" },
        { name: "tags: a-\u7B49\u5F85\u4E2D", desc: "\u7B49\u5F85\u5916\u90E8\u6761\u4EF6\u7684\u4EFB\u52A1" },
        { name: "tags: a-\u6682\u505C\u6401\u7F6E", desc: "\u6682\u65F6\u6401\u7F6E\u7684\u4EFB\u52A1" },
        { name: "tags: a-\u5DF2\u5B8C\u6210", desc: "\u5DF2\u5B8C\u6210\uFF0C\u81EA\u52A8\u9690\u85CF" },
        { name: "t-deadline", desc: "\u622A\u6B62\u65E5\u671F\uFF0C\u7528\u4E8E\u6392\u5E8F" }
      ]
    });
    const folders = [
      { id: "11", label: "\u805A\u7126\u627F\u8BFA" },
      { id: "12", label: "\u6D3B\u8DC3\u8DDF\u8FDB" }
    ];
    for (const folder of folders) {
      const folderTasks = tasks.filter((t) => t.folder === folder.id && !t.tags.includes("a-\u5DF2\u5B8C\u6210"));
      if (folderTasks.length === 0) continue;
      const folderHeader = container.createDiv({ cls: `act-action-folder is-folder-${folder.id}` });
      folderHeader.createSpan({ text: folder.label });
      folderHeader.createSpan({ text: `${folderTasks.length}`, cls: "act-action-group-count" });
      const statusOrder = [
        { css: "active", label: "\u63A8\u8FDB\u4E2D" },
        { css: "waiting", label: "\u7B49\u5F85\u4E2D" },
        { css: "none", label: "" },
        { css: "paused", label: "\u6682\u505C\u6401\u7F6E" }
      ];
      const grouped = /* @__PURE__ */ new Map();
      for (const task of folderTasks) {
        const status = this.getActionStatus(task);
        if (!grouped.has(status)) grouped.set(status, []);
        grouped.get(status).push(task);
      }
      for (const s of statusOrder) {
        const items = grouped.get(s.css);
        if (!items || items.length === 0) continue;
        if (s.label) {
          const subHeader = container.createDiv({ cls: `act-action-status-label is-${s.css}` });
          subHeader.createSpan({ cls: `act-action-dot is-${s.css}` });
          subHeader.createSpan({ text: s.label });
        }
        for (const task of items) {
          const active = task.filePath === this.selectedProgressTaskPath;
          const btn = container.createEl("button", { cls: `act-action-task-btn ${active ? "is-active" : ""}`, attr: { type: "button" } });
          btn.createSpan({ text: task.title, cls: "act-action-task-name" });
          btn.addEventListener("click", async () => {
            this.selectedProgressTaskPath = task.filePath;
            await this.render();
          });
        }
      }
    }
    const doneCount = tasks.filter((t) => t.tags.includes("a-\u5DF2\u5B8C\u6210")).length;
    if (doneCount > 0) {
      container.createDiv({ text: `${doneCount} \u4E2A\u5DF2\u5B8C\u6210\u4EFB\u52A1\u5DF2\u9690\u85CF`, cls: "act-action-done-hint" });
    }
  }
  async getActionTaskTemplate() {
    const fallback = `---
tags:
  - a-任务笔记
created: {{date}}
t-deadline:
priority:
AI 备注:
---
## 下步行动


## 进展记录


## 背景目标

{{body}}`;
    return await loadTemplateFile(this.app, "action-任务", fallback);
  }
  createActionTaskNote() {
    const folderChoices = [
      { path: this.F.focusAction, label: "\u805A\u7126\u627F\u8BFA", desc: "\u91CD\u8981\u4E14\u9700\u8981\u6301\u7EED\u63A8\u8FDB\u7684\u6838\u5FC3\u4EFB\u52A1" },
      { path: this.F.activeAction, label: "\u6D3B\u8DC3\u8DDF\u8FDB", desc: "\u9700\u8981\u5173\u6CE8\u4F46\u975E\u6700\u9AD8\u4F18\u5148\u7EA7\u7684\u4EFB\u52A1" },
      { path: this.F.maybeAction, label: "\u5C06\u6765\u4E5F\u8BB8", desc: "\u672A\u6765\u53EF\u80FD\u505A\u3001\u5F53\u524D\u4E0D\u63A8\u8FDB\u7684\u4E8B\u9879" }
    ];
    const modal = new import_obsidian.Modal(this.app);
    modal.titleEl.setText("\u65B0\u5EFA\u4EFB\u52A1\u7B14\u8BB0");
    const body = modal.contentEl;
    body.createDiv({ text: "\u9009\u62E9\u4EFB\u52A1\u6240\u5C5E\u6587\u4EF6\u5939\uFF1A", cls: "act-folder-choice-hint" });
    for (const choice of folderChoices) {
      const btn = body.createEl("button", { cls: "act-folder-choice-btn", attr: { type: "button" } });
      btn.createDiv({ text: choice.label, cls: "act-folder-choice-label" });
      btn.createDiv({ text: choice.desc, cls: "act-folder-choice-desc" });
      btn.addEventListener("click", () => {
        modal.close();
        this.plugin.openNotePrompt(
          "action-task",
          `\u65B0\u5EFA\u4EFB\u52A1 \xB7 ${choice.label}`,
          "\u4EFB\u52A1\u6807\u9898",
          "\u8865\u5145\u80CC\u666F\u3001\u76EE\u6807\u6216\u7EA6\u675F...",
          async ({ title, body: noteBody }) => {
            const now = /* @__PURE__ */ new Date();
            const datePrefix = `${String(now.getFullYear()).slice(2)}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
            const path = `${choice.path}/${datePrefix}-${safeFileName(title)}.md`;
            const template = await this.plugin.getActionTaskTemplate();
            const content = renderTemplate(template, {
              date: formatDateOnly(now),
              title,
              body: noteBody ? `${noteBody}
` : ""
            });
            await this.app.vault.create(path, content);
            this.selectedProgressTaskPath = path;
            await this.render();
            await this.plugin.openPathInSide(path);
          }
        );
      });
    }
    modal.open();
  }
  createFocusTaskNote(tab) {
    this.plugin.openNotePrompt(
      "action-task",
      `\u65B0\u5EFA\u4EFB\u52A1 \xB7 ${tab.label}`,
      "\u4EFB\u52A1\u6807\u9898",
      "\u8865\u5145\u80CC\u666F\u3001\u76EE\u6807\u6216\u7EA6\u675F...",
      async ({ title, body: noteBody }) => {
        const now = /* @__PURE__ */ new Date();
        const datePrefix = `${String(now.getFullYear()).slice(2)}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
        const path = `${tab.folder}/${datePrefix}-${safeFileName(title)}.md`;
        const template = await this.plugin.getActionTaskTemplate();
        const content = renderTemplate(template, {
          date: formatDateOnly(now),
          title,
          body: noteBody ? `${noteBody}
` : ""
        });
        await this.app.vault.create(path, content);
        await this.render();
        await this.plugin.openPathInSide(path);
      }
    );
  }
  async renderProgressDetail(container, task) {
    const file = this.app.vault.getAbstractFileByPath(task.filePath);
    if (!(file instanceof import_obsidian.TFile)) {
      this.empty(container, "\u4EFB\u52A1\u7B14\u8BB0\u4E0D\u5B58\u5728");
      return;
    }
    const content = await this.app.vault.cachedRead(file);
    const entries = extractProgressEntries(content, this.plugin.settings.progressLog.heading);
    const head = container.createDiv({ cls: "act-progress-head" });
    const titleWrap = head.createDiv({ cls: "act-progress-head-text" });
    titleWrap.createDiv({ text: task.title, cls: "act-progress-title" });
    const headMeta = titleWrap.createDiv({ cls: "act-progress-head-meta" });
    headMeta.createSpan({ text: task.folder === "11" ? "\u805A\u7126\u627F\u8BFA" : "\u6D3B\u8DC3\u8DDF\u8FDB" });
    if (task.deadline) {
      const dl = parseDeadlineDate(task.deadline);
      if (dl) {
        const daysLeft = Math.ceil((dl.getTime() - Date.now()) / 864e5);
        const urgency = daysLeft < 0 ? `\u5DF2\u903E\u671F ${-daysLeft} \u5929` : daysLeft <= 7 ? `\u8FD8\u5269 ${daysLeft} \u5929` : `\u622A\u6B62 ${task.deadline}`;
        const cls = daysLeft < 0 ? "is-overdue" : daysLeft <= 7 ? "is-urgent" : "";
        headMeta.createSpan({ text: urgency, cls: `act-deadline-hint ${cls}` });
      } else {
        headMeta.createSpan({ text: `\u622A\u6B62 ${task.deadline}` });
      }
    }
    if (task.priority) headMeta.createSpan({ text: `P${task.priority}` });
    if (task.aiNote) headMeta.createSpan({ text: task.aiNote, cls: "act-head-remark" });
    const open = head.createEl("button", { text: "\u6253\u5F00\u539F\u7B14\u8BB0", cls: "act-progress-open", attr: { type: "button" } });
    open.addEventListener("click", () => this.plugin.openPath(task.filePath));
    const statusBar = container.createDiv({ cls: "act-status-switcher" });
    statusBar.createDiv({ text: "\u6267\u884C\u72B6\u6001", cls: "act-status-switcher-label act-section-title" });
    this.sectionInfo(statusBar, {
      source: "\u4EFB\u52A1\u7B14\u8BB0 frontmatter \u2192 tags \u5C5E\u6027",
      rule: "\u70B9\u51FB\u72B6\u6001\u6807\u7B7E\u5207\u6362\u4EFB\u52A1\u7684\u6267\u884C\u72B6\u6001\uFF08\u5199\u5165 frontmatter tags\uFF09\u3002\u518D\u6B21\u70B9\u51FB\u5F53\u524D\u72B6\u6001\u53EF\u6E05\u9664\u3002\u72B6\u6001\u4E0E\u6587\u4EF6\u5939\u6B63\u4EA4\uFF1A\u6587\u4EF6\u5939\u7BA1\u627F\u8BFA\u7A0B\u5EA6\uFF0C\u6807\u7B7E\u7BA1\u5F53\u524D\u8FDB\u5EA6\u3002",
      props: [
        { name: "a-\u63A8\u8FDB\u4E2D", desc: "\u6B63\u5728\u63A8\u8FDB\u6267\u884C" },
        { name: "a-\u7B49\u5F85\u4E2D", desc: "\u7B49\u5F85\u5916\u90E8\u6761\u4EF6\uFF08\u522B\u4EBA\u56DE\u590D\u3001\u8D44\u6E90\u5C31\u4F4D\u7B49\uFF09" },
        { name: "a-\u6682\u505C\u6401\u7F6E", desc: "\u6682\u65F6\u6401\u7F6E\uFF0C\u4E0D\u7D27\u6025" },
        { name: "a-\u5DF2\u5B8C\u6210", desc: "\u5DF2\u5B8C\u6210\uFF0C\u4ECE\u5217\u8868\u9690\u85CF" }
      ]
    });
    const currentStatus = this.getActionStatus(task);
    for (const s of _ActWorkspaceView.ACTION_STATUSES) {
      const chip = statusBar.createEl("button", { text: s.label, cls: `act-status-chip is-${s.css} ${currentStatus === s.css ? "is-current" : ""}`, attr: { type: "button" } });
      chip.addEventListener("click", async () => {
        if (currentStatus === s.css) {
          await this.setActionStatus(task, "");
        } else {
          await this.setActionStatus(task, s.tag);
        }
        await this.render();
      });
    }
    const editor = container.createDiv({ cls: "act-workbench-editor" });
    editor.createDiv({ text: "\u8BB0\u5F55\u8FDB\u5C55", cls: "act-workbench-editor-title act-section-title" });
    this.sectionInfo(editor, {
      source: `\u5199\u5165\u5230\u4EFB\u52A1\u7B14\u8BB0 \u2192 ${this.plugin.settings.progressLog.heading} \u533A\u5757\u9876\u90E8`,
      rule: `\u9009\u62E9\u7C7B\u578B\u540E\u8F93\u5165\u5185\u5BB9\uFF0C\u4FDD\u5B58\u540E\u6309\u300C${this.plugin.settings.progressLog.format === "bullet-time" ? "\u9879\u76EE\u7B26 + \u65F6\u95F4" : "\u4E09\u7EA7\u6807\u9898 + \u65F6\u95F4"}\u300D\u63D2\u5165\u3002\u975E\u8FDB\u5C55\u7C7B\u578B\u4F1A\u4EE5\u3010\u7C7B\u578B\u3011\u524D\u7F00\u5199\u5165\uFF0C\u5982\u3010\u5361\u70B9\u3011\u5185\u5BB9\u3002`
    });
    const draft = this.progressDrafts[task.filePath] ?? { text: "", type: "\u8FDB\u5C55" };
    let recordType = draft.type;
    const saveDraft = () => {
      this.progressDrafts[task.filePath] = draft;
      this.plugin.saveSettings();
    };
    const typeRow = editor.createDiv({ cls: "act-progress-type-row" });
    for (const type of ["\u8FDB\u5C55", "\u5224\u65AD", "\u5361\u70B9", "\u60C5\u7EEA", "\u4E0B\u4E00\u6B65"]) {
      const chip = typeRow.createEl("button", { text: type, cls: `act-progress-type ${type === recordType ? "is-active" : ""}`, attr: { type: "button" } });
      chip.addEventListener("click", () => {
        recordType = type;
        draft.type = type;
        saveDraft();
        typeRow.querySelectorAll(".act-progress-type").forEach((el) => el.removeClass("is-active"));
        chip.addClass("is-active");
      });
    }
    const inputRow = editor.createDiv({ cls: "act-workbench-input-row" });
    const input = inputRow.createEl("textarea", {
      cls: "act-progress-input",
      attr: { placeholder: "\u8BB0\u5F55\u8FDB\u5C55\u3001\u5224\u65AD\u3001\u5361\u70B9...", rows: "4" }
    });
    input.value = draft.text;
    input.addEventListener("input", () => {
      draft.text = input.value;
      saveDraft();
    });
    const btnGroup = inputRow.createDiv({ cls: "act-progress-btn-group" });
    let expanded = false;
    const expandBtn = btnGroup.createEl("button", { cls: "act-progress-expand", attr: { type: "button" } });
    (0, import_obsidian.setIcon)(expandBtn, "maximize-2");
    expandBtn.addEventListener("click", () => {
      expanded = !expanded;
      input.classList.toggle("is-expanded", expanded);
      (0, import_obsidian.setIcon)(expandBtn, expanded ? "minimize-2" : "maximize-2");
      input.focus();
    });
    const save = btnGroup.createEl("button", { text: "\u4FDD\u5B58", cls: "act-progress-save", attr: { type: "button" } });
    save.addEventListener("click", async () => {
      const text = input.value.trim();
      if (!text) {
        new import_obsidian.Notice("\u5148\u5199\u4E00\u70B9\u8FDB\u5C55");
        input.focus();
        return;
      }
      await this.plugin.appendProgressToTask(task.filePath, recordType === "\u8FDB\u5C55" ? text : `\u3010${recordType}\u3011${text}`);
      delete this.progressDrafts[task.filePath];
      await this.plugin.saveSettings();
      await this.render();
    });
    const section = getNextActionSection(content);
    const contentLines = content.split("\n");
    const nextActionLines = section ? contentLines.slice(section.start, section.end).map((line, offset) => ({ line, lineIndex: section.start + offset, writable: true })) : task.todos.map((todo) => ({ line: `- [ ] ${todo}`, lineIndex: -1, writable: false }));
    const visibleNextActionLines = nextActionLines.filter((item) => item.line.trim());
    if (visibleNextActionLines.length > 0) {
      const nextBox = container.createDiv({ cls: "act-workbench-next" });
      nextBox.createDiv({ text: "\u4E0B\u6B65\u884C\u52A8", cls: "act-workbench-next-title act-section-title" });
      this.sectionInfo(nextBox, {
        source: "\u4EFB\u52A1\u7B14\u8BB0 \u2192 ## \u4E0B\u6B65\u884C\u52A8 \u533A\u5757",
        rule: "\u8BFB\u53D6\u4EFB\u52A1\u7B14\u8BB0\u4E2D ## \u4E0B\u6B65\u884C\u52A8\uFF08\u6216 ## \u4E0B\u4E00\u6B65\u884C\u52A8 / ## \u884C\u52A8\u6E05\u5355\uFF09\u4E0B\u7684\u5185\u5BB9\u3002\u652F\u6301\u590D\u9009\u6846\uFF08- [ ] / - [x]\uFF09\u548C\u666E\u901A\u5217\u8868\u3002"
      });
      const nextBody = nextBox.createDiv({ cls: "act-workbench-next-body" });
      for (const action of visibleNextActionLines) {
        const line = action.line;
        const trimmed = line.trim();
        if (!trimmed) continue;
        const isCheckbox = /^[-*]\s*\[([ xX])\]\s*(.+)/.exec(trimmed);
        if (isCheckbox) {
          const done = isCheckbox[1].toLowerCase() === "x";
          const row = nextBody.createDiv({ cls: `act-workbench-todo ${done ? "is-done" : ""}` });
          const check = row.createDiv({ cls: "act-focus-action-check" });
          check.createDiv();
          if (!done && action.writable) {
            check.setAttribute("role", "button");
            check.setAttribute("aria-label", "\u5B8C\u6210\u884C\u52A8\u9879");
            check.setAttribute("title", "\u5B8C\u6210\u884C\u52A8\u9879");
            check.addEventListener("click", async () => {
              await this.plugin.completeTaskActionItem(task.filePath, action.lineIndex);
              await this.render();
            });
          }
          row.createSpan({ text: isCheckbox[2].trim(), cls: "act-workbench-todo-text" });
        } else if (/^[-*]\s+/.test(trimmed)) {
          const row = nextBody.createDiv({ cls: "act-workbench-todo" });
          const check = row.createDiv({ cls: "act-focus-action-check" });
          check.createDiv();
          if (action.writable) {
            check.setAttribute("role", "button");
            check.setAttribute("aria-label", "\u5B8C\u6210\u884C\u52A8\u9879");
            check.setAttribute("title", "\u5B8C\u6210\u884C\u52A8\u9879");
            check.addEventListener("click", async () => {
              await this.plugin.completeTaskActionItem(task.filePath, action.lineIndex);
              await this.render();
            });
          }
          row.createSpan({ text: trimmed.replace(/^[-*]\s+/, ""), cls: "act-workbench-todo-text" });
        } else {
          nextBody.createDiv({ text: trimmed.replace(/^[-*]\s+/, ""), cls: "act-workbench-todo-plain" });
        }
      }
    } else {
      const nextBox = container.createDiv({ cls: "act-workbench-next is-empty" });
      nextBox.createDiv({ text: "\u4E0B\u6B65\u884C\u52A8", cls: "act-workbench-next-title act-section-title" });
      this.sectionInfo(nextBox, {
        source: "\u4EFB\u52A1\u7B14\u8BB0 \u2192 ## \u4E0B\u6B65\u884C\u52A8 \u533A\u5757",
        rule: "\u8BFB\u53D6\u4EFB\u52A1\u7B14\u8BB0\u4E2D ## \u4E0B\u6B65\u884C\u52A8\uFF08\u6216 ## \u4E0B\u4E00\u6B65\u884C\u52A8 / ## \u884C\u52A8\u6E05\u5355\uFF09\u4E0B\u7684\u5185\u5BB9\u3002\u652F\u6301\u590D\u9009\u6846\uFF08- [ ] / - [x]\uFF09\u548C\u666E\u901A\u5217\u8868\u3002"
      });
      nextBox.createDiv({ text: "\u8FD8\u6CA1\u6709\u5199\u4E0B\u4E00\u6B65\uFF0C\u5728\u539F\u7B14\u8BB0\u7684 ## \u4E0B\u6B65\u884C\u52A8 \u4E2D\u6DFB\u52A0", cls: "act-empty" });
    }
    if (entries.length > 0) {
      const recentBox = container.createDiv({ cls: "act-workbench-recent" });
      recentBox.createDiv({ text: "\u6700\u8FD1\u8FDB\u5C55", cls: "act-workbench-section-title act-section-title" });
      this.sectionInfo(recentBox, {
        source: `\u4EFB\u52A1\u7B14\u8BB0 \u2192 ${this.plugin.settings.progressLog.heading} \u533A\u5757\uFF08\u6700\u8FD1 3 \u6761\uFF09`,
        rule: "\u8BC6\u522B\u4E24\u79CD\u683C\u5F0F\uFF1A1) ### \u6807\u9898 \u4F5C\u4E3A\u5206\u6BB5\u6807\u8BB0\uFF1B2) \u4EE5\u65E5\u671F\u5F00\u5934\u7684\u5217\u8868\u9879\uFF08- YYYY-MM-DD HH:MM \u5185\u5BB9 \u6216 - [[YYYY-MM-DD\uFF08\u5468\u51E0\uFF09]] \u5185\u5BB9\uFF09\u3002\u6309\u65F6\u95F4\u5012\u5E8F\uFF0C\u4EC5\u663E\u793A\u6700\u8FD1 3 \u6761\u3002",
        props: [
          { name: "### \u6807\u9898", desc: "\u4E09\u7EA7\u6807\u9898\u4F5C\u4E3A\u8FDB\u5C55\u5206\u6BB5\u6807\u8BB0" },
          { name: "- YYYY-MM-DD HH:MM", desc: "\u65E5\u671F\u65F6\u95F4\u5F00\u5934\u7684\u5217\u8868\u9879" },
          { name: "- [[\u65E5\u671F\u94FE\u63A5]]", desc: "Obsidian \u65E5\u671F\u53CC\u94FE\u5F00\u5934\u7684\u5217\u8868\u9879" }
        ]
      });
      for (const entry of entries.slice(0, 3)) {
        const { tag, body: entryBody } = extractProgressTypeTag(entry.text);
        const item = recentBox.createDiv({ cls: `act-progress-entry ${tag ? `is-type-${tag}` : ""}` });
        const timeRow = item.createDiv({ cls: "act-progress-entry-time" });
        timeRow.createSpan({ text: entry.marker || "\u8BB0\u5F55" });
        if (tag) timeRow.createSpan({ text: tag, cls: `act-progress-tag is-${tag}` });
        item.createDiv({ text: entryBody, cls: "act-progress-entry-text" });
      }
    }
  }
  async renderFixedSchedule(container) {
    if (!this.plugin.settings.dida.enabled) return;
    const section = this.section(container, "\u56FA\u5B9A\u65E5\u7A0B", "\u6EF4\u7B54\u6E05\u5355 \xB7 \u4ECA\u65E5");
    section.addClass("act-dida-section");
    const actions = section.createDiv({ cls: "act-dida-header-actions" });
    this.didaToolButton(actions, "\u65B0\u589E\u4EFB\u52A1", "plus", () => this.plugin.captureDidaTask());
    this.didaToolButton(actions, "\u6253\u5F00\u6EF4\u7B54\u6E05\u5355", "external-link", () => window.open(DIDA_WEB_URL, "_blank"));
    this.didaToolButton(actions, "\u4EFB\u52A1\u66F4\u65B0", "refresh-cw", async () => {
      try {
        this.invalidateDidaActiveCache();
        const didaAdded = await this.plugin.syncCompletedDidaToWeekly({ silent: true });
        const actionResult = await this.plugin.syncActionCompletedToWeekly();
        const parts = [];
        if (didaAdded > 0) parts.push(`\u6EF4\u7B54 ${didaAdded} \u6761`);
        if (actionResult.today > 0) parts.push(`\u884C\u52A8 ${actionResult.today} \u6761`);
        if (actionResult.backfill > 0) parts.push(`\u8865\u5F55\u5386\u53F2 ${actionResult.backfill} \u6761`);
        new import_obsidian.Notice(parts.length > 0 ? `\u5DF2\u540C\u6B65\u5B8C\u6210\u8BB0\u5F55\uFF1A${parts.join("\u3001")}` : "\u5DF2\u66F4\u65B0\uFF0C\u65E0\u65B0\u589E\u5B8C\u6210\u8BB0\u5F55");
      } catch (error) {
        console.error("\u4EFB\u52A1\u66F4\u65B0\u5931\u8D25", error);
        new import_obsidian.Notice(`\u540C\u6B65\u5931\u8D25\uFF1A${error instanceof Error ? error.message : String(error)}`);
      }
      await this.render();
    });
    this.sectionInfo(section, {
      source: "\u6EF4\u7B54\u6E05\u5355 Open API\uFF08\u8BBE\u7F6E\u4E2D\u914D\u7F6E Access Token\uFF09",
      rule: `\u4ECA\u65E5\u4EFB\u52A1 = dueDate \u4E3A\u4ECA\u5929\uFF1B\u672A\u5B89\u6392\u4EFB\u52A1 = \u65E0 dueDate \u6216\u5DF2\u8D85\u671F\u3002\u70B9\u51FB\u300C\u4EFB\u52A1\u66F4\u65B0\u300D\u6309\u94AE\u53EF\u5C06\u5B8C\u6210\u8BB0\u5F55\u540C\u6B65\u5230\u5468\u8BB0\u3002\u6309\u4F18\u5148\u7EA7\u964D\u5E8F\u3001\u622A\u6B62\u65E5\u671F\u5347\u5E8F\u6392\u5217\u3002`,
      props: [
        { name: "priority", desc: "0=\u65E0, 1=\u4F4E, 3=\u4E2D, 5=\u9AD8" },
        { name: "dueDate", desc: "\u4EFB\u52A1\u622A\u6B62\u65E5\u671F" },
        { name: "status", desc: "0=\u8FDB\u884C\u4E2D, 2=\u5DF2\u5B8C\u6210" }
      ]
    });
    const layout = section.createDiv({ cls: "act-dida-layout" });
    await this.renderTodayDidaPanel(layout);
    await this.renderUnscheduledDidaPanel(layout);
  }
  didaToolButton(container, label, icon, onClick) {
    const button = container.createEl("button", { cls: "act-dida-tool", attr: { type: "button" } });
    const iconEl = button.createSpan({ cls: "act-dida-tool-icon" });
    (0, import_obsidian.setIcon)(iconEl, icon);
    button.createSpan({ text: label, cls: "act-dida-tool-label" });
    button.addEventListener("click", onClick);
  }
  async renderTodayDidaPanel(container) {
    await this.renderDidaApiPanel(container, "\u4ECA\u65E5\u4EFB\u52A1", void 0, "\u4ECA\u5929\u6CA1\u6709\u4EFB\u52A1", (task) => this.isTodayDidaTask(task));
  }
  async renderUnscheduledDidaPanel(container) {
    await this.renderDidaApiPanel(
      container,
      "\u672A\u5B89\u6392\u4EFB\u52A1",
      DIDA_PREVIEW_LIMIT,
      "\u6682\u65E0\u672A\u5B89\u6392\u6216\u8D85\u671F\u4EFB\u52A1",
      (task) => this.isUnscheduledOrOverdueDidaTask(task),
      {
        expanded: this.didaUnscheduledExpanded,
        collapsedText: "\u5DF2\u6298\u53E0\uFF0C\u70B9\u51FB\u5C55\u5F00",
        onToggle: (panel, expanded) => this.toggleDidaApiPanel(
          panel,
          expanded,
          "\u672A\u5B89\u6392\u4EFB\u52A1",
          DIDA_PREVIEW_LIMIT,
          "\u6682\u65E0\u672A\u5B89\u6392\u6216\u8D85\u671F\u4EFB\u52A1",
          (task) => this.isUnscheduledOrOverdueDidaTask(task)
        )
      }
    );
  }
  async toggleDidaApiPanel(panel, expanded, title, limit, emptyMessage, filterTask) {
    this.didaUnscheduledExpanded = !expanded;
    panel.empty();
    await this.renderDidaApiPanelContent(panel, title, limit, emptyMessage, filterTask, {
      expanded: this.didaUnscheduledExpanded,
      collapsedText: "\u5DF2\u6298\u53E0\uFF0C\u70B9\u51FB\u5C55\u5F00",
      onToggle: (nextPanel, nextExpanded) => this.toggleDidaApiPanel(nextPanel, nextExpanded, title, limit, emptyMessage, filterTask)
    });
  }
  async renderDidaApiPanel(container, title, limit, emptyMessage, filterTask, toggle) {
    const panel = container.createDiv({
      cls: `act-dida-panel ${toggle ? "is-collapsible" : ""} ${toggle && !toggle.expanded ? "is-collapsed" : ""}`
    });
    await this.renderDidaApiPanelContent(panel, title, limit, emptyMessage, filterTask, toggle);
  }
  async renderDidaApiPanelContent(panel, title, limit, emptyMessage, filterTask, toggle) {
    panel.toggleClass("is-collapsible", Boolean(toggle));
    panel.toggleClass("is-collapsed", Boolean(toggle && !toggle.expanded));
    const head = panel.createDiv({ cls: "act-dida-panel-head" });
    if (toggle) {
      const titleButton = head.createEl("button", { cls: "act-dida-panel-toggle", attr: { type: "button" } });
      titleButton.createSpan({ text: toggle.expanded ? "\u25BE" : "\u25B8", cls: "act-dida-panel-toggle-icon" });
      titleButton.createSpan({ text: title, cls: "act-dida-panel-title" });
      titleButton.addEventListener("click", () => void toggle.onToggle(panel, toggle.expanded));
    } else {
      head.createDiv({ text: title, cls: "act-dida-panel-title" });
    }
    const countEl = head.createDiv({ text: "\u6B63\u5728\u8BFB\u53D6...", cls: "act-dida-count" });
    if (toggle && !toggle.expanded) {
      countEl.setText(toggle.collapsedText);
      head.addEventListener("click", (event) => {
        if (event.target instanceof HTMLElement && event.target.closest("button")) return;
        void toggle.onToggle(panel, toggle.expanded);
      });
      return;
    }
    const listEl = panel.createDiv({ cls: "act-dida-list" });
    const token = await this.plugin.getDidaApiToken();
    if (!token) {
      countEl.setText("Token \u4E0D\u53EF\u7528");
      this.empty(listEl, "\u8BF7\u5148\u5728\u63D2\u4EF6\u8BBE\u7F6E \u2192 \u6EF4\u7B54\u6E05\u5355\u4E2D\u914D\u7F6E Access Token");
      return;
    }
    try {
      const tasks = (await this.getCachedActiveDidaTasks(token)).filter(filterTask).sort((a, b) => {
        const rankDelta = this.getDidaPriorityRank(b) - this.getDidaPriorityRank(a);
        if (rankDelta !== 0) return rankDelta;
        return this.getDidaDueTimestamp(a) - this.getDidaDueTimestamp(b);
      });
      const visibleTasks = typeof limit === "number" ? tasks.slice(0, limit) : tasks;
      if (visibleTasks.length === 0) {
        countEl.setText("\u6682\u65E0\u4EFB\u52A1");
        this.empty(listEl, emptyMessage);
        return;
      }
      for (const task of visibleTasks) this.renderDidaTaskRow(listEl, task);
      const hiddenCount = typeof limit === "number" ? Math.max(0, tasks.length - limit) : 0;
      countEl.setText(hiddenCount > 0 ? `\u663E\u793A ${visibleTasks.length} \u4E2A\uFF0C\u8FD8\u6709 ${hiddenCount} \u4E2A` : `\u5171 ${tasks.length} \u4E2A`);
    } catch (error) {
      console.error("Failed to load Dida tasks", error);
      countEl.setText("\u8BFB\u53D6\u5931\u8D25");
      this.empty(listEl, "\u672A\u80FD\u8BFB\u53D6\u6EF4\u7B54\u6E05\u5355\u4EFB\u52A1\uFF0C\u8BF7\u68C0\u67E5 Access Token \u6216\u7F51\u7EDC\u8FDE\u63A5");
    }
  }
  async getCachedActiveDidaTasks(token) {
    const now = Date.now();
    if (this.didaActiveCache?.token === token) {
      if (this.didaActiveCache.promise) return this.didaActiveCache.promise;
      if (now - this.didaActiveCache.fetchedAt < DIDA_ACTIVE_CACHE_MS) return this.didaActiveCache.tasks;
    }
    const promise = this.fetchActiveDidaTasks(token);
    this.didaActiveCache = {
      token,
      fetchedAt: now,
      tasks: this.didaActiveCache?.token === token ? this.didaActiveCache.tasks : [],
      promise
    };
    try {
      const tasks = await promise;
      this.didaActiveCache = { token, fetchedAt: Date.now(), tasks };
      return tasks;
    } catch (error) {
      this.didaActiveCache = null;
      throw error;
    }
  }
  invalidateDidaActiveCache() {
    this.didaActiveCache = null;
  }
  async fetchActiveDidaTasks(token) {
    const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };
    const projectsRes = await (0, import_obsidian.requestUrl)({ url: `${DIDA_API_BASE}/open/v1/project`, method: "GET", headers });
    const projects = projectsRes.json;
    if (!Array.isArray(projects)) {
      console.error("[ACT] Dida projects response is not an array", projectsRes.json);
      return [];
    }
    projects.unshift({ id: "inbox", name: "\u6536\u4EF6\u7BB1" });
    const results = await Promise.all(
      projects.map(async (project) => {
        try {
          const res = await (0, import_obsidian.requestUrl)({ url: `${DIDA_API_BASE}/open/v1/project/${encodeURIComponent(project.id)}/data`, method: "GET", headers });
          const data = res.json;
          return (data.tasks ?? []).map((t) => ({ ...t, projectId: t.projectId ?? project.id }));
        } catch (error) {
          console.error(`[ACT] Failed to fetch tasks for project "${project.name}"`, error);
          return [];
        }
      })
    );
    const allTasks = [];
    for (const batch of results) {
      for (const t of batch) {
        if (t.id && t.title && t.status === 0) allTasks.push(t);
      }
    }
    return allTasks;
  }
  isTodayDidaTask(task) {
    const dueDate = this.getDidaDueDate(task);
    return Boolean(dueDate && formatDateOnly(dueDate) === formatDateOnly(/* @__PURE__ */ new Date()));
  }
  isUnscheduledOrOverdueDidaTask(task) {
    const dueDate = this.getDidaDueDate(task);
    if (!dueDate) return true;
    return this.isOverdueDidaTask(task);
  }
  isOverdueDidaTask(task) {
    const dueDate = this.getDidaDueDate(task);
    if (!dueDate) return false;
    const today = /* @__PURE__ */ new Date();
    today.setHours(0, 0, 0, 0);
    return dueDate.getTime() < today.getTime();
  }
  getDidaDueDate(task) {
    const raw = task.dueDate ?? task.startDate;
    if (!raw) return null;
    const date = new Date(raw);
    return Number.isNaN(date.getTime()) ? null : date;
  }
  getDidaDueTimestamp(task) {
    return this.getDidaDueDate(task)?.getTime() ?? Number.MAX_SAFE_INTEGER;
  }
  getDidaPriorityRank(task) {
    return task.priority ?? 0;
  }
  getDidaPriorityLabel(task) {
    const p = task.priority ?? 0;
    if (p >= 5) return "\u9AD8";
    if (p >= 3) return "\u4E2D";
    if (p >= 1) return "\u4F4E";
    return "";
  }
  formatDidaDueText(task) {
    const dueDate = this.getDidaDueDate(task);
    if (!dueDate) return "\u672A\u5B89\u6392";
    return `${formatDateOnly(dueDate)} \u622A\u6B62`;
  }
  renderDidaTaskRow(container, task) {
    const row = container.createDiv({ cls: "act-dida-task" });
    row.setAttr("data-priority", String(task.priority ?? 0));
    const check = row.createDiv({ cls: "act-dida-check" });
    check.setAttr("role", "button");
    check.setAttr("aria-label", "\u5B8C\u6210\u4EFB\u52A1");
    check.setAttr("title", "\u5B8C\u6210\u4EFB\u52A1");
    check.addEventListener("click", async (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (row.hasClass("is-completing")) return;
      row.addClass("is-completing");
      const completed = await this.plugin.completeDidaTask(task.id, task.projectId ?? "");
      if (completed) {
        this.invalidateDidaActiveCache();
        await this.render();
      } else {
        row.removeClass("is-completing");
      }
    });
    check.createDiv();
    const body = row.createDiv({ cls: "act-dida-body" });
    const titleEl = body.createDiv({ text: normalizeInlineText(task.title), cls: "act-dida-title" });
    const priorityLabel = this.getDidaPriorityLabel(task);
    if (priorityLabel) titleEl.createSpan({ text: priorityLabel, cls: "act-dida-priority" });
    const overdue = this.isOverdueDidaTask(task);
    if (overdue) titleEl.createSpan({ text: "\u5DF2\u8FC7\u671F", cls: "act-dida-overdue" });
    const dueText = this.formatDidaDueText(task);
    if (dueText !== "\u672A\u5B89\u6392") body.createDiv({ text: dueText, cls: `act-dida-due ${overdue ? "is-overdue" : ""}` });
    const actions = row.createDiv({ cls: "act-dida-task-actions" });
    this.didaTaskActionButton(actions, "\u7F16\u8F91\u4EFB\u52A1", "pencil", () => this.plugin.editDidaTask(task));
    this.didaTaskActionButton(actions, "\u5220\u9664\u4EFB\u52A1", "trash-2", async () => {
      const title = normalizeInlineText(task.title);
      const confirmed = window.confirm(`\u786E\u5B9A\u5220\u9664\u6EF4\u7B54\u6E05\u5355\u4EFB\u52A1\u300C${title}\u300D\u5417\uFF1F

\u5220\u9664\u540E\u65E0\u6CD5\u4ECE\u9996\u9875\u6062\u590D\u3002`);
      if (!confirmed) return;
      if (row.hasClass("is-mutating")) return;
      row.addClass("is-mutating");
      const deleted = await this.plugin.deleteDidaTask(task.id, task.projectId ?? "inbox");
      if (deleted) {
        this.invalidateDidaActiveCache();
        await this.render();
      } else {
        row.removeClass("is-mutating");
      }
    });
    const desc = normalizeInlineText(task.content ?? task.desc ?? "");
    if (desc) body.createDiv({ text: desc, cls: "act-dida-desc" });
  }
  didaTaskActionButton(container, label, icon, onClick) {
    const button = container.createEl("button", { cls: "act-dida-task-action", attr: { type: "button", "aria-label": label, title: label } });
    (0, import_obsidian.setIcon)(button, icon);
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      void onClick();
    });
  }
  async renderWeeklyFlow(container) {
    const section = this.section(container, "12\u5468\u6D41\u7A0B", "12\u5468 \xB7 \u6D41\u7A0B");
    this.sectionInfo(section, {
      source: `${this.F.cycle} \u5468\u671F\u6587\u4EF6 + ${this.F.weekly} \u672C\u5468\u5468\u8BB0`,
      rule: "5 \u6B65\u6D41\u7A0B\u5224\u65AD\uFF1A\u542F\u52A8=\u76EE\u6807\u6587\u4EF6\u542B G1 \u2192 \u5468\u8BA1\u5212=\u5468\u8BB0\u542B [\u672C\u5468\u7B56\u7565\u6267\u884C] \u2192 \u6267\u884C=\u975E\u5468\u516D\u4E14\u5DF2\u6709\u5468\u8BA1\u5212 \u2192 \u5468\u8BC4\u5206=\u5468\u8BB0\u542B\u6267\u884C\u5206\u4E14\u5DF2\u586B\u5199 \u2192 \u4E0B\u5468\u671F=\u4E0B\u4E00\u4E2A 12 \u5468\u6587\u4EF6\u542B G1\u3002\u7EFF\u8272\u9AD8\u4EAE\u5F53\u524D\u5E94\u5173\u6CE8\u7684\u6B65\u9AA4\u3002"
    });
    const today = /* @__PURE__ */ new Date();
    const year = today.getFullYear();
    const ci = getCycleInfo(today, this.plugin.settings.cycleMode);
    const yearCycle = ci.cycle;
    const nextCycle = getNextYearCycle(year, yearCycle);
    const weekOfCycle = ci.weekOfCycle;
    const weekId = formatWeekId(today);
    const cyclePath = `${this.F.cycle}/${year}-${yearCycle}.md`;
    const nextCyclePath = `${this.F.cycle}/${nextCycle.year}-${nextCycle.cycle}.md`;
    const weekPath = `${this.F.weekly}/${weekId}.md`;
    const cycleFile = this.app.vault.getAbstractFileByPath(cyclePath);
    const nextCycleFile = this.app.vault.getAbstractFileByPath(nextCyclePath);
    const weekFile = this.app.vault.getAbstractFileByPath(weekPath);
    let cycleStarted = false;
    let nextCycleStarted = false;
    let weekPlanDone = false;
    let weekRatingDone = false;
    let cycleReviewDone = false;
    if (cycleFile instanceof import_obsidian.TFile) {
      const content = await this.app.vault.cachedRead(cycleFile);
      cycleStarted = content.includes("### G1");
      cycleReviewDone = content.includes("\u5468\u671F\u603B\u7ED3") && content.match(/周期总结[：:]\s*\n\s*>/) === null;
    } else {
      await this.plugin.ensureCycleFile(`${year}-${yearCycle}`);
      const recreated = this.app.vault.getAbstractFileByPath(cyclePath);
      if (recreated instanceof import_obsidian.TFile) {
        const content = await this.app.vault.cachedRead(recreated);
        cycleStarted = content.includes("### G1");
      }
    }
    if (nextCycleFile instanceof import_obsidian.TFile) {
      const content = await this.app.vault.cachedRead(nextCycleFile);
      nextCycleStarted = content.includes("### G1");
    }
    if (weekFile instanceof import_obsidian.TFile) {
      const content = await this.app.vault.cachedRead(weekFile);
      weekPlanDone = content.includes("\u672C\u5468\u7B56\u7565\u6267\u884C");
      const exec = content.match(/执行分[：:]\s*(.+)/);
      weekRatingDone = Boolean(exec?.[1] && !exec[1].includes("\u5F85\u5468\u672B") && !exec[1].includes("\u5468\u672B\u586B\u5165"));
    }
    const isSaturday = today.getDay() === 6;
    const steps = [
      { label: "\u542F\u52A8", done: cycleStarted, current: weekOfCycle === 1, path: cyclePath },
      { label: "\u5468\u8BA1\u5212", done: weekPlanDone, current: isSaturday && !weekPlanDone, path: weekPath },
      { label: "\u6267\u884C", done: false, current: !isSaturday && weekPlanDone && !weekRatingDone, path: weekPath },
      { label: "\u5468\u8BC4\u5206", done: weekRatingDone, current: isSaturday && weekPlanDone && !weekRatingDone, path: weekPath },
      { label: nextCycle.cycle, done: nextCycleStarted, current: weekOfCycle >= ci.totalWeeks && cycleReviewDone && !nextCycleStarted, path: nextCyclePath }
    ];
    const row = section.createDiv({ cls: "act-flow" });
    for (const step of steps) {
      const el = row.createEl("button", { text: step.label, cls: `act-flow-step ${step.done ? "is-done" : ""} ${step.current ? "is-active" : ""}` });
      el.addEventListener("click", () => this.plugin.openPath(step.path));
    }
    const current = steps.find((s) => s.current);
    section.createDiv({ text: current ? `\u73B0\u5728\u5E94\u5173\u6CE8\uFF1A${current.label}` : "\u672C\u5468\u6D41\u7A0B\u5DF2\u5B8C\u6210\uFF0C\u7EE7\u7EED\u6267\u884C\u7B56\u7565", cls: "act-hint" });
  }
  /* ========= CARD TAB (C 层 · 知识) ========= */
  async renderCardTab(container) {
    const grid = container.createDiv({ cls: "act-panel-grid" });
    const main = grid.createDiv({ cls: "act-panel-main" });
    const side = grid.createDiv({ cls: "act-panel-side" });
    await this.renderIndexCardOverview(main);
    await this.renderCardOverview(side);
    await this.renderRecentCards(side);
  }
  async renderIndexCardOverview(container) {
    const section = this.section(container, "\u4E3B\u9898\u7D22\u5F15", "\u77E5\u8BC6 \xB7 \u7D22\u5F15");
    this.smallAction(section, "\u65B0\u589E\u7D22\u5F15", () => this.plugin.captureIndexCard());
    this.sectionInfo(section, {
      source: `${this.F.indexCard} \u4E0B\u7684\u7D22\u5F15\u5361\u6587\u4EF6`,
      rule: "\u6309\u5B50\u6587\u4EF6\u5939\uFF08\u4E3B\u9898\u7D22\u5F15 / \u4EBA\u7269\u7D22\u5F15\uFF09\u5206\u7EC4\u5C55\u793A\u3002\u6BCF\u5F20\u7D22\u5F15\u5361\u663E\u793A\u88AB\u6838\u5FC3\u5361 index \u5C5E\u6027\u5F15\u7528\u7684\u6B21\u6570\u3002"
    });
    const folder = this.app.vault.getAbstractFileByPath(this.F.indexCard);
    if (!(folder instanceof import_obsidian.TFolder)) {
      this.empty(section, "\u7D22\u5F15\u5361\u6587\u4EF6\u5939\u4E0D\u5B58\u5728");
      return;
    }
    const mainFolder = this.app.vault.getAbstractFileByPath(this.F.mainCard);
    const indexRefCounts = /* @__PURE__ */ new Map();
    if (mainFolder instanceof import_obsidian.TFolder) {
      for (const file of this.collectMarkdownFiles(mainFolder)) {
        const fm = this.app.metadataCache.getFileCache(file)?.frontmatter;
        if (!fm?.["index"]) continue;
        const indexVal = fm["index"];
        const refs = Array.isArray(indexVal) ? indexVal : [indexVal];
        for (const ref of refs) {
          const name = String(ref).replace(/^\[\[|\]\]$/g, "").trim();
          if (name) indexRefCounts.set(name, (indexRefCounts.get(name) ?? 0) + 1);
        }
      }
    }
    for (const child of folder.children.sort((a, b) => a.name.localeCompare(b.name, "zh-CN"))) {
      if (!(child instanceof import_obsidian.TFolder)) continue;
      const files = this.collectMarkdownFiles(child).sort((a, b) => a.basename.localeCompare(b.basename, "zh-CN"));
      if (files.length === 0) continue;
      const groupEl = section.createDiv({ cls: "act-index-group" });
      groupEl.createDiv({ text: child.name.replace(/^[bkp]-/, "").replace(/-/g, " \xB7 "), cls: "act-index-group-label" });
      const chipRow = groupEl.createDiv({ cls: "act-chip-row" });
      for (const file of files) {
        const count = indexRefCounts.get(file.basename) ?? 0;
        const chip = chipRow.createEl("a", { cls: "act-index-chip", href: "#" });
        chip.createSpan({ text: file.basename.replace(/^[kbp]\d*-/, ""), cls: "act-index-chip-name" });
        if (count > 0) chip.createSpan({ text: String(count), cls: "act-index-chip-count" });
        chip.addEventListener("click", (e) => {
          e.preventDefault();
          this.plugin.openPath(file.path);
        });
      }
    }
    const topLevelFiles = folder.children.filter((c) => c instanceof import_obsidian.TFile && c.extension === "md");
    if (topLevelFiles.length > 0) {
      const chipRow = section.createDiv({ cls: "act-chip-row" });
      for (const file of topLevelFiles) {
        const chip = chipRow.createEl("a", { text: file.basename, cls: "act-index-chip", href: "#" });
        chip.addEventListener("click", (e) => {
          e.preventDefault();
          this.plugin.openPath(file.path);
        });
      }
    }
  }
  async renderCardOverview(container) {
    const section = this.section(container, "\u77E5\u8BC6\u5C42\u603B\u89C8", "\u77E5\u8BC6 \xB7 \u603B\u89C8", "dark");
    this.sectionInfo(section, {
      source: `${this.F.card} \u4E0B\u5404\u5B50\u6587\u4EF6\u5939\u7684 Markdown \u6587\u4EF6\u6570`,
      rule: "\u9012\u5F52\u7EDF\u8BA1\u6BCF\u4E2A\u5B50\u6587\u4EF6\u5939\u4E2D\u7684 .md \u6587\u4EF6\u6570\u91CF\u3002",
      props: [
        { name: "\u6838\u5FC3\u5361 (24)", desc: "\u7ECF\u8FC7\u6DF1\u5EA6\u601D\u8003\u63D0\u70BC\u7684\u6C38\u4E45\u7B14\u8BB0" },
        { name: "\u9605\u8BFB\u5361 (23)", desc: "\u6765\u6E90\u4E66\u7C4D/\u6587\u7AE0\u7684\u9605\u8BFB\u7B14\u8BB0" },
        { name: "\u7D22\u5F15\u5361 (22)", desc: "\u8FDE\u63A5\u591A\u5F20\u5361\u7247\u7684\u4E3B\u9898\u5165\u53E3" },
        { name: "\u65B0\u5361\u6682\u5B58 (21)", desc: "\u5C1A\u672A\u5F52\u7C7B\u7684\u65B0\u7B14\u8BB0" }
      ]
    });
    const dvp = this.plugin.settings.dvPaths;
    const vis = this.plugin.settings.cardVisibility ?? {};
    const allFolders = [
      { key: "mainCard", path: this.F.mainCard, label: "\u6838\u5FC3\u5361", color: "green", dv: dvp.mainCard },
      { key: "bibCard", path: this.F.bibCard, label: "\u9605\u8BFB\u5361", color: "purple", dv: dvp.bibCard },
      { key: "indexCard", path: this.F.indexCard, label: "\u7D22\u5F15\u5361", color: "default", dv: dvp.indexCard },
      { key: "knowledgeCard", path: this.F.knowledgeCard, label: "\u77E5\u8BC6\u5361", color: "blue", dv: dvp.knowledgeCard },
      { key: "sessionCard", path: this.F.sessionCard, label: "\u8FC7\u7A0B\u8BB0\u5F55", color: "orange", dv: dvp.sessionCard },
      { key: "newCard", path: this.F.newCard, label: "\u65B0\u5361\u6682\u5B58", color: "default", dv: dvp.newCard }
    ];
    const folders = allFolders.filter((f) => vis[f.key] !== false && f.path);
    const stats = section.createDiv({ cls: "act-analytics-platforms" });
    for (const f of folders) {
      const folder = this.app.vault.getAbstractFileByPath(f.path);
      const count = folder instanceof import_obsidian.TFolder ? this.collectMarkdownFiles(folder).length : 0;
      const card = stats.createDiv({ cls: `act-platform-card${f.dv ? " is-clickable" : ""}` });
      card.setAttribute("data-color", f.color);
      card.createDiv({ text: String(count), cls: "act-platform-value" });
      card.createDiv({ text: f.label, cls: "act-platform-name" });
      if (f.dv) card.addEventListener("click", () => this.plugin.openPath(f.dv));
    }
  }
  async renderRecentCards(container) {
    const section = this.section(container, "\u6700\u8FD1\u5199\u7684\u5361\u7247", "\u77E5\u8BC6 \xB7 \u6700\u8FD1");
    this.smallAction(section, "\u65B0\u589E\u5361\u7247", () => this.plugin.captureKnowledgeCard());
    this.sectionInfo(section, {
      source: `${this.F.mainCard} \u4E0E ${this.F.bibCard} \u6309\u4FEE\u6539\u65F6\u95F4\u6392\u5E8F`,
      rule: "\u53D6\u6700\u8FD1\u4FEE\u6539\u7684 10 \u5F20\u5361\u7247\uFF0C\u8BFB\u53D6 frontmatter \u5C5E\u6027\u5C55\u793A\u3002",
      props: [
        { name: "created", desc: "\u5361\u7247\u521B\u5EFA\u65E5\u671F" },
        { name: "index", desc: "\u7D22\u5F15\u5361\u53CC\u94FE\uFF0C\u6307\u5411\u6240\u5C5E\u4E3B\u9898" },
        { name: "\u626B\u63CF\u5361\u7247", desc: "\u5173\u8054\u7684\u626B\u63CF\u56FE\u7247\u6587\u4EF6\u540D" }
      ]
    });
    const allCards = [];
    for (const folderPath of [this.F.mainCard, this.F.bibCard, this.F.knowledgeCard, this.F.sessionCard]) {
      const folder = this.app.vault.getAbstractFileByPath(folderPath);
      if (folder instanceof import_obsidian.TFolder) allCards.push(...this.collectMarkdownFiles(folder));
    }
    allCards.sort((a, b) => b.stat.mtime - a.stat.mtime);
    const recent = allCards.slice(0, 5);
    if (recent.length === 0) {
      this.empty(section, "\u8FD8\u6CA1\u6709\u6838\u5FC3\u5361\u6216\u9605\u8BFB\u5361");
      return;
    }
    const columns = [
      { key: "title", label: "\u6807\u9898" },
      { key: "type", label: "\u7C7B\u578B", width: "50px" },
      { key: "created", label: "\u521B\u5EFA", width: "72px" },
      { key: "index", label: "\u7D22\u5F15" },
      { key: "modified", label: "\u4FEE\u6539", width: "72px" }
    ];
    const rows = [];
    for (const file of recent) {
      const isMain = file.path.startsWith(this.F.mainCard);
      const fm = this.app.metadataCache.getFileCache(file)?.frontmatter ?? {};
      const indexVal = fm["index"];
      let indexStr = "\u2014";
      if (Array.isArray(indexVal)) indexStr = indexVal.map((v) => String(v).replace(/^\[\[|\]\]$/g, "")).join(", ");
      else if (indexVal) indexStr = String(indexVal).replace(/^\[\[|\]\]$/g, "");
      const created = fm["created"] ? String(fm["created"]).slice(0, 10) : "\u2014";
      rows.push({
        data: {
          title: file.basename,
          type: isMain ? "\u6838\u5FC3" : "\u9605\u8BFB",
          created,
          index: indexStr,
          modified: new Date(file.stat.mtime).toLocaleDateString("zh-CN", { month: "2-digit", day: "2-digit" })
        },
        onClick: () => this.plugin.openPath(file.path)
      });
    }
    this.renderDataTable(section, columns, rows);
  }
  /* ========= TIME TAB (T 层 · 方向) ========= */
  async renderTimeTab(container) {
    const grid = container.createDiv({ cls: "act-panel-grid" });
    const main = grid.createDiv({ cls: "act-panel-main" });
    const side = grid.createDiv({ cls: "act-panel-side" });
    await this.renderTimeQuickActions(main);
    await this.renderCurrentCycleGoals(main);
    await this.renderWeeklyFlow(main);
    await this.renderVisionSummary(side);
    await this.renderWeeklyHistory(side);
    await this.renderMonthlySummary(side);
  }
  async renderTimeQuickActions(container) {
    const section = this.section(container, "时间笔记", "方向 \xB7 快捷", "dark");
    const group = section.createDiv({ cls: "act-action-btn-group" });
    const today = /* @__PURE__ */ new Date();
    const dailyPath = getDailyPath(this.F.daily, today);
    const weekId = formatWeekId(today);
    const weekPath = `${this.F.weekly}/${weekId}.md`;
    const ci = getCycleInfo(today, this.plugin.settings.cycleMode);
    const cycleId = `${today.getFullYear()}-${ci.cycle}`;
    const cyclePath = `${this.F.cycle}/${cycleId}.md`;
    const dailyBtn = group.createEl("button", { text: "新增今日日志", cls: "act-small-action", attr: { type: "button" } });
    dailyBtn.addEventListener("click", async () => {
      await this.plugin.openOrCreateDailyByDate();
      await this.render();
    });
    const weeklyBtn = group.createEl("button", { text: "新增本周周记", cls: "act-small-action", attr: { type: "button" } });
    weeklyBtn.addEventListener("click", async () => {
      await this.plugin.openOrCreateWeeklyByDate();
      await this.render();
    });
    const cycleBtn = group.createEl("button", { text: "新增本周期计划", cls: "act-small-action", attr: { type: "button" } });
    cycleBtn.addEventListener("click", async () => {
      await this.plugin.openOrCreateCycleByDate();
      await this.render();
    });
    const monthlyBtn = group.createEl("button", { text: "新增本月总结", cls: "act-small-action", attr: { type: "button" } });
    monthlyBtn.addEventListener("click", async () => {
      await this.plugin.openOrCreateMonthlySummary();
      await this.render();
    });
    const existingDaily = this.app.vault.getAbstractFileByPath(dailyPath);
    const existingWeekly = this.app.vault.getAbstractFileByPath(weekPath);
    const existingCycle = this.app.vault.getAbstractFileByPath(cyclePath);
    const existingMonthly = this.app.vault.getAbstractFileByPath(`${this.F.monthly}/${today.getFullYear()}/${pad(today.getMonth() + 1)}.md`);
    if (existingDaily instanceof import_obsidian.TFile) dailyBtn.setText("打开今日日志");
    if (existingWeekly instanceof import_obsidian.TFile) weeklyBtn.setText("打开本周周记");
    if (existingCycle instanceof import_obsidian.TFile) cycleBtn.setText("打开本周期计划");
    if (existingMonthly instanceof import_obsidian.TFile) monthlyBtn.setText("打开本月总结");
  }
  async renderCurrentCycleGoals(container) {
    const today = /* @__PURE__ */ new Date();
    const ci = getCycleInfo(today, this.plugin.settings.cycleMode);
    const yearCycle = ci.cycle;
    const year = today.getFullYear();
    const cyclePath = `${this.F.cycle}/${year}-${yearCycle}.md`;
    const weekOfCycle = ci.weekOfCycle;
    const section = this.section(container, `${year}-${yearCycle} \u5341\u4E8C\u5468\u76EE\u6807`, "\u65B9\u5411 \xB7 \u76EE\u6807", "dark");
    this.sectionInfo(section, {
      source: cyclePath,
      rule: "\u8BFB\u53D6\u5468\u671F\u6587\u4EF6\u4E2D ### G1 - / G2 - \u683C\u5F0F\u7684\u76EE\u6807\uFF0C\u81EA\u52A8\u8BC6\u522B\u76EE\u6807\u533A\u5757\u5185\u7684 [[\u53CC\u94FE]] \u5E76\u5339\u914D\u884C\u52A8\u6A21\u5757\u4E2D\u7684\u4EFB\u52A1\u7B14\u8BB0\uFF08\u9700\u6709 a-\u4EFB\u52A1\u7B14\u8BB0 \u6807\u7B7E\uFF09\u3002\u70B9\u51FB\u4EFB\u52A1\u540D\u53EF\u8DF3\u8F6C\u5230\u884C\u52A8\u6A21\u5757\u3002",
      props: [
        { name: "### G1/G2/G3", desc: "\u76EE\u6807\u6807\u9898" },
        { name: "[[\u4EFB\u52A1\u540D]]", desc: "\u76EE\u6807\u533A\u5757\u5185\u7684\u53CC\u94FE\uFF0C\u81EA\u52A8\u5173\u8054\u4EFB\u52A1\u7B14\u8BB0" },
        { name: "\u8FDB\u5EA6\u6761", desc: "\u5F53\u524D\u5468\u6570 / 12 \u5468" }
      ]
    });
    this.smallAction(section, "\u6253\u5F00\u76EE\u6807\u7B14\u8BB0", () => this.plugin.openPath(cyclePath));
    const file = this.app.vault.getAbstractFileByPath(cyclePath);
    if (!(file instanceof import_obsidian.TFile)) {
      await this.plugin.ensureCycleFile(`${year}-${yearCycle}`);
      const recreated = this.app.vault.getAbstractFileByPath(cyclePath);
      if (!(recreated instanceof import_obsidian.TFile)) {
        this.empty(section, "\u5F53\u524D\u5468\u671F\u76EE\u6807\u5C1A\u672A\u521B\u5EFA");
        return;
      }
    }
    const content = await this.app.vault.cachedRead(file);
    const progressBar = section.createDiv({ cls: "act-cycle-progress" });
    const bar = progressBar.createDiv({ cls: "act-cycle-bar" });
    const fill = bar.createDiv({ cls: "act-cycle-fill" });
    fill.style.width = `${Math.round(weekOfCycle / ci.totalWeeks * 100)}%`;
    progressBar.createDiv({ text: `\u7B2C ${weekOfCycle} \u5468 / ${ci.totalWeeks} \u5468`, cls: "act-cycle-label" });
    const actionTasks = await this.parseActionTasks();
    const taskByName = /* @__PURE__ */ new Map();
    for (const t of actionTasks) taskByName.set(t.title, t);
    const lines = content.split("\n");
    const goalSections = [];
    let current = null;
    for (const line of lines) {
      const goalMatch = line.match(/^###\s+(G\s*\d+)\s*[-–—：:]\s*(.+)/);
      if (goalMatch) {
        if (current) goalSections.push(current);
        current = { id: goalMatch[1].replace(/\s+/g, ""), title: goalMatch[2].trim(), links: [] };
      } else if (line.match(/^###?\s+/) && current) {
        goalSections.push(current);
        current = null;
      }
      if (current) {
        const wikilinks = line.matchAll(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g);
        for (const m of wikilinks) {
          const name = m[1].trim();
          if (taskByName.has(name) && !current.links.includes(name)) current.links.push(name);
        }
      }
    }
    if (current) goalSections.push(current);
    if (goalSections.length === 0) {
      this.empty(section, "\u76EE\u6807\u7B14\u8BB0\u4E2D\u672A\u627E\u5230 G1/G2/G3 \u683C\u5F0F\u7684\u76EE\u6807");
      return;
    }
    for (const goal of goalSections) {
      const goalBox = section.createDiv({ cls: "act-goal-box" });
      const goalHead = goalBox.createDiv({ cls: "act-goal-head" });
      goalHead.createSpan({ text: goal.id, cls: "act-badge" });
      const goalLink = goalHead.createEl("a", { text: goal.title, cls: "act-goal-title", href: "#" });
      goalLink.addEventListener("click", (e) => {
        e.preventDefault();
        this.plugin.openPath(cyclePath);
      });
      if (goal.links.length > 0) {
        const taskList = goalBox.createDiv({ cls: "act-goal-tasks" });
        for (const linkName of goal.links) {
          const task = taskByName.get(linkName);
          if (!task) continue;
          const status = this.getActionStatus(task);
          const statusInfo = _ActWorkspaceView.ACTION_STATUSES.find((s) => s.css === status);
          const taskRow = taskList.createDiv({ cls: "act-goal-task-row" });
          if (statusInfo) {
            taskRow.createSpan({ text: statusInfo.label, cls: `act-goal-task-status is-${status}` });
          }
          const taskLink = taskRow.createEl("a", { text: task.title, cls: "act-goal-task-name", href: "#" });
          taskLink.addEventListener("click", (e) => {
            e.preventDefault();
            this.selectedProgressTaskPath = task.filePath;
            this.activeTab = "action";
            this.render();
          });
        }
      }
    }
  }
  async renderVisionSummary(container) {
    const section = this.section(container, "\u613F\u666F", "\u65B9\u5411 \xB7 \u613F\u666F");
    this.sectionInfo(section, {
      source: this.F.vision,
      rule: "\u5217\u51FA\u613F\u666F\u6587\u4EF6\u5939\u4E2D\u7684 .md \u6587\u4EF6\uFF0C\u6309\u4FEE\u6539\u65F6\u95F4\u964D\u5E8F\uFF0C\u6700\u591A\u663E\u793A 3 \u4E2A\u3002"
    });
    const folder = this.app.vault.getAbstractFileByPath(this.F.vision);
    if (!(folder instanceof import_obsidian.TFolder)) {
      this.empty(section, "\u613F\u666F\u6587\u4EF6\u5939\u4E0D\u5B58\u5728");
      return;
    }
    const files = this.collectMarkdownFiles(folder).sort((a, b) => b.stat.mtime - a.stat.mtime);
    if (files.length === 0) {
      this.empty(section, "\u8FD8\u6CA1\u6709\u5199\u613F\u666F\u4FE1");
      return;
    }
    for (const file of files.slice(0, 3)) {
      const row = section.createDiv({ cls: "act-published-row" });
      const link = row.createEl("a", { text: file.basename, cls: "act-file-title", href: "#" });
      link.addEventListener("click", (event) => {
        event.preventDefault();
        this.plugin.openPath(file.path);
      });
    }
  }
  async renderWeeklyHistory(container) {
    const section = this.section(container, "\u6700\u8FD1\u5468\u8BB0", "\u65B9\u5411 \xB7 \u5468\u8BB0");
    this.sectionInfo(section, {
      source: `${this.F.weekly} \u6700\u8FD1 8 \u5468`,
      rule: "\u5339\u914D\u6587\u4EF6\u540D YYYY-Wxx.md\uFF0C\u6309\u6587\u4EF6\u540D\u5012\u5E8F\u3002\u8BFB\u53D6 [\u672C\u5468\u8BA1\u5212] \u533A\u5757\u7EDF\u8BA1\u5DF2\u5B8C\u6210/\u672A\u5B8C\u6210\u4EFB\u52A1\u6570\u3002",
      props: [
        { name: "\u672C\u5468\u8BA1\u5212", desc: "\u590D\u9009\u6846\u533A\u5757\uFF0C\u7EDF\u8BA1\u5B8C\u6210\u72B6\u6001" },
        { name: "\u65E5\u671F\u8303\u56F4", desc: "\u4ECE\u5468\u8BB0\u6587\u4EF6\u540D\u63A8\u7B97\u7684\u5468\u4E00\u81F3\u5468\u65E5" }
      ]
    });
    const folder = this.app.vault.getAbstractFileByPath(this.F.weekly);
    if (!(folder instanceof import_obsidian.TFolder)) {
      this.empty(section, "\u5468\u8BB0\u6587\u4EF6\u5939\u4E0D\u5B58\u5728");
      return;
    }
    const files = this.collectMarkdownFiles(folder).filter((f) => /^\d{4}-W\d{2}\.md$/.test(f.name)).sort((a, b) => b.name.localeCompare(a.name)).slice(0, 8);
    if (files.length === 0) {
      this.empty(section, "\u8FD8\u6CA1\u6709\u521B\u5EFA\u5468\u8BB0");
      return;
    }
    const columns = [
      { key: "week", label: "\u5468\u8BB0", width: "80px" },
      { key: "range", label: "\u65E5\u671F\u8303\u56F4" },
      { key: "open", label: "\u5F85\u529E", width: "56px" },
      { key: "status", label: "\u72B6\u6001", width: "56px" }
    ];
    const rows = [];
    for (const file of files) {
      const content = await this.app.vault.cachedRead(file);
      const allTasks = parseCheckboxesInSection(content, "\u672C\u5468\u8BA1\u5212");
      const openTasks = countOpenTasks(allTasks);
      const doneTasks = allTasks.length - openTasks;
      const weekId = file.basename.replace(".md", "");
      rows.push({
        data: {
          week: weekId,
          range: formatWeekRange(weekId),
          open: openTasks > 0 ? `${openTasks}` : "0",
          status: openTasks === 0 && allTasks.length > 0 ? "\u5DF2\u5B8C\u6210" : openTasks > 0 ? "\u8FDB\u884C\u4E2D" : "\u65E0\u8BA1\u5212"
        },
        onClick: () => this.plugin.openPath(file.path)
      });
    }
    this.renderDataTable(section, columns, rows);
  }
  async renderMonthlySummary(container) {
    const section = this.section(container, "月度总结", "方向 \xB7 月度");
    this.sectionInfo(section, {
      source: this.F.monthly,
      rule: "每月创建一个 Markdown 月度绩效总结文件，包含绩效评分和月度工作计划分解两个部分。点击链接打开对应月份的总结表。"
    });
    const folder = this.app.vault.getAbstractFileByPath(this.F.monthly);
    if (!(folder instanceof import_obsidian.TFolder)) {
      this.empty(section, "月度总结文件夹不存在");
      return;
    }
    const files = this.collectMarkdownFiles(folder).filter((f) => /^\d{2}\.md$/.test(f.name)).sort((a, b) => b.path.localeCompare(a.path));
    if (files.length === 0) {
      this.empty(section, "还没有创建月度总结");
      return;
    }
    for (const file of files.slice(0, 12)) {
      const row = section.createDiv({ cls: "act-published-row" });
      const year = file.path.split("/").slice(-2, -1)[0] || "";
      const label = `${year}-${file.basename}`;
      const link = row.createEl("a", { text: label, cls: "act-file-title", href: "#" });
      link.addEventListener("click", (event) => {
        event.preventDefault();
        this.plugin.openPath(file.path);
      });
    }
  }
  async parseActionTasks() {
    const folders = [
      { path: this.F.focusAction, id: "11" },
      { path: this.F.activeAction, id: "12" }
    ];
    const tasks = [];
    for (const folder of folders) {
      const folderObj = this.app.vault.getAbstractFileByPath(folder.path);
      if (!(folderObj instanceof import_obsidian.TFolder)) continue;
      for (const child of folderObj.children) {
        if (!(child instanceof import_obsidian.TFile) || child.extension !== "md") continue;
        const content = await this.app.vault.cachedRead(child);
        const { tags, aiNote, personalNote, deadline, priority } = parseFrontmatterAction(content);
        if (!tags.includes("a-\u4EFB\u52A1\u7B14\u8BB0")) continue;
        const entries = extractProgressEntries(content, this.plugin.settings.progressLog.heading);
        const latestProgressAt = entries[0] ? parseProgressMarkerTime(entries[0].marker) : Number.NaN;
        const todos = content.split("\n").filter((line) => /^[-*]\s*\[ \]\s*/.test(line)).map((line) => line.replace(/^[-*]\s*\[ \]\s*/, "").trim());
        tasks.push({
          title: child.basename,
          aiNote,
          personalNote,
          deadline,
          priority,
          tags,
          isTracked: tags.includes("a1-\u8981\u4E8B\u63A8\u8FDB"),
          todos,
          filePath: child.path,
          folder: folder.id,
          latestProgressAt: Number.isNaN(latestProgressAt) ? null : latestProgressAt,
          latestProgressText: entries[0]?.text ?? "",
          progressCount: entries.length
        });
      }
    }
    return tasks;
  }
  collectMarkdownFiles(folder) {
    const files = [];
    for (const child of folder.children) {
      if (child instanceof import_obsidian.TFile && child.extension === "md") files.push(child);
      if (child instanceof import_obsidian.TFolder) files.push(...this.collectMarkdownFiles(child));
    }
    return files;
  }
  section(container, title, label = "", theme = "") {
    const section = container.createDiv({ cls: "act-section" });
    section.setAttribute("data-label", label);
    if (theme) section.setAttribute("data-theme", theme);
    section.createEl("h2", { text: title, cls: "act-section-title" });
    return section;
  }
  smallAction(container, label, onClick) {
    const action = container.createEl("button", { text: label, cls: "act-small-action" });
    action.addEventListener("click", onClick);
  }
  sectionInfo(section, info) {
    const title = section.querySelector(".act-section-title");
    if (!title) return;
    const trigger = createDiv({ cls: "act-info-trigger" });
    const iconEl = trigger.createSpan({ cls: "act-info-icon" });
    (0, import_obsidian.setIcon)(iconEl, "info");
    const popup = trigger.createDiv({ cls: "act-info-popup" });
    popup.createDiv({ text: "\u6570\u636E\u6765\u6E90", cls: "act-info-heading" });
    popup.createDiv({ text: info.source, cls: "act-info-text" });
    if (info.rule) {
      popup.createDiv({ text: "\u4F7F\u7528\u89C4\u5219", cls: "act-info-heading" });
      popup.createDiv({ text: info.rule, cls: "act-info-text" });
    }
    if (info.props && info.props.length > 0) {
      popup.createDiv({ text: "\u76F8\u5173\u5C5E\u6027", cls: "act-info-heading" });
      const tbl = popup.createEl("table", { cls: "act-info-props" });
      for (const p of info.props) {
        const row = tbl.createEl("tr");
        row.createEl("td", { text: p.name, cls: "act-info-prop-name" });
        row.createEl("td", { text: p.desc, cls: "act-info-prop-desc" });
      }
    }
    title.appendChild(trigger);
  }
  renderDataTable(container, columns, rows) {
    const wrapper = container.createDiv({ cls: "act-data-table-wrap" });
    const table = wrapper.createEl("table", { cls: "act-data-table" });
    const thead = table.createEl("thead");
    const hr = thead.createEl("tr");
    for (const col of columns) {
      const th = hr.createEl("th", { text: col.label });
      if (col.width) th.style.width = col.width;
    }
    const tbody = table.createEl("tbody");
    for (const row of rows) {
      const tr = tbody.createEl("tr");
      if (row.onClick) {
        tr.addClass("is-clickable");
        tr.addEventListener("click", row.onClick);
      }
      for (const col of columns) {
        const td = tr.createEl("td");
        if (col.cls) td.addClass(col.cls);
        td.setText(row.data[col.key] ?? "\u2014");
      }
    }
  }
  empty(container, text) {
    container.createDiv({ text, cls: "act-empty" });
  }
};
var COMMON_TASK_TEMPLATES = [
  {
    id: "vuln-fix",
    name: "漏扫修复闭环",
    steps: [
      "核对新漏扫报告并确认影响范围 #work/hzdz",
      "分派漏洞修复项并跟踪修复结果 #work/hzdz",
      "验证修复后的部署包并保留证据 #work/hzdz",
      "将修复结果发给张祖庆并确认接收 #work/hzdz"
    ]
  },
  {
    id: "api-integration",
    name: "接口联调",
    steps: [
      "确认接口入参与返回字段 #work/hzdz",
      "在测试环境完成接口联调 #work/hzdz",
      "记录联调问题并跟进修复 #work/hzdz",
      "回归验证并保留接口结果 #work/hzdz"
    ]
  },
  {
    id: "customer-data-check",
    name: "客户数据核查",
    steps: [
      "明确客户反馈的数据范围与异常表现 #work/hzdz",
      "对照原始表与接口结果定位差异 #work/hzdz",
      "将核查结论与待补数据反馈客户 #work/hzdz",
      "跟进客户确认并记录闭环结果 #work/hzdz"
    ]
  }
];
var CommonTaskTemplateSuggestModal = class extends import_obsidian.Modal {
  constructor(app, plugin) {
    super(app);
    this.plugin = plugin;
  }
  onOpen() {
    this.contentEl.createEl("h2", { text: "插入常用工作任务模板" });
    this.contentEl.createEl("p", { text: "选择后将步骤插入今日计划，并同步到过程区", cls: "act-support-lead" });
    for (const item of COMMON_TASK_TEMPLATES) {
      const button = this.contentEl.createEl("button", { text: `${item.name}（${item.steps.length} 步）` });
      button.style.display = "block";
      button.style.width = "100%";
      button.style.marginBottom = "8px";
      button.addEventListener("click", () => {
        this.close();
        void this.plugin.insertCommonTaskTemplate(item.id);
      });
    }
  }
  onClose() {
    this.contentEl.empty();
  }
};
var CompletionResultModal = class extends import_obsidian.Modal {
  constructor(app, taskText, onDone, evidence = [], selected = []) {
    super(app);
    this.taskText = taskText;
    this.onDone = onDone;
    this.evidence = evidence;
    this.selectedEvidence = new Set(selected);
    this.finished = false;
  }
  onOpen() {
    this.contentEl.createEl("h2", { text: "补一句完成结果（可选）" });
    this.contentEl.createEl("p", { text: this.taskText, cls: "act-support-lead" });
    const textarea = this.contentEl.createEl("textarea");
    textarea.placeholder = "结果、数据或结论；证据可在下方勾选。Ctrl/Cmd + Enter 保存";
    textarea.rows = 4;
    textarea.style.width = "100%";
    textarea.style.resize = "vertical";
    if (this.evidence.length) {
      this.contentEl.createEl("p", { text: "关联证据（可选）", cls: "act-support-lead" });
      const list = this.contentEl.createDiv();
      list.style.maxHeight = "150px";
      list.style.overflowY = "auto";
      for (const path of this.evidence) {
        const label = list.createEl("label");
        label.style.display = "block";
        label.style.marginBottom = "4px";
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = this.selectedEvidence.has(path);
        checkbox.addEventListener("change", () => {
          if (checkbox.checked) this.selectedEvidence.add(path);
          else this.selectedEvidence.delete(path);
        });
        label.appendChild(checkbox);
        label.appendText(` ${path.split("/").pop()}`);
      }
    }
    const finish = (save) => {
      if (this.finished) return;
      this.finished = true;
      if (!save) this.onDone(null);
      else {
        const text = textarea.value.trim();
        const evidence = [...this.selectedEvidence];
        this.onDone(text || evidence.length ? { text, evidence } : null);
      }
      this.close();
    };
    textarea.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        finish(true);
      }
    });
    const buttons = this.contentEl.createDiv();
    buttons.style.display = "flex";
    buttons.style.justifyContent = "flex-end";
    buttons.style.gap = "8px";
    buttons.style.marginTop = "12px";
    const skip = buttons.createEl("button", { text: "跳过" });
    skip.addEventListener("click", () => finish(false));
    const save = buttons.createEl("button", { text: "保存结果" });
    save.addEventListener("click", () => finish(true));
    window.setTimeout(() => textarea.focus(), 50);
  }
  onClose() {
    this.contentEl.empty();
    if (!this.finished) {
      this.finished = true;
      this.onDone(null);
    }
  }
};

/* ==================== 过程块卡片化渲染（纯渲染层，不改 md 源文件） ==================== */
var ACT_ANCHOR_OPEN_RE = /^<!--\s*act:block\s+id="([a-z0-9]+)"\s*-->$/;
var ACT_ANCHOR_CLOSE_RE = /^<!--\s*\/act:block\s*-->$/;
var ACT_ANCHOR_ANY_RE = /^<!--\s*\/?act:block\b/;
var ACT_CM_FORCE_EFFECT = null;
var ACT_PLUGIN_REF = null;

function actScanBlocks(lines) {
  var blocks = [];
  var open = null;
  for (var i = 0; i < lines.length; i++) {
    var t = (lines[i] || "").trim();
    var om = t.match(ACT_ANCHOR_OPEN_RE);
    if (om) { open = { id: om[1], openIdx: i }; continue; }
    if (ACT_ANCHOR_CLOSE_RE.test(t)) {
      if (open) { blocks.push({ id: open.id, openIdx: open.openIdx, closeIdx: i }); open = null; }
    }
  }
  return blocks;
}

function actBlockStateFromLines(lines, block) {
  var done = false, partial = false, blocked = false;
  for (var i = block.openIdx + 1; i < block.closeIdx; i++) {
    var t = lines[i] || "";
    if (/[-*]\s+\[[xX]\]\s/.test(t)) done = true;
    if (/\/\/部分/.test(t)) partial = true;
    if (/\/\/等\S/.test(t)) blocked = true;
  }
  if (done) return "done";
  if (blocked) return "blocked";
  if (partial) return "partial";
  return "open";
}

var ZiyanActWorkbenchPlugin = class extends import_obsidian.Plugin {
  constructor() {
    super(...arguments);
    this.settings = DEFAULT_SETTINGS;
    this.completedDidaSyncing = false;
    this.dailyProcessSnap = /* @__PURE__ */ new Map();
    this.pendingSeedSubs = null;
    this.themeStyleEl = null;
    this.lastUpdateCheck = 0;
  }
  get F() {
    return this.settings.folders;
  }
  async onload() {
    await this.loadSettings();
    await this.applyTheme();
    this.registerProcessCardRendering();
    this.captureBridge = new ActCaptureBridge(this);
    await this.captureBridge.initCapture();
    this.addSettingTab(new ActWorkspaceSettingTab(this.app, this));
    this.registerView(VIEW_TYPE, (leaf) => new ActWorkspaceView(leaf, this));
    this.addRibbonIcon("layout-dashboard", "\u5B50\u8A00 ACT \u5DE5\u4F5C\u53F0", () => this.activateView());
    this.addRibbonIcon("pencil", "\u95EA\u5FF5\u7C3F", () => {
      void this.captureBridge.activateView();
    });
    this.addCommand({
      id: "open-act-workspace",
      name: "\u6253\u5F00\u5B50\u8A00 ACT \u5DE5\u4F5C\u53F0",
      callback: () => this.activateView()
    });
    this.app.workspace.onLayoutReady(() => {
      window.setTimeout(() => {
        void this.activateView();
      }, STARTUP_AUTO_OPEN_DELAY_MS);
    });
    this.addCommand({
      id: "act-inject-focus-actions",
      name: "注入聚焦承诺行动到今日日报",
      callback: () => {
        void this.injectFocusActionsIntoToday();
      }
    });
    this.addCommand({
      id: "act-init-today-daily",
      name: "初始化今日日报（创建+带入昨日延续）",
      callback: () => {
        void this.initTodayDailyFull();
      }
    });
    this.addCommand({
      id: "act-refresh-weekly",
      name: "刷新本周周报（从日报只读重算，幂等）",
      callback: () => {
        void this.refreshCurrentWeeklyReport().then((added) => {
          new import_obsidian.Notice(`[ACT] 周报已重算：新增对账 ${added} 条`);
        }).catch(() => {
          new import_obsidian.Notice("[ACT] 周报重算失败，详见控制台");
        });
      }
    });
    this.addCommand({
      id: "act-refresh-monthly",
      name: "刷新本月月报素材（从日报只读重算，幂等）",
      callback: () => {
        const monthKey = formatDateOnly(/* @__PURE__ */ new Date()).slice(0, 7);
        void this.refreshMonthlySummaryForDate(`${monthKey}-01`).then((n) => {
          new import_obsidian.Notice(n > 0 ? `[ACT] 月报素材已重算：${n} 项` : "[ACT] 本月月报不存在或暂无完成项");
        }).catch(() => {
          new import_obsidian.Notice("[ACT] 月报素材重算失败，详见控制台");
        });
      }
    });
    this.addCommand({
      id: "act-insert-common-task-template",
      name: "插入常用工作任务模板",
      callback: () => {
        new CommonTaskTemplateSuggestModal(this.app, this).open();
      }
    });
    this.addCommand({
      id: "act-copy-weekly-ai-context",
      name: "复制本周 AI 分析上下文",
      callback: () => {
        void this.copyReportAiContext("weekly");
      }
    });
    this.addCommand({
      id: "act-copy-monthly-ai-context",
      name: "复制本月 AI 分析上下文",
      callback: () => {
        void this.copyReportAiContext("monthly");
      }
    });
    this.addCommand({
      id: "act-seed-process-today",
      name: "播种过程区到今日日报（若未播种）",
      callback: () => {
        const todayStr = formatDateOnly(/* @__PURE__ */ new Date());
        const f = this.findDailyFileByDate(todayStr);
        if (!f) {
          new import_obsidian.Notice("[ACT] 今日日报不存在，请先初始化");
          return;
        }
        void this.seedProcessArea(f).then((n) => {
          new import_obsidian.Notice(n > 0 ? `[ACT] 已播种 ${n} 个任务块` : "[ACT] 无需播种（已播种或无待播任务）");
        });
      }
    });
    this.addCommand({
      id: "act-build-monthly-summary",
      name: "生成/刷新月报完成项汇总",
      callback: () => {
        void this.buildMonthlySummaryInteractive();
      }
    });
    this.addCommand({
      id: "act-migrate-legacy-reports",
      name: "迁移旧版日报/周报到新模板（幂等，可重跑）",
      callback: () => {
        void this.migrateLegacyReports();
      }
    });
    this.addCommand({
      id: "act-set-or-remove-deadline",
      name: "未解决问题 · 设置或移除截止日期",
      callback: () => {
        void this.setOrRemoveDeadlineAtCursor();
      }
    });
    this.addCommand({
      id: "act-backfill-history",
      name: "历史日报/周报/月报全量回填",
      callback: () => {
        void this.backfillHistory();
      }
    });
    // v2.0.5：阅读模式功能全部摘除（⏰标色/☆按钮/最近跟进装饰）——用户全程用编辑模式；
    // ⭐/今日重点改为打字触发（syncStarPointers：计划行尾敲 ⭐ 自动联动指针行）
    this.dailyCheckSyncing = false;
    // v2.0 完成态窄写：modify 只为检测过程区块头勾选翻转；防抖 + 空闲后才落，绝不重建区段
    this.dailyProcessSnap = /* @__PURE__ */ new Map();
    this.dailyModifyTimers = /* @__PURE__ */ new Map();
    this.dailyLastModify = /* @__PURE__ */ new Map();
    const scheduleApply = (file, delay) => {
      const prev = this.dailyModifyTimers.get(file.path);
      if (prev) window.clearTimeout(prev);
      this.dailyModifyTimers.set(file.path, window.setTimeout(async () => {
        this.dailyModifyTimers.delete(file.path);
        const last = this.dailyLastModify.get(file.path) || 0;
        const active2 = this.app.workspace.getActiveFile ? this.app.workspace.getActiveFile() : null;
        const isActive2 = !!(active2 && active2.path === file.path);
        if (isActive2 && Date.now() - last < 3500) {
          scheduleApply(file, 3500);
          return;
        }
        try {
          await this.applyCompletionState(file, { promptResult: true });
          await this.appendNewPlanBlocks(file);
          await this.syncStarPointers(file);
        } catch (err) {
        }
      }, delay));
    };
    this.registerEvent(this.app.vault.on("modify", (file) => {
      if (!(file instanceof import_obsidian.TFile) || file.extension !== "md" || !file.path.startsWith(this.F.daily + "/")) return;
      if (this.dailyCheckSyncing) return;
      this.dailyLastModify.set(file.path, Date.now());
      const active = this.app.workspace.getActiveFile ? this.app.workspace.getActiveFile() : null;
      scheduleApply(file, active && active.path === file.path ? 2500 : 1500);
    }));
    this.registerEvent(this.app.vault.on("create", (file) => {
      if (file instanceof import_obsidian.TFile && file.extension === "md" && file.path.startsWith(this.F.daily + "/")) {
        window.setTimeout(() => {
          void this.initDailyFromPrevious(file).then(() => this.injectFocusActionsIntoDaily(file)).then(() => this.seedProcessArea(file)).catch(() => {
          });
        }, 2e3);
      }
    }));
    // v2.0.3 自愈：启动时与每次打开日报时补一次对齐（快照基线 + 计划新增追加），幂等
    this.app.workspace.onLayoutReady(() => {
      const todayStr = formatDateOnly(/* @__PURE__ */ new Date());
      const f = this.findDailyFileByDate(todayStr);
      if (f instanceof import_obsidian.TFile) {
        void this.applyCompletionState(f).then(() => this.appendNewPlanBlocks(f)).then(() => this.syncStarPointers(f)).catch(() => {
        });
      }
    });
    this.registerEvent(this.app.workspace.on("file-open", (file) => {
      if (!(file instanceof import_obsidian.TFile) || file.extension !== "md" || !file.path.startsWith(this.F.daily + "/")) return;
      window.setTimeout(() => {
        void this.applyCompletionState(file).then(() => this.appendNewPlanBlocks(file)).then(() => this.syncStarPointers(file)).catch(() => {
        });
      }, 1200);
    }));
    // 飞书快记：启动后静默拉一次，之后每 10 分钟一次；也可命令手动触发
    this.addCommand({
      id: "act-sync-lark-capture",
      name: "同步飞书快记（拉取群消息到日报过程区）",
      callback: () => {
        void this.syncLarkQuickCapture().catch((error) => {
          new import_obsidian.Notice(`[ACT] 飞书快记同步失败：${error instanceof Error ? error.message : String(error)}`);
        });
      }
    });
    this.app.workspace.onLayoutReady(() => {
      window.setTimeout(() => {
        if (!this.larkQuick().enabled) return;
        void this.syncLarkQuickCapture({ silent: true }).catch((error) => {
          console.error("[ACT] 飞书快记启动同步失败", error);
        });
      }, 8e3);
    });
    this.registerInterval(window.setInterval(() => {
      if (!this.larkQuick().enabled) return;
      void this.syncLarkQuickCapture({ silent: true }).catch(() => {
      });
    }, LARK_SYNC_INTERVAL_MS));
  }
  onunload() {
    this.removeThemeStyle();
    this.app.workspace.detachLeavesOfType(VIEW_TYPE);
    this.app.workspace.detachLeavesOfType(CAPTURE_VIEW_TYPE);
  }
  async loadSettings() {
    const saved = await this.loadData();
    this.settings = Object.assign({}, DEFAULT_SETTINGS, saved);
    this.settings.dvPaths = Object.assign({}, DEFAULT_DV_PATHS, saved?.dvPaths);
    this.settings.folders = Object.assign({}, DEFAULT_FOLDERS, saved?.folders);
    this.settings.dida = Object.assign({}, DEFAULT_DIDA, saved?.dida);
    if (!saved?.dida?.completedLogTarget) {
      const template = this.settings.dida.completedLogPathTemplate;
      if (template === "{dailyFolder}/{dailyDate}.md") this.settings.dida.completedLogTarget = "daily";
      else if (template === "{weeklyFolder}/{weekId}.md") this.settings.dida.completedLogTarget = "weekly";
      else this.settings.dida.completedLogTarget = "custom";
    }
    this.settings.progressLog = Object.assign({}, DEFAULT_PROGRESS_LOG, saved?.progressLog);
    if (this.settings.terminalMode === "termy") this.settings.terminalMode = "terminal";
    this.settings.capture = Object.assign({}, CAPTURE_DEFAULT_SETTINGS, saved?.capture ?? saved?.captureSettings ?? {});
    this.settings.larkQuick = Object.assign({}, LARK_QUICK_DEFAULT, saved?.larkQuick ?? {});
    if (!this.settings.larkQuick.imported || typeof this.settings.larkQuick.imported !== "object") {
      this.settings.larkQuick.imported = {};
    }
  }
  async saveSettings() {
    await this.saveData(this.settings);
  }
  async applyTheme() {
    if (!THEME_CSS) {
      console.error("[ACT] No embedded theme CSS available");
      return;
    }
    this.removeThemeStyle();
    this.themeStyleEl = document.createElement("style");
    this.themeStyleEl.id = "act-theme-style";
    this.themeStyleEl.textContent = THEME_CSS;
    document.head.appendChild(this.themeStyleEl);
  }
  removeThemeStyle() {
    if (this.themeStyleEl) {
      this.themeStyleEl.remove();
      this.themeStyleEl = null;
    }
  }
  async activateView() {
    const existing = this.app.workspace.getLeavesOfType(VIEW_TYPE);
    if (existing.length > 0) {
      this.app.workspace.revealLeaf(existing[0]);
      return;
    }
    const leaf = this.app.workspace.getLeaf(false);
    await leaf.setViewState({ type: VIEW_TYPE, active: true });
    this.app.workspace.revealLeaf(leaf);
  }
  async completeDidaTask(taskId, projectId) {
    const token = await this.getDidaApiToken();
    if (!token) {
      new import_obsidian.Notice("\u6EF4\u7B54\u6E05\u5355 Access Token \u4E0D\u53EF\u7528");
      return false;
    }
    try {
      const response = await (0, import_obsidian.requestUrl)({
        url: `${DIDA_API_BASE}/open/v1/project/${encodeURIComponent(projectId)}/task/${encodeURIComponent(taskId)}/complete`,
        method: "POST",
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.status >= 400) throw new Error(`Dida complete task failed: ${response.status}`);
      new import_obsidian.Notice("\u4EFB\u52A1\u5DF2\u5B8C\u6210");
      return true;
    } catch (error) {
      console.error("Failed to complete Dida task", error);
      new import_obsidian.Notice("\u5B8C\u6210\u4EFB\u52A1\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5 Access Token \u6216\u7F51\u7EDC\u8FDE\u63A5");
      return false;
    }
  }
  buildDidaDateTime(dueDate, dueTime) {
    const hasTime = Boolean(dueTime);
    return {
      value: `${dueDate}T${hasTime ? dueTime : "00:00"}:00+08:00`,
      isAllDay: !hasTime
    };
  }
  getDidaTaskPromptValue(task) {
    const dueDate = task.dueDate ?? task.startDate;
    const parsed = dueDate ? new Date(dueDate) : null;
    const validDate = parsed && !Number.isNaN(parsed.getTime()) ? parsed : null;
    return {
      title: normalizeInlineText(task.title),
      body: task.content ?? task.desc ?? "",
      dueDate: validDate ? formatDateOnly(validDate) : "",
      dueTime: validDate && !task.isAllDay ? `${pad(validDate.getHours())}:${pad(validDate.getMinutes())}` : "",
      priority: String(task.priority ?? 0)
    };
  }
  parseDidaPriority(value) {
    const priority = Number(value ?? 0);
    return [0, 1, 3, 5].includes(priority) ? priority : 0;
  }
  editDidaTask(task) {
    new NotePromptModal(
      this.app,
      "\u4FEE\u6539\u6EF4\u7B54\u4EFB\u52A1",
      "\u4EFB\u52A1\u6807\u9898",
      "\u8865\u5145\u4EFB\u52A1\u5907\u6CE8...",
      this.getDidaTaskPromptValue(task),
      () => void 0,
      () => void 0,
      async ({ title, body, dueDate, dueTime, priority }) => {
        const updated = await this.updateDidaTask(task, title, body, dueDate, dueTime, priority);
        if (!updated) throw new Error("Failed to update Dida task");
        const view = this.app.workspace.getLeavesOfType(VIEW_TYPE)[0]?.view;
        if (view instanceof ActWorkspaceView) {
          view.invalidateDidaActiveCache();
          await view.render();
        }
      },
      {
        helperText: "\u4EC5\u4FEE\u6539\u6EF4\u7B54\u6E05\u5355\u4E2D\u7684\u5F53\u524D\u4EFB\u52A1\uFF1B\u6E05\u5355\u4F4D\u7F6E\u4FDD\u6301\u4E0D\u53D8\u3002",
        dueDateLabel: "\u622A\u6B62\u65E5\u671F",
        dueTimeLabel: "\u622A\u6B62\u65F6\u95F4",
        priorityLabel: "\u4F18\u5148\u7EA7"
      }
    ).open();
  }
  async updateDidaTask(task, title, content, dueDate, dueTime, priority) {
    const token = await this.getDidaApiToken();
    if (!token) {
      new import_obsidian.Notice("\u6EF4\u7B54\u6E05\u5355 Access Token \u4E0D\u53EF\u7528\uFF0C\u8BF7\u5148\u914D\u7F6E .obsidian/dida-token");
      return false;
    }
    const projectId = task.projectId ?? "inbox";
    const payload = {
      ...task,
      id: task.id,
      projectId,
      title,
      content,
      priority: this.parseDidaPriority(priority),
      status: task.status ?? 0
    };
    if (dueDate) {
      const dateTime = this.buildDidaDateTime(dueDate, dueTime);
      payload.startDate = dateTime.value;
      payload.dueDate = dateTime.value;
      payload.isAllDay = dateTime.isAllDay;
    } else {
      delete payload.startDate;
      delete payload.dueDate;
      payload.isAllDay = true;
    }
    try {
      const response = await (0, import_obsidian.requestUrl)({
        url: `${DIDA_API_BASE}/open/v1/task/${encodeURIComponent(task.id)}`,
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (response.status >= 400) throw new Error(`Dida update task failed: ${response.status}`);
      new import_obsidian.Notice("\u6EF4\u7B54\u6E05\u5355\u4EFB\u52A1\u5DF2\u66F4\u65B0");
      return true;
    } catch (error) {
      console.error("Failed to update Dida task", error);
      new import_obsidian.Notice("\u66F4\u65B0\u6EF4\u7B54\u6E05\u5355\u4EFB\u52A1\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5 Access Token \u6216\u63A5\u53E3\u6743\u9650");
      return false;
    }
  }
  async deleteDidaTask(taskId, projectId) {
    const token = await this.getDidaApiToken();
    if (!token) {
      new import_obsidian.Notice("\u6EF4\u7B54\u6E05\u5355 Access Token \u4E0D\u53EF\u7528\uFF0C\u8BF7\u5148\u914D\u7F6E .obsidian/dida-token");
      return false;
    }
    try {
      const response = await (0, import_obsidian.requestUrl)({
        url: `${DIDA_API_BASE}/open/v1/project/${encodeURIComponent(projectId)}/task/${encodeURIComponent(taskId)}`,
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.status >= 400) throw new Error(`Dida delete task failed: ${response.status}`);
      new import_obsidian.Notice("\u6EF4\u7B54\u6E05\u5355\u4EFB\u52A1\u5DF2\u5220\u9664");
      return true;
    } catch (error) {
      console.error("Failed to delete Dida task", error);
      new import_obsidian.Notice("\u5220\u9664\u6EF4\u7B54\u6E05\u5355\u4EFB\u52A1\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5 Access Token \u6216\u63A5\u53E3\u6743\u9650");
      return false;
    }
  }
  async createDidaTask(title, content, dueDate, dueTime, priority) {
    const token = await this.getDidaApiToken();
    if (!token) {
      new import_obsidian.Notice("\u6EF4\u7B54\u6E05\u5355 Access Token \u4E0D\u53EF\u7528\uFF0C\u8BF7\u5148\u914D\u7F6E .obsidian/dida-token");
      return false;
    }
    const dateTime = dueDate ? this.buildDidaDateTime(dueDate, dueTime) : null;
    const body = {
      title,
      content,
      priority: this.parseDidaPriority(priority)
    };
    if (dateTime) {
      body.startDate = dateTime.value;
      body.dueDate = dateTime.value;
      body.isAllDay = dateTime.isAllDay;
    }
    try {
      const response = await (0, import_obsidian.requestUrl)({
        url: `${DIDA_API_BASE}/open/v1/task`,
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      if (response.status >= 400) throw new Error(`Dida create task failed: ${response.status}`);
      new import_obsidian.Notice("\u6EF4\u7B54\u6E05\u5355\u4EFB\u52A1\u5DF2\u521B\u5EFA");
      return true;
    } catch (error) {
      console.error("Failed to create Dida task", error);
      new import_obsidian.Notice("\u521B\u5EFA\u6EF4\u7B54\u6E05\u5355\u4EFB\u52A1\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5 Access Token \u6216\u63A5\u53E3\u6743\u9650");
      return false;
    }
  }
  async getDidaApiToken() {
    if (!this.settings.dida.enabled) return null;
    const settingsToken = this.settings.dida.accessToken?.trim();
    return settingsToken || null;
  }
  async fetchCompletedDidaTasks(token, from, to) {
    const response = await (0, import_obsidian.requestUrl)({
      url: `${DIDA_API_BASE}/open/v1/task/completed`,
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        startDate: from.toISOString(),
        endDate: to.toISOString()
      })
    });
    const data = response.json;
    if (Array.isArray(data)) return data.filter((t) => t.id && t.title);
    return [];
  }
  async syncCompletedDidaToWeekly(options = {}) {
    if (this.completedDidaSyncing) return 0;
    this.completedDidaSyncing = true;
    try {
      const token = await this.getDidaApiToken();
      if (!token) {
        if (!options.silent) new import_obsidian.Notice("\u6EF4\u7B54\u6E05\u5355 Access Token \u4E0D\u53EF\u7528");
        return 0;
      }
      const until = /* @__PURE__ */ new Date();
      until.setHours(23, 59, 59, 999);
      const since = new Date(until);
      since.setDate(since.getDate() - this.settings.dida.lookbackDays);
      since.setHours(0, 0, 0, 0);
      const completedTasks = await this.fetchCompletedDidaTasks(token, since, until);
      let addedTotal = 0;
      const tasksByFile = /* @__PURE__ */ new Map();
      for (const task of completedTasks) {
        const completedAt = new Date(task.completedTime ?? "");
        if (Number.isNaN(completedAt.getTime())) continue;
        const weekId = formatWeekId(completedAt);
        const targetPath = this.resolveDidaCompletedLogPath(completedAt);
        const bucket = tasksByFile.get(targetPath) ?? { weekId, tasks: [] };
        bucket.tasks.push(task);
        tasksByFile.set(targetPath, bucket);
      }
      for (const [targetPath, bucket] of tasksByFile) {
        const file = await this.ensureDidaCompletedLogFile(targetPath, bucket.weekId);
        let content = await this.app.vault.cachedRead(file);
        let addedForFile = 0;
        const tasksByDate = /* @__PURE__ */ new Map();
        for (const task of bucket.tasks) {
          const dateKey = formatDateOnly(new Date(task.completedTime ?? ""));
          const bucket2 = tasksByDate.get(dateKey) ?? [];
          bucket2.push(task);
          tasksByDate.set(dateKey, bucket2);
        }
        for (const [dateKey, dateTasks] of tasksByDate) {
          const date = /* @__PURE__ */ new Date(`${dateKey}T12:00:00`);
          const lines = dateTasks.sort((a, b) => (a.completedTime ?? "").localeCompare(b.completedTime ?? "")).map((task) => `- [x] \u6EF4\u7B54\u6E05\u5355\uFF1A${normalizeInlineText(task.title)} \u2705 ${dateKey} <!-- dida:${task.id} -->`);
          const result = insertDidaCompletedLines(content, date, lines, this.settings.dida.completedLogHeading);
          content = result.content;
          addedForFile += result.added;
          addedTotal += result.added;
        }
        if (addedForFile > 0) await this.app.vault.modify(file, content);
      }
      return addedTotal;
    } catch (error) {
      console.error("Failed to sync completed Dida tasks", error);
      if (!options.silent) new import_obsidian.Notice("\u540C\u6B65\u6EF4\u7B54\u6E05\u5355\u5B8C\u6210\u4EFB\u52A1\u5931\u8D25\uFF0C\u8BF7\u67E5\u770B\u5F00\u53D1\u8005\u63A7\u5236\u53F0");
      return 0;
    } finally {
      this.completedDidaSyncing = false;
    }
  }
  // ==================== v2.0 周报窄通道（勾选即追加 + 命令重算兜底） ====================
  // 旧版全库扫描直写已废弃：周报只接收「已存在的当日日报」里的完成事实，无日报绝不编造
  insertLinesIntoDayBlock(content, dayHeading, newEntries) {
    const lines = content.split("\n");
    for (let i = 0; i < lines.length; i++) {
      if (/^###\s+/.test(lines[i]) && lines[i].includes(dayHeading)) {
        let end = i + 1;
        while (end < lines.length && !/^#{1,3}\s+/.test(lines[end])) end++;
        const insertAt = lines[end - 1]?.trim() === "" ? end - 1 : end;
        lines.splice(insertAt, 0, ...newEntries, "");
        return lines.join("\n");
      }
    }
    let dailyHeadingIdx = -1;
    for (let i = 0; i < lines.length; i++) {
      if (/^##\s+每日记录/.test(lines[i])) {
        dailyHeadingIdx = i;
        break;
      }
    }
    if (dailyHeadingIdx === -1) {
      lines.push("", "## \u6BCF\u65E5\u8BB0\u5F55", "");
      dailyHeadingIdx = lines.length - 2;
    }
    let sectionEnd = dailyHeadingIdx + 1;
    while (sectionEnd < lines.length && !/^#{1,2}\s+/.test(lines[sectionEnd])) sectionEnd++;
    lines.splice(sectionEnd, 0, `### ${dayHeading}`, "", ...newEntries, "");
    return lines.join("\n");
  }
  weeklyActionTag(noteBasename, text) {
    const tagId = `${noteBasename}::${text.slice(0, 30)}`.replace(/[<>]/g, "");
    return `<!-- action:${tagId} -->`;
  }
  async appendCompletionToWeekly(dateKey, items) {
    if (this.isFrozenDate(dateKey) || !items || items.length === 0) return 0;
    const date = /* @__PURE__ */ new Date(`${dateKey}T12:00:00`);
    const weekId = formatWeekId(date);
    const file = await this.ensureWeeklyFile(weekId);
    const content = await this.app.vault.read(file);
    const newEntries = [];
    for (const item of items) {
      if (!item || !item.text) continue;
      const commentTag = this.weeklyActionTag(item.noteBasename, item.text);
      if (content.includes(commentTag)) continue;
      newEntries.push(`- ${item.bucket}：${item.text}（${item.noteBasename}） ✅ ${dateKey} ${commentTag}`);
    }
    if (newEntries.length === 0) return 0;
    const next = this.insertLinesIntoDayBlock(content, formatWeeklyLogHeading(date), newEntries);
    await this.app.vault.modify(file, next);
    return newEntries.length;
  }
  async removeCompletionFromWeekly(dateKey, noteBasename, text) {
    if (this.isFrozenDate(dateKey)) return false;
    const date = /* @__PURE__ */ new Date(`${dateKey}T12:00:00`);
    const weekId = formatWeekId(date);
    const file = await this.ensureWeeklyFile(weekId);
    const content = await this.app.vault.read(file);
    const anchor = this.weeklyActionTag(noteBasename, text).replace(" -->", "");
    const lines = content.split("\n").filter((l) => !(l.includes(anchor) && /^\s*-/.test(l)));
    const next = lines.join("\n");
    if (next === content) return false;
    await this.app.vault.modify(file, next);
    return true;
  }
  // 兼容入口：旧视图按钮/调用点语义 = 把当周各日完成对账进周报
  async syncActionCompletedToWeekly() {
    const today = await this.refreshCurrentWeeklyReport();
    return { today, backfill: 0 };
  }
  // 一键打包周/月报 + 通用归纳规则，贴给任意 AI 即可补齐分析区
  async buildReportAiContext(kind, date = /* @__PURE__ */ new Date()) {
    const isWeekly = kind === "weekly";
    const path = isWeekly ? `${this.F.weekly}/${formatWeekId(date)}.md` : `${this.F.monthly}/${date.getFullYear()}/${String(date.getMonth() + 1).padStart(2, "0")}.md`;
    const file = this.app.vault.getAbstractFileByPath(path);
    if (!file) return { ok: false, path };
    const report = await this.app.vault.read(file);
    const section = isWeekly ? "本周分析" : "本月分析";
    let prompt = "";
    const promptFile = this.app.vault.getAbstractFileByPath("ACT/+/_storage/agent-rules/report-analysis-prompt.md");
    if (promptFile) prompt = await this.app.vault.read(promptFile);
    if (!prompt.trim()) {
      prompt = "请依据真实日报与报表素材归纳工作：只写推进、结果、遗留；未完成不得写成完成，不得臆造数据。";
    }
    const text = `${prompt.trim()}

---

# 待分析${isWeekly ? "周报" : "月报"}：${file.basename}

请阅读下面真实文件全文，只补齐「## ${section}」：
- 同一事项多天进展合并为「推进 / 结果 / 遗留」，不要逐日罗列
- 只取 #work 前缀事项作为工作汇报；学习与生活不写入工作汇报
- 未完成、阻塞、等待中的事项不得写成已完成
- 没有证据的数字不要编造
- 只输出「## ${section}」章节正文，不要改写素材区

\`\`\`markdown
${report}
\`\`\`
`;
    return { ok: true, path, text, section };
  }
  async copyTextToClipboard(text) {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  async copyReportAiContext(kind) {
    try {
      const built = await this.buildReportAiContext(kind);
      if (!built.ok) {
        new import_obsidian.Notice(`[ACT] 报表不存在：${built.path}，请先生成`);
        return false;
      }
      await this.copyTextToClipboard(built.text);
      new import_obsidian.Notice(`[ACT] 已复制${kind === "weekly" ? "本周" : "本月"} AI 分析上下文（${built.text.length} 字），直接贴给任意 AI`);
      return true;
    } catch (error) {
      new import_obsidian.Notice(`[ACT] 复制失败：${error instanceof Error ? error.message : String(error)}`);
      return false;
    }
  }
  // v2.0「刷新本周周报」：纯读日报全量重算；冻结日不动、无日报天留空
  async refreshCurrentWeeklyReport() {
    const todayStr = formatDateOnly(/* @__PURE__ */ new Date());
    const weekId = formatWeekId(/* @__PURE__ */ new Date(`${todayStr}T12:00:00`));
    const monday = weekIdToDate(weekId);
    let added = 0;
    for (let d = 0; d < 7; d++) {
      const day = new Date(monday);
      day.setDate(monday.getDate() + d);
      const dayStr = formatDateOnly(day);
      if (dayStr > todayStr) break;
      if (this.isFrozenDate(dayStr)) continue;
      const df = this.findDailyFileByDate(dayStr);
      if (!df) continue;
      let content;
      try {
        content = await this.app.vault.read(df);
      } catch (error) {
        continue;
      }
      const doneItems = this.collectDailyDoneV2(content);
      added += await this.appendCompletionToWeekly(dayStr, doneItems.map((x) => ({ ...x, noteBasename: df.basename })));
      // 移除「当天已回退」的条目（任务仍在日报但已不勾选）
      const doneTexts = new Set(doneItems.map((x) => x.text));
      const tasks = this.parseDailyTaskLines(content);
      const seen = /* @__PURE__ */ new Set();
      for (const tk of tasks) {
        if (tk.indent > 0 || !tk.text || tk.checked || seen.has(tk.text)) continue;
        if (["process", "plan", "temp", "open"].indexOf(tk.section) < 0) continue;
        if (doneTexts.has(tk.text)) continue;
        seen.add(tk.text);
        await this.removeCompletionFromWeekly(dayStr, df.basename, tk.text);
      }
    }
    await this.refreshWeeklyOpenIssuesForDate(todayStr);
    await this.refreshWeeklyDetailsForDate(todayStr);
    await this.refreshWeeklyStatusForDate(todayStr);
    return added;
  }
  collectDailyCheckedItems(content) {
    const lines = content.split("\n");
    const collected = { focus: {}, summary: {} };
    let section = null;
    let bucket = null;
    for (const line of lines) {
      if (/^##\s+今日重点/.test(line)) {
        section = "focus";
        bucket = null;
        continue;
      }
      if (/^##\s+今日总结/.test(line)) {
        section = "summary";
        bucket = null;
        continue;
      }
      if (/^#{1,2}\s+/.test(line)) {
        section = null;
        bucket = null;
        continue;
      }
      if (!section) continue;
      const bucketMatch = line.match(/^#{1,6}\s+(工作|学习|其它)\s*$/);
      if (bucketMatch) {
        bucket = bucketMatch[1];
        continue;
      }
      const checkMatch = line.match(/^\s*(?:[-*]|\d+\.)\s*\[[xX]\]\s*(.+)$/);
      if (!checkMatch || !bucket) continue;
      const text = checkMatch[1].replace(/<!--[\s\S]*?-->/g, "").replace(/\s*✅\s*\d{4}-\d{2}-\d{2}.*$/, "").replace(/^[!！]{1,3}\s*/, "").trim();
      if (!text) continue;
      if (!collected[section][bucket]) collected[section][bucket] = [];
      collected[section][bucket].push(text);
    }
    const result = [];
    for (const b of ["工作", "学习", "其它"]) {
      const src = collected.summary[b] && collected.summary[b].length ? collected.summary[b] : collected.focus[b] || [];
      for (const text of src) result.push({ bucket: b, text });
    }
    return result;
  }
  // ==================== v1.2 日报闭环（计划 / 过程 / 未解决 / 明日计划） ====================
  splitDailySections(content) {
    const lines = content.split("\n");
    const marks = [];
    for (let i = 0; i < lines.length; i++) {
      const h2 = lines[i].match(/^##\s+(.+?)\s*$/);
      if (!h2) continue;
      marks.push({ i, key: this.matchTaskSectionKey(h2[1]) });
    }
    const map = {};
    for (let m = 0; m < marks.length; m++) {
      const key = marks[m].key;
      if (!key || map[key]) continue;
      map[key] = { start: marks[m].i, end: m + 1 < marks.length ? marks[m + 1].i : lines.length };
    }
    return { lines, map };
  }
  findProcessBlockRange(lines, procStart, procEnd) {
    // 过程区内部 ### 块标题属于 process 内部，不切段
    return { start: procStart, end: procEnd };
  }
  // v3.0 跨天延续：只保留任务标题与行内标签，剥离完成态/星标/徽章
  stripCarryMarks(raw) {
    return String(raw || "")
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/\s*✅\s*\d{4}-\d{2}-\d{2}[\s\S]*$/, "")
      .replace(/⭐/g, "")
      .replace(/[🟣🟡🟠🔴⚪🟢]/g, "")
      .replace(/^\s*⏭\s*/, "")
      .replace(/\s{2,}/g, " ")
      .trim();
  }
  cleanTaskText(raw) {
    let text = raw.replace(/<!--[\s\S]*?-->/g, "");
    const dlMatch = text.match(/⏰\s*(\d{4}-\d{2}-\d{2})/);
    const star = /⭐/.test(text);
    const done = /✅\s*\d{4}-\d{2}-\d{2}/.test(text);
    text = text.replace(/⭐/g, "");
    text = text.replace(/~~/g, "");
    text = text.replace(/\s*[🟣🟡🟠🔴]\s*/g, " ");
    text = text.replace(/\s*✓\s*/g, " ");
    text = text.replace(/⏰\s*\d{4}-\d{2}-\d{2}/g, "");
    text = text.replace(/\s*✅\s*\d{4}-\d{2}-\d{2}.*$/, "");
    const tags = [];
    text = text.replace(/#[^\s#「」【】]+/g, (m) => {
      tags.push(m.slice(1));
      return "";
    });
    text = text.replace(/^[⏭\s]+/, "").trim();
    text = text.replace(/\s{2,}/g, " ").trim();
    return { text, tags, deadline: dlMatch ? dlMatch[1] : null, star, done };
  }
  parseDailyTaskLines(content) {
    const lines = content.split("\n");
    const tasks = [];
    let section = null;
    let bucket = null;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const h2 = line.match(/^##\s+(.+?)\s*$/);
      if (h2) {
        section = this.matchTaskSectionKey(h2[1]);
        bucket = null;
        continue;
      }
      if (/^#{1,6}\s+/.test(line)) {
        const bm = line.match(/^###?\s+(工作|学习|其它)\s*$/);
        bucket = bm && (section === "plan" || section === "focus" || section === "tomorrow") ? bm[1] : null;
        continue;
      }
      if (!section || ["focus", "plan", "temp", "open", "process", "tomorrow"].indexOf(section) < 0) continue;
      // v1.7：过程区/旧数据用 checkbox；源区新格式为纯列表，完成以行尾 ✅日期 标记
      let cm = line.match(/^(\s*)(?:[-*]|\d+\.)\s+\[([ xX])\]\s*(.*)$/);
      let checked = false;
      let raw = null;
      if (cm) {
        checked = cm[2].toLowerCase() === "x";
        raw = cm[3].trim();
      } else if (section !== "process") {
        const m2 = line.match(/^(\s*)(?:[-*])\s+(.+)$/);
        if (m2) {
          raw = m2[2].trim();
          checked = /✅\s*\d{4}-\d{2}-\d{2}/.test(raw);
        }
      }
      if (!cm && !raw) continue;
      if (!raw) continue;
      const info = this.cleanTaskText(raw);
      tasks.push({
        lineIdx: i,
        indent: cm ? cm[1].length : (line.match(/^(\s*)/) || ["", ""])[1].length,
        checked: checked || info.done,
        section,
        bucket,
        rawText: raw,
        text: info.text,
        tags: info.tags,
        deadline: info.deadline,
        embeds: this.collectFollowingEmbeds(lines, i, lines.length)
      });
    }
    return tasks;
  }
  bucketFromTags(tags) {
    const list = (tags || []).map((t) => String(t).toLowerCase());
    if (list.some((t) => t === "工作" || t === "work" || t.startsWith("work/"))) return "工作";
    if (list.some((t) => t === "学习" || t === "learn")) return "学习";
    if (list.some((t) => t === "其它" || t === "life")) return "其它";
    return null;
  }
  resolveTaskBucket(task, allTasks) {
    // v3.0：行内标签优先。新写法 #work / #work/项目 / #learn / #life；兼容旧中文标签 #工作 / #学习 / #其它
    const fromTag = this.bucketFromTags(task.tags);
    if (fromTag) return fromTag;
    if (task.bucket) return task.bucket;
    if (task.section === "temp" || task.section === "open") return "工作";
    if (task.section === "focus" || task.section === "process") {
      const src = allTasks.find((t2) => t2 !== task && t2.section === "plan" && t2.indent === 0 && t2.text === task.text);
      if (src) {
        const srcTagBucket = this.bucketFromTags(src.tags);
        if (srcTagBucket) return srcTagBucket;
        if (src.bucket) return src.bucket;
      }
    }
    return "其它";
  }
  collectDailyDoneV2(content) {
    const tasks = this.parseDailyTaskLines(content);
    const doneMap = /* @__PURE__ */ new Map();
    for (const t of tasks) {
      if (t.indent > 0 || !t.checked || !t.text) continue;
      const bucket = this.resolveTaskBucket(t, tasks);
      const key = `${bucket}::${t.text}`;
      if (!doneMap.has(key)) doneMap.set(key, { bucket, text: t.text });
    }
    const legacy = this.collectDailyCheckedItems(content);
    for (const item of legacy) {
      const key = `${item.bucket}::${item.text}`;
      if (!doneMap.has(key)) doneMap.set(key, item);
    }
    const result = [];
    for (const b of ["工作", "学习", "其它"]) {
      for (const [, v] of doneMap) if (v.bucket === b) result.push(v);
    }
    return result;
  }
  // ==================== v1.3 过程区块级重建 ====================
  parseProcessBlocks(lines, proc) {
    const blocks = /* @__PURE__ */ new Map();
    const orphanSubs = [];
    const GROUP_TITLE_RE = /^(进行中|延期|未解决|已完成|已发生|⏭\s*持续跟进|⏸\s*等外部|持续跟进)(\s*（\d+）)?$/;
    const BADGE_RE = /^(?:⚪|🟢|🟡|🟠|🟣|🔴|✅|🚫)\s*\[[^\]]+\]\s*/;
    let cur = null;
    let inCallout = false;
    const startBlock = (titleText, fromLabel, i, headerRow) => {
      cur = { titleText, fromLabel, lineIdx: i, headerRow, subRows: [], noteRows: [], tailBlankRows: [], calloutType: "info" };
      inCallout = false;
      blocks.set(titleText, cur);
    };
    for (let i = proc.start + 1; i < proc.end; i++) {
      const line = lines[i];
      // act:block 锚点注释 = 块边界标记，不进入笔记/子任务/事实/证据
      if (this.isActAnchorLine(line)) continue;
      // 加粗行标题：**任务名（来自 x）** 或 v1.4 **徽章 [状态·桶] 任务名**  进度条后缀
      const bm = line.match(/^\*\*(.+?)\*\*(?:\s{2,}.*)?\s*$/);
      if (bm) {
        let inner = bm[1].trim();
        let fromLabel = null;
        const fm = inner.match(/^(.+?)（来自\s*([^）]+)）\s*$/);
        if (fm) {
          inner = fm[1].trim();
          fromLabel = fm[2].trim();
        }
        const titleText = inner.replace(BADGE_RE, "").trim();
        if (!GROUP_TITLE_RE.test(titleText)) startBlock(titleText, fromLabel, i, line);
        else cur = null;
        continue;
      }
      // 兼容旧 ### 标题（排除三段分组标题）
      const bmOld = line.match(/^###\s+(.+?)\s*$/);
      if (bmOld) {
        const raw = bmOld[1].trim();
        const fm = raw.match(/^(.+?)(?:\s*（来自\s*([^）]+)）\s*)?$/);
        const titleText = (fm ? fm[1] : raw).replace(BADGE_RE, "").trim();
        const fromLabel = fm && fm[2] ? fm[2].trim() : null;
        if (!GROUP_TITLE_RE.test(titleText)) startBlock(titleText, fromLabel, i, line);
        else cur = null;
        continue;
      }
      if (!cur) {
        const cm = line.match(/^(\s*)(?:[-*]|\d+\.)\s+\[([ xX])\]\s*(.+)$/);
        if (cm && cm[1].length === 0 && cm[3].trim()) {
          const headerChecked = cm[2].toLowerCase() === "x";
          const info = this.cleanTaskText(cm[3]);
          cur = { titleText: info.text, fromLabel: null, lineIdx: i, headerRow: `- [${headerChecked ? "x" : " "}] ${info.text}`, subRows: [], noteRows: [], tailBlankRows: [], calloutType: "info", headerChecked };
          blocks.set(info.text, cur);
          continue;
        }
        const nm = line.match(/^\s*>\s*(.+)$/);
        if (nm) orphanSubs.push(line);
        continue;
      }
      // callout 起始行：> [!info]- / > [!warning]- / > [!info]+ ...
      const cm = line.match(/^\s*>\s*\[!(\w+)\][-+]?\s*(.*)$/);
      if (cm) {
        inCallout = true;
        cur.calloutType = cm[1].toLowerCase();
        continue;
      }
      if (inCallout) {
        // callout 内的内容（跳过占位文案；checkbox 输入提升为子任务——用户在未拆解 callout 里直接敲 - [ ] 即可拆解）
        const nm = line.match(/^\s*>\s*(.*)$/);
        if (nm) {
          const content = nm[1].trim();
          const cm2 = content.match(/^(?:[-*]|\d+\.)\s+\[([ xX])\]\s*(.+)$/);
          if (cm2) {
            cur.subRows.push(`- [${cm2[1]}] ${cm2[2].trim()}`);
            continue;
          }
          if (content && content !== "（暂无）" && !content.includes("暂无子任务") && !content.includes("即可拆解")) cur.noteRows.push(content);
          continue;
        }
        // 离开 callout（空行 + 非 > 行）
        inCallout = false;
      }
      if (/^\s*>\s*/.test(line)) {
        // callout 外的孤引用块
        const content = line.replace(/^\s*>\s*/, "").trim();
        if (content && content !== "（暂无）" && !content.includes("暂无子任务") && !content.includes("即可拆解")) cur.noteRows.push(content);
      } else if (/^(\s*)(?:[-*]|\d+\.)\s+\[[ xX]\]/.test(line)) {
        // v1.12：顶格 checkbox 行 = 新块标题（块标题本身就是 checkbox）；缩进行 = 子任务
        const ind = (line.match(/^(\s*)/) || ["", ""])[1];
        if (ind.length === 0) {
          const hm = line.match(/^(?:[-*]|\d+\.)\s+\[([ xX])\]\s*(.+)$/);
          const headerChecked = hm ? hm[1].toLowerCase() === "x" : false;
          const info = this.cleanTaskText(hm ? hm[2] : line);
          cur = { titleText: info.text, fromLabel: null, lineIdx: i, headerRow: `- [${headerChecked ? "x" : " "}] ${info.text}`, subRows: [], noteRows: [], tailBlankRows: [], calloutType: "info", headerChecked };
          inCallout = false;
          blocks.set(info.text, cur);
        } else {
          cur.subRows.push(line);
        }
      } else if (line.trim() === "" || /^-{3,}$/.test(line.trim())) {
        cur.tailBlankRows.push(line);
      } else {
        cur.noteRows.push(line.trim());
      }
    }
    return { blocks, orphanSubs };
  }
  orderSourcesByFrom(sources) {
    const bucketOrder = { "工作": 0, "学习": 1, "其它": 2 };
    // v1.9：未解决的问题排最前（卡着的事优先看）
    const sectionOrder = { open: 0, focus: 1, plan: 2, temp: 3 };
    return [...sources].sort((a, b) => {
      const sa = sectionOrder[a.section] ?? 9;
      const sb = sectionOrder[b.section] ?? 9;
      if (sa !== sb) return sa - sb;
      const ba = bucketOrder[a.bucket || "其它"] ?? 9;
      const bb = bucketOrder[b.bucket || "其它"] ?? 9;
      return ba - bb;
    });
  }
  collectProcessNotes(content) {
    const { lines, map } = this.splitDailySections(content);
    const proc = map.process;
    if (!proc) return [];
    const { blocks } = this.parseProcessBlocks(lines, proc);
    const notes = [];
    for (const [title, blk] of blocks) {
      for (const n of blk.noteRows) {
        const m = n.match(/^\s*>\s*(.*)$/);
        const raw = m ? m[1].trim() : n.replace(/^\s*>\s*/, "").trim();
        if (!raw) continue;
        notes.push({ block: title, text: raw });
      }
    }
    return notes;
  }
  collectCompletionOutcomes(content) {
    const { lines, map } = this.splitDailySections(content);
    const proc = map.process;
    const outcomes = /* @__PURE__ */ new Map();
    if (!proc) return outcomes;
    const headers = this.parseProcessHeaderRows(lines, proc);
    for (let i = 0; i < headers.length; i++) {
      const header = headers[i];
      if (!header.checked) continue;
      const end = i + 1 < headers.length ? headers[i + 1].lineIdx : proc.end;
      const rows = [];
      let inResult = false;
      for (const line of lines.slice(header.lineIdx + 1, end)) {
        if (/^> \[[^\]]+\] 结果：/.test(line)) {
          rows.push(line.slice(2));
          inResult = true;
        } else if (line.startsWith("> 证据：")) {
          rows.push(line.slice(2));
          inResult = false;
        } else if (inResult && /^> (?!\[)/.test(line)) {
          rows.push(line.slice(2));
        } else if (/^> \[/.test(line)) {
          inResult = false;
        }
      }
      if (rows.length) outcomes.set(header.text, rows);
    }
    return outcomes;
  }
  parseNoteTimestamp(text) {
    const tm = text.match(/^[\[【]\s*(\d{1,2}:\d{2}(?::\d{2})?|\d{4}-\d{2}-\d{2}|\d{4}\/\d{2}\/\d{2}|\d{2}-\d{2})\s*[\]】]/);
    if (tm) return tm[1];
    // v2.0.3：裸时间戳 `14:21 事实`（无括号，后须跟空格）也认——用户实际手写习惯
    const tmb = text.match(/^(\d{1,2}:\d{2}(?::\d{2})?)\s+/);
    if (tmb) return tmb[1];
    const tm2 = text.match(/^(\d{4}-\d{2}-\d{2})/);
    if (tm2) return tm2[1];
    const tm3 = text.match(/^(\d{2}-\d{2})(?!\d)/);
    return tm3 ? tm3[1] : null;
  }
  // ==================== v1.4 状态机 ====================
  isFollowupTask(text) {
    return /^(跟进|对接|沟通|联系|同步|反馈)/.test((text || "").trim());
  }
  isCancelled(text) {
    return /\/\/取消/.test(text || "");
  }
  isClosed(text) {
    return /\/\/闭环/.test(text || "");
  }
  // v3.1 状态标记：//部分 = 推进了一部分；//等X = 我方做完、卡在外部
  isPartial(text) {
    return /\/\/部分/.test(text || "");
  }
  blockedParty(text) {
    const m = String(text || "").match(/\/\/等(客户|审批|数据|同事|外部)/);
    return m ? m[1] : "";
  }
  isBlocked(text) {
    return this.blockedParty(text) !== "";
  }
  // 展示用文本：剥离状态标记（统计判断仍用原文）
  stripStatusMarkers(text) {
    return String(text || "")
      .replace(/\/\/(?:部分|等(?:客户|审批|数据|同事|外部))/g, "")
      .replace(/\s{2,}/g, " ")
      .trim();
  }
  // 延续行里的等待天数后缀：剥离后用于首见日期比较与幂等追加
  stripWaitSuffix(text) {
    return String(text || "")
      .replace(/（自\s*\d{2}-\d{2}，已等\s*\d+\s*天）/g, "")
      .replace(/\s{2,}/g, " ")
      .trim();
  }
  // ==================== v2.0 状态（显式优先，推断仅供显示） ====================
  isTemplatePlaceholder(text) {
    const t = (text || "").trim();
    return /^(例|例如|举例|sample)/i.test(t);
  }
  noteHasTodayStamp(text, todayStr) {
    const t = (text || "").trim();
    if (!t) return false;
    // v2.0：只认行首时间戳（[HH:MM]/[MM-DD]/[YYYY-MM-DD]），行内其它日期（如期限 10-01）不再否决
    const lead = this.parseNoteTimestamp(t);
    if (!lead) return false;
    if (/^\d{1,2}:\d{2}/.test(lead)) return true;
    return lead === todayStr || lead === todayStr.slice(5);
  }
  hasTodayAction(notes, todayStr) {
    return (notes || []).some((n) => this.noteHasTodayStamp(n, todayStr));
  }
  matchTaskSectionKey(title) {
    const t = title.trim();
    if (/^今日重点/.test(t)) return "focus";
    if (/^今日计划/.test(t)) return "plan";
    if (/^当日计划/.test(t)) return "plan";
    if (/^临时事项/.test(t)) return "temp";
    if (/^过程/.test(t)) return "process";
    if (/^未解决的问题/.test(t)) return "open";
    if (/^明日计划/.test(t)) return "tomorrow";
    if (/^今日总结/.test(t)) return "summary";
    if (/^完成项/.test(t)) return "done";
    if (/^每日记录/.test(t)) return "weeklyLog";
    if (/^本周细节/.test(t)) return "weeklyDetails";
    if (/^本周延期/.test(t)) return "weeklyDelayed";
    if (/^本周阻塞/.test(t)) return "weeklyBlocked";
    if (/^本周取消/.test(t)) return "weeklyCancelled";
    if (/^本周闭环/.test(t)) return "weeklyClosed";
    if (/^本周悬而未决/.test(t)) return "weeklyOpen";
    if (/^本周要事/.test(t)) return "weeklyHigh";
    if (/^本月完成项汇总/.test(t)) return "monthlySummary";
    return null;
  }
  async refreshWeeklyDetailsForDate(dateKey) {
    const df = this.findDailyFileByDate(dateKey);
    if (!df) return;
    const date = /* @__PURE__ */ new Date(`${dateKey}T12:00:00`);
    const weekId = formatWeekId(date);
    const file = await this.ensureWeeklyFile(weekId);
    let content;
    try {
      content = await this.app.vault.read(file);
    } catch (error) {
      return;
    }
    const monday = weekIdToDate(weekId);
    const byDay = /* @__PURE__ */ new Map();
    const blockOrder = [];
    for (let d = 0; d < 7; d++) {
      const day = new Date(monday);
      day.setDate(monday.getDate() + d);
      const dayStr = formatDateOnly(day);
      const ddf = this.findDailyFileByDate(dayStr);
      if (!ddf) continue;
      let dc;
      try {
        dc = await this.app.vault.read(ddf);
      } catch (error) {
        continue;
      }
      const notes = this.collectProcessNotes(dc);
      if (notes.length === 0) continue;
      if (!byDay.has(dayStr)) {
        byDay.set(dayStr, []);
        blockOrder.push(dayStr);
      }
      for (const n of notes) {
        const tm = this.parseNoteTimestamp(n.text) || "";
        const cleanText = tm ? n.text.replace(/^[\[【]\s*(?:\d{1,2}:\d{2}(?::\d{2})?|\d{4}-\d{2}-\d{2}|\d{2}-\d{2})\s*[\]】]\s*|^\d{1,2}:\d{2}(?::\d{2})?\s+/, "").trim() : n.text;
        byDay.get(dayStr).push({ ts: tm, block: n.block, text: cleanText });
      }
    }
    if (blockOrder.length === 0) return;
    const lines = [];
    for (const day of blockOrder) {
      const dt = new Date(`${day}T12:00:00`);
      const dayHeading = `${pad(dt.getMonth() + 1)}-${pad(dt.getDate())} ${["周一", "周二", "周三", "周四", "周五", "周六", "周日"][dt.getDay() === 0 ? 6 : dt.getDay() - 1]}`;
      lines.push(`### ${dayHeading}`);
      lines.push("");
      for (const n of byDay.get(day)) {
        const tag = n.ts ? `${n.ts} ` : "";
        lines.push(`- ${tag}${n.text}（${n.block}）`);
      }
      lines.push("");
    }
    const next = this.replaceSectionBody(content, "weeklyDetails", lines.join("\n"));
    if (next !== content) await this.app.vault.modify(file, next);
  }
  // 周报「本周延期 / 取消 / 闭环」聚合：扫描本周日报任务行状态标记
  async refreshWeeklyStatusForDate(dateKey) {
    const date = /* @__PURE__ */ new Date(`${dateKey}T12:00:00`);
    const weekId = formatWeekId(date);
    const file = await this.ensureWeeklyFile(weekId);
    let content;
    try {
      content = await this.app.vault.read(file);
    } catch (error) {
      return;
    }
    const monday = weekIdToDate(weekId);
    const nextDayKey = (ds) => {
      const d = new Date(`${ds}T12:00:00`);
      d.setDate(d.getDate() + 1);
      return formatDateOnly(d);
    };
    const groups = {
      delayed: /* @__PURE__ */ new Map(),
      cancelled: /* @__PURE__ */ new Map(),
      closed: /* @__PURE__ */ new Map()
    };
    const blockedItems = [];
    const blockedSeen = /* @__PURE__ */ new Set();
    const order = [];
    for (let d = 0; d < 7; d++) {
      const day = new Date(monday);
      day.setDate(monday.getDate() + d);
      const dayStr = formatDateOnly(day);
      const ddf = this.findDailyFileByDate(dayStr);
      if (!ddf) continue;
      let dc;
      try {
        dc = await this.app.vault.read(ddf);
      } catch (error) {
        continue;
      }
      const tasks = this.parseDailyTaskLines(dc);
      const seen = /* @__PURE__ */ new Set();
      for (const t of tasks) {
        if (t.indent > 0 || !t.text) continue;
        const rawText = t.rawText || "";
        const isCancelled = this.isCancelled(rawText);
        const isClosed = this.isClosed(rawText);
        const isBlocked = !isCancelled && !isClosed && this.isBlocked(rawText);
        const displayText = this.stripWaitSuffix(this.stripStatusMarkers(t.text)).trim();
        if (!displayText) continue;
        // v3.1 阻塞项独立成组（按等待对象分组），不计入延期
        if (!t.checked && isBlocked) {
          if (blockedSeen.has(displayText)) continue;
          blockedSeen.add(displayText);
          const firstSeen = await this.findFirstSeenDate(t.text, nextDayKey(dayStr)) || dayStr;
          blockedItems.push({
            party: this.blockedParty(rawText),
            text: displayText,
            from: firstSeen,
            days: Math.max(0, this.daysBetween(firstSeen, dateKey))
          });
          continue;
        }
        const isDelayed = !t.checked && !isCancelled && !isClosed && /⏭/.test(rawText);
        if (!isDelayed && !isCancelled && !isClosed) continue;
        const key = `${dayStr}::${displayText}`;
        if (seen.has(key)) continue;
        seen.add(key);
        const bucket = isCancelled ? "cancelled" : isClosed ? "closed" : "delayed";
        if (!groups[bucket].has(dayStr)) {
          groups[bucket].set(dayStr, []);
          if (!order.includes(dayStr)) order.push(dayStr);
        }
        const dl = t.deadline ? ` ⏰${t.deadline}` : "";
        groups[bucket].get(dayStr).push(`- ${displayText}${dl}`);
      }
    }
    let next = content;
    if (/^##\s+本周阻塞/m.test(next)) {
      const body = [];
      const counts = [];
      let total = 0;
      blockedItems.sort((a, b) => a.from.localeCompare(b.from) || a.text.localeCompare(b.text));
      for (const party of ["客户", "审批", "数据", "同事", "外部"]) {
        const items = blockedItems.filter((it) => it.party === party);
        if (items.length === 0) continue;
        total += items.length;
        counts.push(`等${party} ${items.length}`);
        body.push(`### 等${party}（${items.length} 项）`, "");
        for (const it of items) body.push(`- ${it.text}（${it.from.slice(5)} 起，已等 ${it.days} 天）`);
        body.push("");
      }
      body.push(total > 0 ? `**合计 ${total} 项：${counts.join(" · ")}**` : "（本周无）");
      next = this.replaceSectionBody(next, "weeklyBlocked", body.join("\n"));
    }
    const sectionDefs = [
      { key: "weeklyDelayed", title: "本周延期", map: groups.delayed },
      { key: "weeklyCancelled", title: "本周取消", map: groups.cancelled },
      { key: "weeklyClosed", title: "本周闭环", map: groups.closed }
    ];
    for (const def of sectionDefs) {
      if (!new RegExp(`^##\\s+${def.title}`, "m").test(next)) continue;
      const body = [];
      let total = 0;
      for (const dayStr of order) {
        const items = def.map.get(dayStr);
        if (!items || items.length === 0) continue;
        total += items.length;
        const dt = new Date(`${dayStr}T12:00:00`);
        body.push(`### ${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`);
        body.push("");
        body.push(...items);
        body.push("");
      }
      body.push(total > 0 ? `**合计 ${total} 项**` : "（本周无）");
      next = this.replaceSectionBody(next, def.key, body.join("\n"));
    }
    if (next !== content) await this.app.vault.modify(file, next);
  }
  replaceSectionBody(content, key, newBody) {
    const { lines, map } = this.splitDailySections(content);
    const sec = map[key];
    if (!sec) return content;
    let bodyEnd = sec.end;
    const tail = [];
    while (bodyEnd - 1 > sec.start) {
      const t = lines[bodyEnd - 1].trim();
      if (t === "" || /^-{3,}$/.test(t)) {
        tail.unshift(lines[bodyEnd - 1]);
        bodyEnd--;
        continue;
      }
      break;
    }
    const bodyLines = newBody.split("\n");
    while (bodyLines.length && bodyLines[bodyLines.length - 1].trim() === "") bodyLines.pop();
    const merged = [...lines.slice(0, sec.start + 1), "", ...bodyLines, ...tail, ...lines.slice(sec.end)];
    return merged.join("\n");
  }
  // ==================== v2.0 意向/事实分离核心（2026-09-23 重构） ====================
  // 原则：源区（计划/临时/未解决）= 意图，建报时播种；过程区 = 事实，播种一次后 100% 归用户。
  // 插件对日报只做单行窄写（完成态回写），永不重建区段、永不删除任务块。
  isFrozenDate(dateKey) {
    return typeof dateKey === "string" && /^\d{4}-\d{2}-\d{2}$/.test(dateKey) && dateKey < "2026-09-23";
  }
  dailyDateKey(file) {
    return (file && file.basename ? file.basename.match(/^(\d{4}-\d{2}-\d{2})/) : [])[1] || null;
  }
  // ~~删除线~~ 只包任务文本；⭐/⏰/HTML 注释/状态标记（//部分 //等X）留在删除线外；幂等
  wrapStrike(raw) {
    if (!raw || raw.includes("~~")) return raw;
    const comment = (raw.match(/<!--[\s\S]*?-->/) || [""])[0];
    let body = comment ? raw.replace(comment, "") : raw;
    const dl = (body.match(/⏰\s*\d{4}-\d{2}-\d{2}/) || [""])[0];
    if (dl) body = body.replace(dl, "");
    // v3.1：状态标记不随完成态进删除线，完成后仍可读
    const markers = [...new Set(body.match(/\/\/(?:部分|等(?:客户|审批|数据|同事|外部))/g) || [])];
    if (markers.length) body = body.replace(/\/\/(?:部分|等(?:客户|审批|数据|同事|外部))/g, " ");
    const star = /⭐/.test(body);
    body = body.replace(/⭐/g, "").replace(/\s{2,}/g, " ").trim();
    if (!body) return raw;
    let out = `~~${body}~~`;
    if (markers.length) out += ` ${markers.join(" ")}`;
    if (star) out += " ⭐";
    if (dl) out += ` ${dl.trim()}`;
    if (comment) out += ` ${comment}`;
    return out.replace(/\s{2,}/g, " ").trim();
  }
  unwrapStrike(raw) {
    return (raw || "").replace(/~~/g, "").replace(/\s{2,}/g, " ").trim();
  }
  // 过程区顶格 checkbox 行 = 任务块头（子任务有缩进不会误判）
  // ==================== act:block 锚点（过程块稳定标识 + 锚点内写入） ====================
  newActBlockId() {
    const alphabet = "0123456789abcdefghijklmnopqrstuvwxyz";
    let id = "";
    for (let i = 0; i < 6; i++) id += alphabet[Math.floor(Math.random() * 36)];
    return id;
  }
  isActAnchorLine(line) {
    return ACT_ANCHOR_ANY_RE.test((line || "").trim());
  }
  parseActAnchors(lines, proc) {
    const anchors = [];
    let open = null;
    for (let i = proc.start + 1; i < proc.end; i++) {
      const line = (lines[i] || "").trim();
      const om = line.match(/^<!--\s*act:block\s+id="([a-z0-9]+)"\s*-->$/);
      if (om) {
        open = { id: om[1], openIdx: i }; // 未闭合的旧 open 被覆盖丢弃（容错按无锚点处理）
        continue;
      }
      if (/^<!--\s*\/act:block\s*-->$/.test(line)) {
        if (open) {
          anchors.push({ id: open.id, openIdx: open.openIdx, closeIdx: i });
          open = null;
        }
      }
    }
    return anchors;
  }
  // 统一块定位：锚点 id 优先，任务名兜底（兼容无锚点旧块）
  // 返回 { id, anchored, headerLineIdx, contentStart, contentEnd }；内容范围含块头行，不含锚点注释行
  resolveProcessBlock(lines, proc, locator) {
    const { id = null, taskText = null } = locator || {};
    const headers = this.parseProcessHeaderRows(lines, proc);
    if (id) {
      const anchor = this.parseActAnchors(lines, proc).find((a) => a.id === id);
      if (anchor) {
        const header = headers.find((h) => h.lineIdx > anchor.openIdx && h.lineIdx < anchor.closeIdx);
        return {
          id: anchor.id,
          anchored: true,
          headerLineIdx: header ? header.lineIdx : anchor.openIdx + 1,
          contentStart: anchor.openIdx + 1,
          contentEnd: anchor.closeIdx
        };
      }
    }
    if (!taskText) return null;
    let index = headers.findIndex((h) => h.text === taskText && h.checked);
    if (index < 0) index = headers.findIndex((h) => h.text === taskText);
    if (index < 0) return null;
    const row = headers[index];
    let end = index + 1 < headers.length ? headers[index + 1].lineIdx : proc.end;
    // 下一块的锚点 open 注释可能位于其块头之前，当前块范围需在它之前截止，避免补锚点时吞掉邻块锚点
    for (let i = row.lineIdx + 1; i < end; i++) {
      if (/^<!--\s*act:block\s+id="/.test((lines[i] || "").trim())) { end = i; break; }
    }
    return { id: row.id || null, anchored: false, headerLineIdx: row.lineIdx, contentStart: row.lineIdx, contentEnd: end };
  }
  // 锚点内写入唯一出口：updater(innerLines, blk) 返回新行数组（含块头行），返回 null 表示放弃写入。
  // 无锚点旧块首次写入时惰性补锚点；尾部空行/--- 分隔线留在锚点外。
  updateProcessBlock(content, locator, updater) {
    const { lines, map } = this.splitDailySections(content);
    const proc = map.process;
    if (!proc) return null;
    const blk = this.resolveProcessBlock(lines, proc, locator);
    if (!blk) return null;
    const inner = lines.slice(blk.contentStart, blk.contentEnd);
    const nextInner = updater(inner.slice(), blk);
    if (!nextInner) return null;
    if (blk.anchored) {
      if (nextInner.join("\n") === inner.join("\n")) return { content, changed: false, id: blk.id };
      const out = [...lines.slice(0, blk.contentStart), ...nextInner, ...lines.slice(blk.contentEnd)];
      return { content: out.join("\n"), changed: true, id: blk.id };
    }
    const core = [...nextInner];
    const tail = [];
    while (core.length && (core[core.length - 1].trim() === "" || /^-{3,}$/.test(core[core.length - 1].trim()))) {
      tail.unshift(core.pop());
    }
    const id = blk.id || this.newActBlockId();
    const out = [
      ...lines.slice(0, blk.contentStart),
      `<!-- act:block id="${id}" -->`,
      ...core,
      "<!-- /act:block -->",
      ...tail,
      ...lines.slice(blk.contentEnd)
    ];
    return { content: out.join("\n"), changed: true, id };
  }
  parseProcessHeaderRows(lines, proc) {
    const rows = [];
    const anchors = this.parseActAnchors(lines, proc);
    for (let i = proc.start + 1; i < proc.end; i++) {
      const hm = lines[i].match(/^(?:[-*]|\d+\.)\s+\[([ xX])\]\s*(.+)$/);
      if (!hm) continue;
      const info = this.cleanTaskText(hm[2]);
      if (!info.text) continue;
      const anchor = anchors.find((a) => i > a.openIdx && i < a.closeIdx);
      rows.push({ lineIdx: i, checked: hm[1].toLowerCase() === "x", text: info.text, rest: hm[2], id: anchor ? anchor.id : null });
    }
    return rows;
  }
  // 纯函数：给定全文行数组，返回每行的卡片装饰计划（CM-free，可单测）。
  // 结果数组与 lines 等长：null = 无装饰；{hide:true} = 锚点注释行隐藏；
  // {state,pos,blockId} = 卡片内容行，pos ∈ first/mid/last。
  buildBlockLineDecorations(lines) {
    var result = new Array(lines.length).fill(null);
    var blocks = actScanBlocks(lines);
    for (var b = 0; b < blocks.length; b++) {
      var block = blocks[b];
      if (block.openIdx >= 0 && block.openIdx < lines.length) result[block.openIdx] = { hide: true, blockId: block.id };
      if (block.closeIdx >= 0 && block.closeIdx < lines.length) result[block.closeIdx] = { hide: true, blockId: block.id };
      var state = actBlockStateFromLines(lines, block);
      var firstIdx = null, lastIdx = null;
      for (var i = block.openIdx + 1; i < block.closeIdx; i++) {
        if (i < 0 || i >= lines.length) continue;
        if ((lines[i] || "").trim() !== "") {
          if (firstIdx === null) firstIdx = i;
          lastIdx = i;
        }
      }
      for (var i = block.openIdx + 1; i < block.closeIdx; i++) {
        if (i < 0 || i >= lines.length) continue;
        var pos = "mid";
        if (firstIdx !== null && firstIdx === lastIdx) pos = "single";
        else if (i === firstIdx) pos = "first";
        else if (i === lastIdx) pos = "last";
        result[i] = { state: state, pos: pos, blockId: block.id };
      }
    }
    return result;
  }
  // 注册实时预览 CodeMirror 装饰 + 阅读视图 Markdown 后处理器（纯渲染层）
  registerProcessCardRendering() {
    ACT_PLUGIN_REF = this;
    var cmView, cmState;
    try {
      cmView = require("@codemirror/view");
      cmState = require("@codemirror/state");
    } catch (e) {
      return;
    }
    var EditorView = cmView.EditorView, Decoration = cmView.Decoration, WidgetType = cmView.WidgetType, ViewPlugin = cmView.ViewPlugin;
    var StateField = cmState.StateField, StateEffect = cmState.StateEffect, Compartment = cmState.Compartment;
    var self = this;

    class HideAnchorWidget extends WidgetType {
      toDOM() {
        var span = document.createElement("span");
        span.className = "act-anchor-hidden-widget";
        return span;
      }
      ignoreEvent() { return true; }
      eq() { return true; }
    }

    ACT_CM_FORCE_EFFECT = StateEffect.define();

    // 锚点注释行始终隐藏（实现细节，与卡片开关无关）；卡片样式由 buildCardLineDecos 单独受开关控制。
    function build(doc) {
      var lines = [];
      for (var n = 1; n <= doc.lines; n++) lines.push(doc.line(n).text);
      var plan = self.buildBlockLineDecorations(lines);
      var decors = [];
      for (var i = 0; i < plan.length; i++) {
        var p = plan[i];
        if (!p || !p.hide) continue;
        var lineNo = i + 1;
        if (lineNo > doc.lines) break;
        var line = doc.line(lineNo);
        var isLast = lineNo >= doc.lines;
        var from = line.from;
        var to = isLast ? Math.min(line.to, doc.length) : Math.min(line.to + 1, doc.length);
        if (to > from) decors.push(Decoration.replace({ widget: new HideAnchorWidget(), block: true }).range(from, to));
      }
      decors.sort(function (a, b) { return a.from - b.from || a.to - b.to; });
      try { return Decoration.set(decors, true); } catch (e) { return Decoration.none; }
    }

    var field = StateField.define({
      create: function (state) { return build(state.doc); },
      update: function (value, tr) {
        if (tr.docChanged || tr.effects.some(function (e) { return e.is(ACT_CM_FORCE_EFFECT); })) {
          return build(tr.state.doc);
        }
        return value;
      },
      provide: function (f) { return EditorView.decorations.from(f); }
    });

    this.registerEditorExtension(field);

    // 卡片行装饰：用 Decoration.mark 包裹行内容作"存在性标记"（class 由 CM6 渲染管线持续注入，
    // 不被 HyperMD 擦掉）。不直接给 .cm-line 加 class（会被 HyperMD 擦掉）、也不给 mark 设
    // display:block（会把一行内被切分的多段 mark 各撑成块行，打碎布局）；视觉由 styles.css 的
    // .cm-line:has(.act-lp-card-mark...) 选择器打到父 .cm-line 上（:has 基于后代匹配，擦父 class 不影响）。
    function buildCardLineDecos(doc) {
      if (!self.settings.renderProcessCards) return Decoration.none;
      var lines = []; for (var n = 1; n <= doc.lines; n++) lines.push(doc.line(n).text);
      var plan = self.buildBlockLineDecorations(lines);
      var decors = [];
      for (var i = 0; i < plan.length; i++) {
        var p = plan[i]; if (!p || !p.state) continue;
        var lineNo = i + 1; if (lineNo > doc.lines) break;
        var line = doc.line(lineNo);
        var markCls = "act-lp-card-mark act-lp-card-mark--" + p.state + " act-lp-card-mark--" + p.pos;
        decors.push(Decoration.mark({ class: markCls, inclusiveStart: true, inclusiveEnd: true }).range(line.from, line.to));
      }
      decors.sort(function (a, b) { return a.from - b.from; });
      try { return Decoration.set(decors, true); } catch (e) { return Decoration.none; }
    }
    var cardLineField = StateField.define({
      create: function (s) { return buildCardLineDecos(s.doc); },
      update: function (value, tr) {
        if (tr.docChanged || tr.effects.some(function (e) { return e.is(ACT_CM_FORCE_EFFECT); })) return buildCardLineDecos(tr.state.doc);
        return value;
      },
      provide: function (f) { return EditorView.decorations.from(f); }
    });
    this.registerEditorExtension(cardLineField);

    // 实时预览卡片由 cardLineField（Decoration.mark 标记行 + styles.css :has() 给父 .cm-line 上样式）
    // 负责；切换开关时 dispatch ACT_CM_FORCE_EFFECT 触发该 StateField 重建即可，无需 ViewPlugin。

    this.registerMarkdownPostProcessor(function (el, ctx) {
      try { self.processCardPostProcessor(el, ctx); } catch (e) {}
    });
  }
  // 阅读视图：Obsidian 会把 <!-- --> 注释从渲染 DOM 中剥离，锚点行变成空 section <div>，
  // 且部分版本里 ctx.getSectionInfo(el).text 总返回文档前缀、不可靠。因此用 info.lineStart/
  // lineEnd（0 基，与 actScanBlocks 数组下标一致）配合源文件行内容识别锚点，再把开/闭锚点之间
  // 的内容 section 包裹成卡片。无锚点则零操作；纯渲染层，不改 md 源文件。
  getProcessCardFileInfo(sourcePath) {
    if (!sourcePath) return null;
    var file = this.app.vault.getAbstractFileByPath(sourcePath);
    if (!file) return null;
    var cache = this._ppLineCache || (this._ppLineCache = new Map());
    var mtime = file.stat ? file.stat.mtime : 0;
    var hit = cache.get(sourcePath);
    if (hit && hit.mtime === mtime) return hit;
    var lines = null;
    try {
      var fs = require("fs");
      var pathMod = require("path");
      var base = this.app.vault.adapter.basePath;
      var full = pathMod.join(base, sourcePath);
      lines = fs.readFileSync(full, "utf8").split("\n");
    } catch (e) { lines = null; }
    if (!lines) return null;
    var rec = { mtime: mtime, lines: lines, blocks: actScanBlocks(lines) };
    cache.set(sourcePath, rec);
    return rec;
  }
  processCardPostProcessor(el, ctx) {
    if (!this.settings.renderProcessCards) return;
    if (!el || !ctx || typeof ctx.getSectionInfo !== "function") return;
    if (!ctx.sourcePath) return;
    var info;
    try { info = ctx.getSectionInfo(el); } catch (e) { return; }
    if (!info || typeof info.lineStart !== "number") return;
    // 给每个渲染元素打上源行号（0 基），供阅读视图 _runCardPass 定位回退用。
    // 实时预览的卡片由 cardLineField（Decoration.mark + styles.css :has()）负责，不依赖后处理器。
    try {
      if (el.dataset) { el.dataset.actLs = String(info.lineStart); el.dataset.actLe = String(info.lineEnd); }
    } catch (e) {}
    this._scheduleCardPass(ctx.sourcePath);
  }
  _scheduleCardPass(sourcePath) {
    var self = this;
    var pending = this._ppPending || (this._ppPending = new Set());
    if (pending.has(sourcePath)) return;
    pending.add(sourcePath);
    setTimeout(function () {
      pending.delete(sourcePath);
      try { self._runCardPass(sourcePath); } catch (e) {}
    }, 250);
  }
  _buildSectionLineMap(mv) {
    var map = new Map();
    try {
      var sections = mv && mv.previewMode && mv.previewMode.renderer && mv.previewMode.renderer.sections;
      if (sections && sections.length) {
        for (var i = 0; i < sections.length; i++) {
          var sec = sections[i];
          if (!sec || !sec.el) continue;
          var st = sec.start, en = sec.end;
          var sLine = typeof st === "number" ? st : (st && typeof st.line === "number" ? st.line : null);
          var eLine = typeof en === "number" ? en : (en && typeof en.line === "number" ? en.line : sLine);
          if (sLine == null || isNaN(sLine)) continue;
          map.set(sec.el, { s: sLine, e: eLine == null || isNaN(eLine) ? sLine : eLine });
        }
      }
    } catch (e) {}
    return map;
  }
  _sectionRange(el, lineMap) {
    if (lineMap && lineMap.has(el)) return lineMap.get(el);
    if (el.dataset && el.dataset.actLs != null) {
      var s = Number(el.dataset.actLs);
      var e = el.dataset.actLe != null ? Number(el.dataset.actLe) : s;
      if (!isNaN(s) && !isNaN(e)) return { s: s, e: e };
    }
    return null;
  }
  _runCardPass(sourcePath) {
    if (!this.settings.renderProcessCards) return;
    var leaves = this.app.workspace.getLeavesOfType("markdown");
    for (var i = 0; i < leaves.length; i++) {
      var mv = leaves[i].view;
      if (!mv || !mv.file || mv.file.path !== sourcePath) continue;
      var pm = mv.previewMode;
      var container = pm && pm.containerEl;
      if (!container) continue;
      var sizer = container.querySelector(".markdown-preview-sizer") || container;
      var lineMap = this._buildSectionLineMap(mv);
      this._wrapBlocksInSizer(sizer, sourcePath, lineMap);
    }
  }
  _wrapBlocksInSizer(sizer, sourcePath, lineMap) {
    var rec = this.getProcessCardFileInfo(sourcePath);
    if (!rec || !rec.blocks || !rec.blocks.length) return;
    var doc = sizer.ownerDocument || document;
    var blocks = rec.blocks;
    for (var bi = 0; bi < blocks.length; bi++) {
      var b = blocks[bi];
      if (sizer.querySelector('.act-block-card[data-act-card="' + b.id + '"]')) continue;
      var openEl = null, closeEl = null;
      var contentEls = [];
      var bleed = false;
      var kids = sizer.children;
      for (var ci = 0; ci < kids.length; ci++) {
        var c = kids[ci];
        if (c.classList && c.classList.contains("act-block-card")) continue;
        var rng = this._sectionRange(c, lineMap);
        if (!rng) continue;
        var s = rng.s, e = rng.e;
        // 独立开锚点 section（整行即开锚点）
        if (s === b.openIdx && e === b.openIdx) { openEl = c; continue; }
        // 独立闭锚点 section（整行即闭锚点）
        if (s === b.closeIdx && e === b.closeIdx) { closeEl = c; continue; }
        // 与块内容区间 (openIdx, closeIdx) 有重叠即为内容（兼容锚点与内容被合并到同一 section）
        if (s <= b.closeIdx - 1 && e >= b.openIdx + 1) {
          contentEls.push(c);
          // 该 section 越过当前块边界（与邻块合并），无法干净切分 → 跳过此块，降级为原生渲染
          if (s < b.openIdx || e > b.closeIdx) bleed = true;
          continue;
        }
      }
      if (bleed || contentEls.length === 0) continue;
      var state = actBlockStateFromLines(rec.lines, b);
      var card = doc.createElement("div");
      card.className = "act-block-card act-block-card--" + state;
      card.setAttribute("data-act-card", b.id);
      card.setAttribute("data-act-state", state);
      card.setAttribute("data-act-card-processed", "1");
      var ref = openEl || contentEls[0];
      var parent = ref.parentNode;
      if (!parent) continue;
      parent.insertBefore(card, ref);
      for (var k = 0; k < contentEls.length; k++) card.appendChild(contentEls[k]);
      if (openEl && openEl.parentNode === parent) parent.removeChild(openEl);
      if (closeEl && closeEl.parentNode === parent) parent.removeChild(closeEl);
    }
  }
  // 切换开关后刷新已打开的 Markdown 视图。
  // 实时预览：dispatch ACT_CM_FORCE_EFFECT 重建装饰；
  // 阅读视图：此版本 Obsidian 的 previewMode.rerender() / mode 切换 / 同文件 reopen 都不会
  // 重新触发 MarkdownPostProcessor，因此不靠重渲染——ON 时用 renderer.sections 的行号直接
  // 包裹，OFF 时直接把卡片解包移除。
  rerenderProcessCardViews() {
    if (ACT_CM_FORCE_EFFECT && this.app && this.app.workspace) {
      try {
        this.app.workspace.iterateAllLeaves(function (leaf) {
          var view = leaf && leaf.view;
          var cm = view && view.editor && view.editor.cm;
          if (cm && cm.dispatch) {
            try { cm.dispatch({ effects: ACT_CM_FORCE_EFFECT.of(null) }); } catch (e) {}
          }
        });
      } catch (e) {}
    }
    try {
      var MarkdownView = import_obsidian.MarkdownView;
      var leaves = this.app.workspace.getLeavesOfType("markdown");
      for (var i = 0; i < leaves.length; i++) {
        var mv = leaves[i].view;
        if (!(mv instanceof MarkdownView) || !mv || !mv.file) continue;
        var pm = mv.previewMode;
        var container = pm && pm.containerEl;
        if (!container) continue;
        if (this.settings.renderProcessCards) {
          var sizer = container.querySelector(".markdown-preview-sizer") || container;
          this._wrapBlocksInSizer(sizer, mv.file.path, this._buildSectionLineMap(mv));
        } else {
          var cards = container.querySelectorAll(".act-block-card");
          for (var ci = 0; ci < cards.length; ci++) {
            var card = cards[ci];
            var parent = card.parentNode;
            if (!parent) continue;
            while (card.firstChild) parent.insertBefore(card.firstChild, card);
            parent.removeChild(card);
          }
        }
      }
    } catch (e) {}
  }
  // ============ 飞书快记（手机发群消息，电脑开机后拉取归位） ============
  larkQuick() {
    if (!this.settings.larkQuick) this.settings.larkQuick = Object.assign({}, LARK_QUICK_DEFAULT);
    return this.settings.larkQuick;
  }
  async larkHttp(options) {
    return await (0, import_obsidian.requestUrl)(options);
  }
  // 凭据优先级：插件内手动配置 > 本机 lark-cli 已授权应用（~/.lark-cli/config.json）
  // 避免把 appSecret 写进 Vault 的 data.json，防止随库同步/备份外泄
  async larkCredentials() {
    const cfg = this.larkQuick();
    if (cfg.appSecret) return { appId: cfg.appId, appSecret: cfg.appSecret, source: "plugin" };
    if (this.larkCliCredentials) return this.larkCliCredentials;
    try {
      const fs = require("fs");
      const os = require("os");
      const path = require("path");
      const file = path.join(os.homedir(), ".lark-cli", "config.json");
      const parsed = JSON.parse(fs.readFileSync(file, "utf8"));
      const apps = Array.isArray(parsed.apps) ? parsed.apps : [];
      const hit = apps.find((a) => a && a.appId === cfg.appId) || apps[0];
      if (hit && typeof hit.appSecret === "string" && hit.appSecret) {
        this.larkCliCredentials = { appId: hit.appId, appSecret: hit.appSecret, source: "lark-cli" };
        return this.larkCliCredentials;
      }
      throw new Error("本机 lark-cli 密钥由系统安全存储托管，请使用 lark-cli 通道");
    } catch (error) {
      throw new Error(`未找到飞书凭据：${error instanceof Error ? error.message : String(error)}`);
    }
  }
  async larkTenantToken(force = false) {
    const creds = await this.larkCredentials();
    if (!force && this.larkTokenCache && this.larkTokenCache.expireAt > Date.now() + 6e4) {
      return this.larkTokenCache.token;
    }
    const resp = await this.larkHttp({
      url: `${LARK_API_BASE}/auth/v3/tenant_access_token/internal`,
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ app_id: creds.appId, app_secret: creds.appSecret })
    });
    const data = resp.json || {};
    if (data.code !== 0 || !data.tenant_access_token) {
      throw new Error(`飞书授权失败：${data.msg || data.code || resp.status}`);
    }
    this.larkTokenCache = { token: data.tenant_access_token, expireAt: Date.now() + (data.expire - 300) * 1e3 };
    return this.larkTokenCache.token;
  }
  async larkApi(route, options = {}) {
    const cfg = this.larkQuick();
    const token = await this.larkTenantToken(options.refreshToken === true);
    const resp = await this.larkHttp({
      url: `${LARK_API_BASE}${route}`,
      method: options.method || "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json; charset=utf-8"
      },
      body: options.body ? JSON.stringify(options.body) : void 0,
      throw: false
    });
    const data = resp.json || {};
    if (data.code === 99991663 && options.refreshToken !== true) {
      return await this.larkApi(route, Object.assign({}, options, { refreshToken: true }));
    }
    if (resp.status >= 400 || data.code !== 0) {
      throw new Error(`飞书接口失败 ${route}：${data.msg || data.code || resp.status}`);
    }
    return data.data || {};
  }
  larkMessagePlainText(msg) {
    let body = {};
    try {
      body = JSON.parse(msg.body?.content || "{}");
    } catch (error) {
      return "";
    }
    if (msg.msg_type === "text") return (body.text || "").trim();
    if (msg.msg_type === "post") {
      const parts = [];
      if (body.title) parts.push(body.title);
      for (const para of body.content || []) {
        const seg = (para || []).filter((n) => n.tag === "text" || n.tag === "a").map((n) => n.text || "").join("");
        if (seg.trim()) parts.push(seg.trim());
      }
      return parts.join("\n").trim();
    }
    return "";
  }
  async larkDownloadImage(msg) {
    const cfg = this.larkQuick();
    let body = {};
    try {
      body = JSON.parse(msg.body?.content || "{}");
    } catch (error) {
      return "";
    }
    const key = body.image_key;
    if (!key) return "";
    const token = await this.larkTenantToken();
    const resp = await this.larkHttp({
      url: `${LARK_API_BASE}/im/v1/messages/${encodeURIComponent(msg.message_id)}/resources/${encodeURIComponent(key)}?type=image`,
      method: "GET",
      headers: { Authorization: `Bearer ${token}` },
      throw: false
    });
    if (resp.status >= 400) throw new Error(`飞书图片下载失败：${resp.status}`);
    const folder = "ACT/+/_storage/attachments/lark";
    const parts = folder.split("/");
    let cur = "";
    for (const part of parts) {
      cur = cur ? `${cur}/${part}` : part;
      if (!this.app.vault.getAbstractFileByPath(cur)) {
        try {
          await this.app.vault.createFolder(cur);
        } catch (error) {
          if (!this.app.vault.getAbstractFileByPath(cur)) throw error;
        }
      }
    }
    const path = `${folder}/${msg.message_id}.png`;
    if (!this.app.vault.getAbstractFileByPath(path)) {
      await this.app.vault.createBinary(path, resp.arrayBuffer);
    }
    return path;
  }
  async ensureDailyForLark(dateStr) {
    const existing = this.findDailyFileByDate(dateStr);
    if (existing) return existing;
    const path = getDailyPath(this.F.daily, new Date(`${dateStr}T12:00:00`));
    const dir = path.slice(0, path.lastIndexOf("/"));
    const parts = dir.split("/");
    let cur = "";
    for (const part of parts) {
      cur = cur ? `${cur}/${part}` : part;
      if (!this.app.vault.getAbstractFileByPath(cur)) {
        try {
          await this.app.vault.createFolder(cur);
        } catch (error) {
          if (!this.app.vault.getAbstractFileByPath(cur)) throw error;
        }
      }
    }
    const template = await this.getDailyTemplate();
    return await this.app.vault.create(path, template);
  }
  appendLarkEntriesToDaily(dateStr, entries, content) {
    const { lines, map } = this.splitDailySections(content);
    const byTarget = { process: [], tomorrow: [] };
    let inserted = 0;
    for (const entry of entries) {
      if (content.includes(`lark:${entry.id}`)) continue;
      byTarget[entry.target === "tomorrow" ? "tomorrow" : "process"].push(entry);
      inserted++;
    }
    if (!inserted) return { content, inserted: 0 };
    // 明日计划在过程区之后，先插后面可避免索引失效
    for (const target of ["tomorrow", "process"]) {
      const list = byTarget[target];
      if (!list.length) continue;
      let sec = map[target];
      if (!sec) sec = map.process;
      if (!sec) return { content, inserted: 0 };
      if (target === "tomorrow") {
        for (let i = sec.end - 1; i > sec.start; i--) {
          if (lines[i].trim() === "-") {
            lines.splice(i, 1);
            sec.end--;
          }
        }
      }
      const blocks = [];
      list.forEach((entry, idx) => {
        if (idx) blocks.push("");
        blocks.push(...entry.lines);
      });
      let at = sec.end;
      while (at > sec.start + 1 && lines[at - 1].trim() === "") at--;
      lines.splice(at, 0, "", ...blocks, "");
    }
    return { content: lines.join("\n"), inserted };
  }
  // 优先走本机 lark-cli（密钥在系统安全存储，插件不接触）；不可用时回退到直接 OpenAPI
  larkCliCandidates() {
    const cfg = this.larkQuick();
    const cands = [];
    if (cfg.cliPath) cands.push(cfg.cliPath);
    try {
      const fs = require("fs");
      const os = require("os");
      const path = require("path");
      const base = path.join(os.homedir(), ".trae-cn", "plugins", "trae-remote-official", "lark");
      const versions = fs.readdirSync(base).sort().reverse();
      for (const v of versions) {
        const p = path.join(base, v, "bin", "lark-cli.exe");
        if (fs.existsSync(p)) cands.push(p);
      }
    } catch (error) {
    }
    cands.push("lark-cli");
    return cands;
  }
  async larkCliJson(args) {
    const { execFile } = require("child_process");
    const run = (bin) => new Promise((resolve, reject) => {
      execFile(bin, args, { windowsHide: true, shell: bin === "lark-cli", maxBuffer: 16 * 1024 * 1024 }, (err, out, errOut) => {
        if (err) {
          err.stderr = errOut;
          return reject(err);
        }
        resolve(out);
      });
    });
    let lastError = null;
    for (const bin of this.larkCliCandidates()) {
      let stdout;
      try {
        stdout = await run(bin);
      } catch (error) {
        lastError = error;
        if (error && error.code === "ENOENT") continue;
        break;
      }
      const start = stdout.indexOf("{");
      if (start < 0) throw new Error("lark-cli 输出异常");
      const parsed = JSON.parse(stdout.slice(start));
      if (parsed.ok === false) throw new Error(parsed.error?.message || "lark-cli 调用失败");
      return parsed;
    }
    throw new Error(`无法执行 lark-cli：${lastError ? lastError.message : "未找到可执行文件"}`);
  }
  larkTimestampToDate(value) {
    const n = Number(value);
    if (!Number.isFinite(n)) return /* @__PURE__ */ new Date(NaN);
    // 飞书 OpenAPI 返回毫秒，lark-cli 可能返回秒或日期字符串
    return new Date(n > 1e11 ? n : n * 1e3);
  }
  larkParseCliTime(value) {
    if (value == null) return /* @__PURE__ */ new Date(NaN);
    if (/^\d+$/.test(String(value))) return this.larkTimestampToDate(value);
    return new Date(String(value).replace(" ", "T"));
  }
  async larkCollectViaCli() {
    const cfg = this.larkQuick();
    const data = await this.larkCliJson([
      "im", "+chat-messages-list", "--chat-id", cfg.chatId, "--as", "bot",
      "--format", "json", "--no-reactions", "--page-all", "--page-limit", "4"
    ]);
    const msgs = data.data?.messages || [];
    return msgs.map((m) => ({
      source: "cli",
      id: m.message_id,
      raw: m,
      senderType: m.msg_type === "system" ? "system" : m.sender?.sender_type || "user",
      when: this.larkParseCliTime(m.create_time),
      msgType: m.msg_type,
      text: m.msg_type === "text" || m.msg_type === "post" ? String(m.content || "") : m.content ? String(m.content) : `（${m.msg_type || "未知"} 消息，请到飞书查看）`
    }));
  }
  async larkCollectViaApi() {
    const cfg = this.larkQuick();
    const items = [];
    let pageToken = "";
    for (let page = 0; page < LARK_MAX_PAGES; page++) {
      const qs = new URLSearchParams({
        container_id_type: "chat",
        container_id: cfg.chatId,
        sort_type: "ByCreateTimeAsc",
        page_size: "50"
      });
      if (pageToken) qs.set("page_token", pageToken);
      const data = await this.larkApi(`/im/v1/messages?${qs.toString()}`);
      items.push(...data.items || []);
      if (!data.has_more || !data.page_token) break;
      pageToken = data.page_token;
    }
    return items.map((msg) => ({
      source: "api",
      id: msg.message_id,
      raw: msg,
      senderType: msg.msg_type === "system" ? "system" : msg.sender?.sender_type || "",
      when: this.larkTimestampToDate(msg.create_time),
      msgType: msg.msg_type,
      text: null
    }));
  }
  async larkCollectEntries() {
    const cfg = this.larkQuick();
    // 填了 App Secret 就优先直连；否则优先 lark-cli，另一通道兜底
    const order = cfg.appSecret ? ["api", "cli"] : ["cli", "api"];
    let firstError = null;
    for (const channel of order) {
      try {
        return channel === "api" ? await this.larkCollectViaApi() : await this.larkCollectViaCli();
      } catch (error) {
        console.error(`[ACT] 飞书快记 ${channel} 通道失败`, error);
        if (!firstError) firstError = error;
        else {
          throw new Error(`${order[0]} 通道失败：${firstError instanceof Error ? firstError.message : String(firstError)}；备用通道也失败：${error instanceof Error ? error.message : String(error)}`);
        }
      }
    }
    throw new Error("飞书消息拉取失败");
  }
  async syncLarkQuickCapture(options = {}) {
    const cfg = this.larkQuick();
    if (!cfg.appId || !cfg.chatId) {
      return { ok: false, imported: 0, reason: "unconfigured" };
    }
    const result = { ok: true, imported: 0, skipped: 0, dates: [], errors: [] };
    const entries = await this.larkCollectEntries();
    const pending = [];
    for (const entry of entries) {
      if (!entry.id || cfg.imported[entry.id]) continue;
      if (entry.senderType !== "user") continue;
      if (!entry.when || Number.isNaN(entry.when.getTime())) continue;
      pending.push(entry);
    }
    for (const entry of pending) {
      const msg = entry.raw;
      const when = entry.when;
      const dateStr = formatDateOnly(when);
      const timeStr = formatTime(when);
      const marker = `<!-- lark:${entry.id} -->`;
      const lines = [];
      let target = "process";
      try {
        if (entry.source === "api" && entry.msgType === "image") {
          const path = await this.larkDownloadImage(msg);
          lines.push(`> [${timeStr}] 💬 手机图片 ${marker}`);
          if (path) lines.push(`> ![[${path}]]`);
        } else {
          const text = entry.source === "cli" ? entry.text : this.larkMessagePlainText(msg);
          if (!text) {
            lines.push(`> [${timeStr}] 💬 （${entry.msgType || "未知"} 消息，请到飞书查看）${marker}`);
          } else {
            // 以「明天/明日/明早」开头的快记 = 明日计划，其余 = 当天过程事实
            const planMatch = text.trim().match(/^(?:明天|明日|明早)\s*/);
            const planBody = planMatch ? text.trim().slice(planMatch[0].length).trim() : "";
            if (planBody) {
              target = "tomorrow";
              const rows = planBody.split("\n");
              lines.push(`- ${rows[0]} ${marker}`);
              for (const row of rows.slice(1)) lines.push(`  ${row}`);
            } else {
              const rows = text.split("\n");
              lines.push(`> [${timeStr}] 💬 ${rows[0]} ${marker}`);
              for (const row of rows.slice(1)) lines.push(`> ${row}`);
            }
          }
        }
        const file = await this.ensureDailyForLark(dateStr);
        const content = await this.app.vault.read(file);
        const appended = this.appendLarkEntriesToDaily(dateStr, [ { id: entry.id, lines, target } ], content);
        if (appended.inserted > 0) {
          await this.app.vault.modify(file, appended.content);
          result.imported++;
          if (!result.dates.includes(dateStr)) result.dates.push(dateStr);
          cfg.imported[entry.id] = dateStr;
          await this.saveSettings();
          if (entry.source === "cli") {
            void this.larkCliJson([
              "im", "reactions", "create",
              "--params", JSON.stringify({ message_id: entry.id }),
              "--data", JSON.stringify({ reaction_type: { emoji_type: "DONE" } }),
              "--as", "bot"
            ]).catch(() => {
            });
          } else {
            void this.larkApi(`/im/v1/messages/${encodeURIComponent(entry.id)}/reactions`, {
              method: "POST",
              body: { reaction_type: { emoji_type: "DONE" } }
            }).catch(() => {
            });
          }
        } else if (content.includes(marker)) {
          result.skipped++;
          cfg.imported[entry.id] = dateStr;
          await this.saveSettings();
        } else {
          result.errors.push(`${entry.id}: 日报「过程」区写入失败，未标记为已导入，可重试`);
        }
      } catch (error) {
        result.errors.push(`${entry.id}: ${error instanceof Error ? error.message : String(error)}`);
      }
    }
    const ids = Object.keys(cfg.imported);
    if (ids.length > 500) {
      for (const id of ids.slice(0, ids.length - 500)) delete cfg.imported[id];
    }
    cfg.lastSyncAt = Date.now();
    await this.saveSettings();
    if (!options.silent) {
      if (result.imported > 0) new import_obsidian.Notice(`[ACT] 飞书快记已归档 ${result.imported} 条 → ${result.dates.join("、")}`);
      else if (result.errors.length) new import_obsidian.Notice(`[ACT] 飞书快记有 ${result.errors.length} 条失败，详见控制台`);
      else new import_obsidian.Notice("[ACT] 飞书快记无新消息");
    }
    if (result.errors.length) console.error("[ACT] 飞书快记同步失败明细", result.errors);
    return result;
  }
  // v3.2：任务行紧随其后的独立附件行（![[...]] / ![](…)，中间不留空行），跨天延续时随任务带走
  collectFollowingEmbeds(lines, fromIdx, endIdx) {
    const embeds = [];
    for (let i = fromIdx + 1; i < endIdx; i++) {
      const t = lines[i].trim();
      if (/^!\[\[[^\]]+\]\]$/.test(t) || /^!\[[^\]]*\]\([^)]+\)$/.test(t)) {
        embeds.push(t);
        continue;
      }
      break;
    }
    return embeds;
  }
  collectOpenProcessBlocks(content) {
    const { lines, map } = this.splitDailySections(content);
    const proc = map.process;
    if (!proc) return [];
    const blocks = [];
    const headers = this.parseProcessHeaderRows(lines, proc);
    for (const h of headers) {
      if (h.checked) continue;
      // v2.0.6：剥离 v1.x 遗留徽章 emoji（🟣🟡等），不让它随 ⏭ 永远滚动
      const raw = h.rest.trim().replace(/^[⏭\s]+/, "").replace(/[🟣🟡🟠🔴⚪🟢]/g, "").replace(/\s{2,}/g, " ").trim();
      if (!raw || raw === "（暂无）") continue;
      // v2.0.2：//取消 //闭环 = 任务已结束，不滚动（留在当日作历史，进周报对应区）
      if (this.isCancelled(raw) || this.isClosed(raw)) continue;
      // v3.0：跨天只延续标题，子任务与笔记留在原日报；v3.2 仅追加紧贴任务的独立附件行
      blocks.push({ text: h.text, raw, embeds: this.collectFollowingEmbeds(lines, h.lineIdx, proc.end) });
    }
    return blocks;
  }
  insertFrontmatterLine(content, key, value) {
    const lines = content.split("\n");
    if (lines[0] !== "---") {
      return ["---", `${key}: ${value}`, "---", ...lines].join("\n");
    }
    for (let i = 1; i < Math.min(lines.length, 40); i++) {
      if (lines[i] === "---") {
        lines.splice(i, 0, `${key}: ${value}`);
        return lines.join("\n");
      }
    }
    return content;
  }
  // 播种：建报时把源区未完任务一次性播种进过程区；frontmatter process-seeded 幂等护栏
  async seedProcessArea(dailyFile) {
    const dateKey = this.dailyDateKey(dailyFile);
    if (!dateKey || this.isFrozenDate(dateKey)) return 0;
    let content;
    try {
      content = await this.app.vault.read(dailyFile);
    } catch (error) {
      return 0;
    }
    if (/^process-seeded:/m.test(content)) return 0;
    if (!/^##\s+过程/m.test(content)) return 0;
    const { lines, map } = this.splitDailySections(content);
    const proc = map.process;
    // 过程区已有用户块 → 不播种（只补标记），绝不覆盖用户输入
    const hasBlock = lines.slice(proc.start + 1, proc.end).some((l) => /^(?:[-*]|\d+\.)\s+\[[ xX]\]/.test(l) || /^\*\*.+\*\*/.test(l));
    const tasks = this.parseDailyTaskLines(content);
    const liveSources = tasks.filter((t2) => t2.indent === 0 && t2.text && !t2.checked && !this.isTemplatePlaceholder(t2.text) && ["plan", "temp", "open"].indexOf(t2.section) >= 0);
    const dedup = /* @__PURE__ */ new Map();
    for (const s of liveSources) if (!dedup.has(s.text)) dedup.set(s.text, s);
    const ordered = this.orderSourcesByFrom([...dedup.values()]);
    // v2.0.4 持续跟进区：⏭（滚过夜）块统一睡到分组小节下，当天新块在其上方
    // v3.1：阻塞块（//等X）收进「### ⏸ 等外部」，其余滚过夜块进「### ⏭ 持续跟进」
    // v3.2：只有昨天就已在滚动的块才进「⏭ 持续跟进」；首次滚过夜的块留在当天区
    const isCarried = (s) => /⏭/.test(s.rawText || "");
    const fresh = ordered.filter((s) => !isCarried(s));
    const carried = ordered.filter(isCarried);
    const rollingTexts = /* @__PURE__ */ new Set();
    const prevFile = await this.findPreviousDailyFile(dailyFile.basename);
    if (prevFile) {
      let prevContent = "";
      try {
        prevContent = await this.app.vault.read(prevFile);
      } catch (error) {
        prevContent = "";
      }
      for (const t2 of this.parseDailyTaskLines(prevContent)) {
        if (/^⏭/.test((t2.rawText || "").trim())) rollingTexts.add(t2.text);
      }
    }
    const carriedBlocked = carried.filter((s) => this.isBlocked(s.rawText || ""));
    const carriedNormal = carried.filter((s) => !this.isBlocked(s.rawText || "") && rollingTexts.has(s.text));
    const carriedFirstDay = carried.filter((s) => !this.isBlocked(s.rawText || "") && !rollingTexts.has(s.text));
    const blocks = [];
    // v3.0：播种只带任务标题（含行内标签），子任务与过程笔记留在原日报
    const pushSrc = (src) => {
      blocks.push(`<!-- act:block id="${this.newActBlockId()}" -->`, `- [ ] ${src.rawText.trim()}`, "<!-- /act:block -->", "");
    };
    const pushGroup = (title, list) => {
      if (list.length === 0) return;
      while (blocks.length && blocks[blocks.length - 1] === "") blocks.pop();
      blocks.push("", `### ${title}`, "");
      for (const src of list) pushSrc(src);
    };
    for (const src of fresh) pushSrc(src);
    for (const src of carriedFirstDay) pushSrc(src);
    pushGroup("⏸ 等外部", carriedBlocked);
    pushGroup("⏭ 持续跟进", carriedNormal);
    let next = content;
    if (!hasBlock && blocks.length > 0) {
      let insertAt = proc.start + 1;
      while (insertAt < proc.end) {
        const l = lines[insertAt];
        if (l.trim() === "") {
          insertAt++;
          continue;
        }
        if (l.trim() === "---") break;
        if (/^(?:[-*]|\d+\.)\s+\[[ xX]\]/.test(l) || /^\*\*.+\*\*/.test(l)) break;
        insertAt++;
      }
      if (insertAt > proc.end) insertAt = proc.end;
      const nextLines = [...lines.slice(0, insertAt), ...blocks, ...lines.slice(insertAt)];
      next = nextLines.join("\n");
    }
    next = this.insertFrontmatterLine(next, "process-seeded", dateKey);
    if (next !== content) {
      this.dailyCheckSyncing = true;
      try {
        await this.app.vault.modify(dailyFile, next);
      } finally {
        this.dailyCheckSyncing = false;
      }
    }
    return hasBlock || blocks.length === 0 ? 0 : ordered.length;
  }
  // v2.0.2 计划新增窄同步：计划/临时/未解决新写的任务 → 过程区尾部追加对应块
  // 仅追加（append-only），永不改写/删除已有内容；与既有块同名或互为包含的跳过（防改名产生重复）
  async appendNewPlanBlocks(dailyFile) {
    const dateKey = this.dailyDateKey(dailyFile);
    if (!dateKey || this.isFrozenDate(dateKey)) return 0;
    let content;
    try {
      content = await this.app.vault.read(dailyFile);
    } catch (error) {
      return 0;
    }
    const { lines, map } = this.splitDailySections(content);
    const proc = map.process;
    if (!proc) return 0;
    const tasks = this.parseDailyTaskLines(content);
    const headerRows = this.parseProcessHeaderRows(lines, proc);
    const blockTexts = headerRows.map((r) => r.text);
    const matchesBlock = (text) => blockTexts.some((b) => {
      if (b === text) return true;
      const shorter = b.length < text.length ? b : text;
      if (shorter.length < 4) return false;
      return b.includes(text) || text.includes(b);
    });
    const additions = [];
    for (const t of tasks) {
      if (t.indent > 0 || t.checked || !t.text) continue;
      if (["plan", "temp", "open"].indexOf(t.section) < 0) continue;
      if (this.isTemplatePlaceholder(t.text)) continue;
      if (matchesBlock(t.text)) continue;
      blockTexts.push(t.text);
      additions.push(t);
    }
    if (additions.length === 0) return 0;
    // v2.0.4 插入点：优先分组小节（⏸ 等外部 / ⏭ 持续跟进）之前（新任务区）；无分组则过程区末尾第一个分隔线之前
    let insertAt = -1;
    for (let i = proc.start + 1; i < proc.end; i++) {
      if (/^###\s*(?:⏭?\s*持续跟进|⏸\s*等外部)/.test(lines[i])) {
        insertAt = i;
        break;
      }
    }
    if (insertAt < 0) {
      insertAt = proc.end;
      let placed = false;
      for (let i = proc.end - 1; i > proc.start; i--) {
        const t2 = lines[i].trim();
        if (t2 === "") continue;
        if (t2 === "---") {
          insertAt = i;
          placed = true;
          continue;
        }
        if (!placed) insertAt = i + 1;
        break;
      }
    }
    const blockLines = [];
    for (const t of additions) blockLines.push(`<!-- act:block id="${this.newActBlockId()}" -->`, `- [ ] ${t.rawText.trim()}`, "<!-- /act:block -->");
    blockLines.push("");
    if (insertAt > proc.start + 1 && lines[insertAt - 1].trim() !== "") blockLines.unshift("");
    const nextLines = [...lines.slice(0, insertAt), ...blockLines, ...lines.slice(insertAt)];
    const next = nextLines.join("\n");
    if (next === content) return 0;
    this.dailyCheckSyncing = true;
    try {
      await this.app.vault.modify(dailyFile, next);
    } finally {
      this.dailyCheckSyncing = false;
    }
    return additions.length;
  }
  // 完成态窄写：对比快照发现过程区块头勾选翻转 → 块头/源区行/周报三处单行同步
  async applyCompletionState(dailyFile, options = {}) {
    const dateKey = this.dailyDateKey(dailyFile);
    if (!dateKey) return;
    let content;
    try {
      content = await this.app.vault.read(dailyFile);
    } catch (error) {
      return;
    }
    const { lines, map } = this.splitDailySections(content);
    const proc = map.process;
    const headers = proc ? this.parseProcessHeaderRows(lines, proc) : [];
    const current = /* @__PURE__ */ new Map();
    for (const h of headers) current.set(h.text, h);
    const prev = this.dailyProcessSnap ? this.dailyProcessSnap.get(dailyFile.path) : void 0;
    if (this.dailyProcessSnap) this.dailyProcessSnap.set(dailyFile.path, new Set([...current.values()].filter((h) => h.checked).map((h) => h.text)));
    if (prev === void 0) return; // 首次见到该文件：仅记录基线，不写
    // v2.0.7：历史日报（< 2026-09-23）开放「完成态窄写」——勾选/取消块头照常划线+✅；
    // 周报聚合（appendCompletionToWeekly/removeCompletionFromWeekly）仍按日期冻结，旧周报不被自动写入
    const frozen = this.isFrozenDate(dateKey);
    const newlyDone = [...current.values()].filter((h) => h.checked && !prev.has(h.text));
    const newlyUndone = [...current.values()].filter((h) => !h.checked && prev.has(h.text));
    if (newlyDone.length === 0 && newlyUndone.length === 0) return;
    const tasks = this.parseDailyTaskLines(content);
    const todayStr = dateKey; // v2.0.7：完成日期 = 日报自身日期（在历史日报里补勾应记当天）
    const nextLines = lines.slice();
    const weeklyAppend = [];
    const weeklyRemove = [];
    for (const row of newlyDone) {
      const hm = nextLines[row.lineIdx].match(/^((?:[-*]|\d+\.)\s+\[[xX]\]\s*)(.*)$/);
      if (hm) nextLines[row.lineIdx] = hm[1] + this.wrapStrike(hm[2]) + ` ✅${todayStr}`;
      const src = tasks.find((s) => ["focus", "plan", "temp", "open"].indexOf(s.section) >= 0 && s.indent === 0 && s.text === row.text && !s.checked);
      if (src) {
        const sm = nextLines[src.lineIdx].match(/^(\s*(?:[-*]|\d+\.)\s+)(.*)$/);
        if (sm) nextLines[src.lineIdx] = sm[1] + this.wrapStrike(sm[2]) + ` ✅${todayStr}`;
      }
      // v2.0.6：桶取自源任务（含行内 #标签）；无源时用块自身标签——修复临时事项 #工作 落错桶
      const bucket = src ? this.resolveTaskBucket(src, tasks) : this.resolveTaskBucket({ section: "process", text: row.text, tags: this.cleanTaskText(row.rest).tags, bucket: null, indent: 0 }, tasks);
      weeklyAppend.push({ text: row.text, bucket });
    }
    for (const row of newlyUndone) {
      const hm = nextLines[row.lineIdx].match(/^((?:[-*]|\d+\.)\s+\[[ ]\]\s*)(.*)$/);
      if (hm) nextLines[row.lineIdx] = hm[1] + this.unwrapStrike(hm[2]).replace(/\s*✅\s*\d{4}-\d{2}-\d{2}\s*$/, "").trim();
      const src = tasks.find((s) => ["focus", "plan", "temp", "open"].indexOf(s.section) >= 0 && s.indent === 0 && s.text === row.text);
      if (src) {
        const sm = nextLines[src.lineIdx].match(/^(\s*(?:[-*]|\d+\.)\s+)(.*)$/);
        if (sm) {
          const body = this.unwrapStrike(sm[2]).replace(/\s*✅\s*\d{4}-\d{2}-\d{2}\s*$/, "").trim();
          nextLines[src.lineIdx] = sm[1] + body;
        }
      }
      weeklyRemove.push(row.text);
    }
    const nextContent = nextLines.join("\n");
    if (nextContent !== content) {
      this.dailyCheckSyncing = true;
      try {
        await this.app.vault.modify(dailyFile, nextContent);
      } finally {
        this.dailyCheckSyncing = false;
      }
    }
    if (weeklyAppend.length && !frozen) {
      await this.appendCompletionToWeekly(dateKey, weeklyAppend.map((w) => ({ ...w, noteBasename: dailyFile.basename })));
      await this.syncFocusCheckins(dailyFile);
    }
    if (!frozen) {
      for (const text of weeklyRemove) {
        await this.removeCompletionFromWeekly(dateKey, dailyFile.basename, text);
      }
    } else if (newlyDone.length || newlyUndone.length) {
      console.warn(`[ACT] ${dateKey} 为历史日报：已按窄写更新完成态（划线/✅），周报保持冻结未写入`);
    }
    // 用户手动勾选完成后，可选补一句结果/证据；批量同步与测试不弹窗
    let outcomeChanged = false;
    if (options.promptResult && newlyDone.length) {
      for (const row of newlyDone) {
        const result = await this.promptCompletionResult(dailyFile, row.text, content, row.id || null);
        if (result) outcomeChanged = await this.appendCompletionResult(dailyFile, row.text, result.text, result.evidence, row.id || null) || outcomeChanged;
      }
    }
    if (!frozen && outcomeChanged) await this.refreshWeeklyDetailsForDate(dateKey);
    if (!frozen && (weeklyAppend.length || weeklyRemove.length || outcomeChanged)) {
      await this.refreshMonthlySummaryForDate(dateKey).catch((e) => console.warn("[ACT] 月报素材刷新失败", e));
    }
  }
  promptCompletionResult(dailyFile, taskText, content, blockId = null) {
    const evidence = this.dailyEvidenceCandidates(content);
    const selected = this.collectTaskEvidence(content, taskText, blockId);
    return new Promise((resolve) => {
      const modal = new CompletionResultModal(this.app, taskText, resolve, evidence, selected);
      modal.open();
    });
  }
  dailyEvidenceCandidates(content) {
    const found = /* @__PURE__ */ new Set();
    const add = (value) => {
      let path = String(value || "").trim();
      if (!path || /^[a-z][a-z0-9+.-]*:/i.test(path)) return;
      try { path = decodeURIComponent(path); } catch (error) { /* 保留原路径 */ }
      if (/\.(?:png|jpe?g|gif|webp|bmp|svg|pdf|docx?|xlsx?|pptx?|zip|rar|7z|csv|txt|mp4)$/i.test(path)) found.add(path);
    };
    let match;
    const wikiRe = /!?\[\[([^\[\]|#]+?)(?:\|[^\[\]]*)?\]\]/g;
    while ((match = wikiRe.exec(content))) add(match[1]);
    const markdownRe = /!?\[[^\]]*\]\(\s*(?:<([^>]+)>|([^\s)]+))(?:\s+[^)]*)?\)/g;
    while ((match = markdownRe.exec(content))) add(match[1] || match[2]);
    return [...found];
  }
  collectTaskEvidence(content, taskText, blockId = null) {
    const { lines, map } = this.splitDailySections(content);
    const proc = map.process;
    if (!proc) return [];
    const blk = this.resolveProcessBlock(lines, proc, { id: blockId, taskText });
    if (!blk) return [];
    return this.dailyEvidenceCandidates(lines.slice(blk.headerLineIdx + 1, blk.contentEnd).join("\n"));
  }
  formatEvidenceLink(path) {
    return /\.(?:png|jpe?g|gif|webp|bmp|svg)$/i.test(path) ? `![[${path}]]` : `[[${path}]]`;
  }
  async appendCompletionResult(dailyFile, taskText, result, evidence = [], blockId = null) {
    const text = String(result || "").trim();
    const resultLines = text ? text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean) : [];
    const links = [...new Set(evidence)].map((item) => this.formatEvidenceLink(item));
    if (!resultLines.length && !links.length) return false;
    const content = await this.app.vault.read(dailyFile);
    // 锚点优先定位（弹窗打开期间用户改任务名/同名任务均不错位）；无锚点旧块保存时惰性补锚点
    const outcome = this.updateProcessBlock(content, { id: blockId, taskText }, (inner) => {
      let h = inner.findIndex((l) => /^(?:[-*]|\d+\.)\s+\[[ xX]\]/.test(l));
      if (h < 0) h = 0;
      const blockLines = inner.slice(h + 1);
      const existingResults = [];
      for (let i = 0; i < blockLines.length; i++) {
        const match = blockLines[i].match(/^> \[[^\]]+\] 结果：(.*)$/);
        if (!match) continue;
        const parts = [match[1]];
        for (let j = i + 1; j < blockLines.length && /^> /.test(blockLines[j]) && !/^> (?:\[[^\]]+\]|证据：)/.test(blockLines[j]); j++) {
          parts.push(blockLines[j].replace(/^> /, ""));
        }
        existingResults.push(parts.join("\n"));
      }
      const resultExists = resultLines.length > 0 && existingResults.includes(resultLines.join("\n"));
      const evidenceLines = blockLines.filter((line) => line.startsWith("> 证据："));
      const missingLinks = links.filter((link) => !evidenceLines.some((line) => line.includes(link)));
      const additions = [];
      if (resultLines.length && !resultExists) {
        additions.push(`> [${formatTime(/* @__PURE__ */ new Date())}] 结果：${resultLines[0]}`);
        additions.push(...resultLines.slice(1).map((line) => `> ${line}`));
      }
      if (missingLinks.length) additions.push(`> 证据：${missingLinks.join("、")}`);
      if (!additions.length) return null;
      return [...inner.slice(0, h + 1), ...additions, ...blockLines];
    });
    if (!outcome || !outcome.changed) return false;
    await this.app.vault.modify(dailyFile, outcome.content);
    return true;
  }
  async insertCommonTaskTemplate(templateId, date = /* @__PURE__ */ new Date()) {
    const tpl = COMMON_TASK_TEMPLATES.find((item) => item.id === templateId);
    if (!tpl) return 0;
    const dateStr = formatDateOnly(date);
    const file = this.findDailyFileByDate(dateStr);
    if (!file) {
      new import_obsidian.Notice("[ACT] 今日日报不存在，请先初始化今日日报");
      return 0;
    }
    const content = await this.app.vault.read(file);
    const steps = tpl.steps.filter((step) => !content.includes(step));
    if (!steps.length) {
      new import_obsidian.Notice(`[ACT]「${tpl.name}」的步骤均已在日报中，无需重复插入`);
      return 0;
    }
    const { lines, map } = this.splitDailySections(content);
    const plan = map.plan;
    if (!plan) return 0;
    let planEnd = plan.end;
    for (let i = planEnd - 1; i > plan.start; i--) {
      if (lines[i].trim() === "-") {
        lines.splice(i, 1);
        planEnd--;
      }
    }
    let insertAt = planEnd;
    for (let i = planEnd - 1; i > plan.start; i--) {
      const text = lines[i].trim();
      if (text === "" || /^-{3,}$/.test(text)) continue;
      insertAt = i + 1;
      break;
    }
    const rows = steps.map((step) => `- ${step}`);
    const needGap = insertAt > 0 && lines[insertAt - 1].trim() !== "";
    lines.splice(insertAt, 0, ...(needGap ? [""] : []), ...rows);
    await this.app.vault.modify(file, lines.join("\n"));
    await this.appendNewPlanBlocks(file);
    new import_obsidian.Notice(`[ACT] 已插入「${tpl.name}」${steps.length} 步到今日计划`);
    return steps.length;
  }
  collectDailyFiles() {
    const folder = this.app.vault.getAbstractFileByPath(this.F.daily);
    const files = [];
    if (!(folder instanceof import_obsidian.TFolder)) return files;
    const walk = (f) => {
      for (const child of f.children) {
        if (child instanceof import_obsidian.TFolder) walk(child);
        else if (child instanceof import_obsidian.TFile && child.extension === "md" && /^\d{4}-\d{2}-\d{2}$/.test(child.basename)) files.push(child);
      }
    };
    walk(folder);
    return files;
  }
  findDailyFileByDate(dateKey) {
    const direct = this.app.vault.getAbstractFileByPath(`${this.F.daily}/${dateKey.slice(0, 4)}/${dateKey.slice(5, 7)}/${dateKey}.md`);
    if (direct instanceof import_obsidian.TFile) return direct;
    return this.collectDailyFiles().find((f) => f.basename === dateKey) || null;
  }
  async findPreviousDailyFile(todayStr) {
    let best = null;
    for (const f of this.collectDailyFiles()) {
      if (f.basename < todayStr && (!best || f.basename > best.basename)) best = f;
    }
    return best;
  }
  // v3.1 首次出现日期：该任务文本在历史日报中最早出现的日期（< beforeDateKey）
  async findFirstSeenDate(text, beforeDateKey) {
    const target = this.stripWaitSuffix(text);
    if (!target) return null;
    const files = this.collectDailyFiles().filter((f) => f.basename < beforeDateKey).sort((a, b) => a.basename.localeCompare(b.basename));
    for (const f of files) {
      let c;
      try {
        c = await this.app.vault.read(f);
      } catch (error) {
        continue;
      }
      const hit = this.parseDailyTaskLines(c).some((t) => t.text && this.stripWaitSuffix(t.text) === target);
      if (hit) return f.basename;
    }
    return null;
  }
  // 新日报初始化：明日计划快照 + 未完成计划 ⏭ 滚动 + 未解决问题跨天延续
  async initDailyFromPrevious(dailyFile) {
    const dateKey = (dailyFile.basename.match(/^(\d{4}-\d{2}-\d{2})/) || [])[1];
    if (!dateKey) return false;
    let content;
    try {
      content = await this.app.vault.read(dailyFile);
    } catch (error) {
      return false;
    }
    if (!/^##\s+(?:当日|今日)计划/m.test(content)) return false;
    if (/^carry-in:\s*true/m.test(content)) return false;
    if (this.isFrozenDate(dateKey)) return false;
    const carry = { "工作": [], "学习": [], "其它": [] };
    const carryRows = [];
    const openItems = [];
    const prev = await this.findPreviousDailyFile(dailyFile.basename);
    if (prev) {
      const prevContent = await this.app.vault.read(prev);
      const tasks = this.parseDailyTaskLines(prevContent);
      for (const t of tasks) {
        if (t.section === "tomorrow" && t.indent === 0 && t.text) {
          const bucket = t.bucket || "工作";
          const row = this.stripCarryMarks(t.rawText || t.text);
          // v3.2：紧贴任务的附件行随任务一起带入
          const full = t.embeds && t.embeds.length ? `${row}\n${t.embeds.join("\n")}` : row;
          carry[bucket].push(full);
          carryRows.push(full);
        }
      }
      const carriedTexts = /* @__PURE__ */ new Set();
      for (const t of tasks) if (t.section === "tomorrow" && t.indent === 0 && t.text) carriedTexts.add(t.text);
      // v2.0：滚动真源 = 昨日过程区未完块（含用户在过程区新增的任务）；计划区行不再滚动
      const seen = /* @__PURE__ */ new Set();
      for (const blk of this.collectOpenProcessBlocks(prevContent)) {
        if (seen.has(blk.text) || carriedTexts.has(blk.text)) continue;
        seen.add(blk.text);
        const src = tasks.find((t) => t.indent === 0 && ["plan", "temp", "open"].indexOf(t.section) >= 0 && t.text === blk.text);
        const bucket = src ? this.resolveTaskBucket(src, tasks) : "其它";
        let row = `⏭ ${blk.raw}`;
        // v3.1 阻塞任务：行尾追加等待天数（自首见日期起算），幂等替换旧后缀
        if (this.isBlocked(blk.raw)) {
          const base = this.stripWaitSuffix(blk.raw);
          const firstSeen = await this.findFirstSeenDate(blk.text, dateKey) || prev.basename;
          const waited = Math.max(0, this.daysBetween(firstSeen, dateKey));
          const suffix = `（自 ${firstSeen.slice(5)}，已等 ${waited} 天）`;
          const dm = base.match(/\s*⏰\s*\d{4}-\d{2}-\d{2}/);
          row = dm ? `⏭ ${base.replace(dm[0], "")}${suffix}${dm[0]}` : `⏭ ${base}${suffix}`;
        }
        // v3.2：过程块自身 + 同文本计划行上的紧贴附件，一并带入（去重）
        const embeds = [...new Set([...(blk.embeds || []), ...((src && src.embeds) || [])])];
        if (embeds.length) row = `${row}\n${embeds.join("\n")}`;
        carry[bucket].push(row);
        carryRows.push(row);
      }
      for (const t of tasks) {
        if (t.section === "open" && t.indent === 0 && !t.checked && t.text) openItems.push(t);
      }
    }
    const hasCarry = carryRows.length > 0;
    if (hasCarry) {
      const { lines, map } = this.splitDailySections(content);
      const plan = map.plan;
      if (plan) {
        const bucketRanges = {};
        let curBucket = null;
        for (let i = plan.start + 1; i < plan.end; i++) {
          const bm = lines[i].match(/^###?\s+(工作|学习|其它)\s*$/);
          if (bm) {
            if (curBucket) bucketRanges[curBucket].end = i;
            curBucket = bm[1];
            bucketRanges[curBucket] = { start: i, end: plan.end };
          }
        }
        if (Object.keys(bucketRanges).length === 0) {
          // v3.0：新模板无分桶小节 → 平铺延续到「当日计划」末尾，保留行内标签
          // v3.1：先清掉模板自带的空占位「- 」，避免延续项与空行混排
          let planEnd = plan.end;
          for (let i = planEnd - 1; i > plan.start; i--) {
            if (lines[i].trim() === "-") {
              lines.splice(i, 1);
              planEnd--;
            }
          }
          let insertAt = planEnd;
          for (let i = planEnd - 1; i > plan.start; i--) {
            const t = lines[i].trim();
            if (t === "" || /^-{3,}$/.test(t)) continue;
            insertAt = i + 1;
            break;
          }
          // v3.2：延续项与上方说明/任务之间留一个空行
          const rows = carryRows.map((t) => `- ${t}`);
          const needGap = insertAt > 0 && lines[insertAt - 1].trim() !== "";
          lines.splice(insertAt, 0, ...(needGap ? [""] : []), ...rows);
          content = lines.join("\n");
        } else {
          const inserts = [];
          for (const b of ["工作", "学习", "其它"]) {
            const range = bucketRanges[b] || bucketRanges["工作"] || { start: plan.start, end: plan.end };
            if (carry[b].length === 0) continue;
            let insertAt = range.end;
            for (let i = range.end - 1; i > range.start; i--) {
              const t = lines[i].trim();
              if (t === "" || /^-{3,}$/.test(t)) continue;
              insertAt = i + 1;
              break;
            }
            inserts.push({ at: insertAt, rows: carry[b].map((t) => `- ${t}`) });
          }
          inserts.sort((a, b2) => b2.at - a.at);
          for (const ins of inserts) lines.splice(ins.at, 0, "", ...ins.rows);
          content = lines.join("\n");
        }
      }
    }
    if (openItems.length) {
      openItems.sort((a, b) => {
        const rank = (t) => t.deadline && t.deadline < dateKey ? 0 : t.deadline ? 1 : 2;
        return rank(a) - rank(b);
      });
      const body = openItems.map((t) => {
        const base = this.stripCarryMarks(t.rawText || t.text);
        return `- ${base}${t.deadline && !base.includes("⏰") ? ` ⏰${t.deadline}` : ""}`;
      });
      content = this.replaceSectionBody(content, "open", body.join("\n"));
    }
    content = content.replace(/^---\r?\n/, `---\ncarry-in: true\n`);
    try {
      await this.app.vault.modify(dailyFile, content);
      await this.insertBlockedReminder(dailyFile);
      new import_obsidian.Notice(`[ACT] 已带入昨日延续：计划 ${carry["工作"].length + carry["学习"].length + carry["其它"].length} 项，未解决 ${openItems.length} 项`);
    } catch (error) {
      return false;
    }
    return true;
  }
  // 外部等待超过 3 天：当日计划顶部只留一条汇总提醒，幂等刷新
  async insertBlockedReminder(dailyFile) {
    const dateKey = (dailyFile.basename.match(/^(\d{4}-\d{2}-\d{2})/) || [])[1];
    if (!dateKey) return;
    let content = await this.app.vault.read(dailyFile);
    const cleaned = content.split("\n").filter((line) => !line.startsWith("> ⏰ 等待提醒：")).join("\n");
    const seen = /* @__PURE__ */ new Set();
    const candidates = [];
    for (const task of this.parseDailyTaskLines(cleaned)) {
      if (task.checked || !task.text || seen.has(task.text)) continue;
      if (!this.isBlocked(task.rawText || task.text)) continue;
      seen.add(task.text);
      const firstSeen = await this.findFirstSeenDate(task.text, dateKey);
      if (!firstSeen) continue;
      const waited = Math.max(0, this.daysBetween(firstSeen, dateKey));
      if (waited >= 3) candidates.push({ task, waited });
    }
    content = cleaned;
    if (candidates.length) {
      candidates.sort((a, b) => b.waited - a.waited);
      const top = candidates[0];
      const display = this.stripStatusMarkers(this.stripWaitSuffix(this.stripCarryMarks(top.task.rawText || top.task.text))).replace(/^⏭\s*/, "").trim();
      const reminder = `> ⏰ 等待提醒：${candidates.length} 项外部等待已超 3 天，最久「${display}」已等 ${top.waited} 天，今天可跟进。`;
      const { lines, map } = this.splitDailySections(content);
      const plan = map.plan;
      if (plan) {
        let at = plan.start + 1;
        for (let i = plan.start + 1; i < plan.end; i++) {
          if (/^\s*-\s/.test(lines[i])) {
            at = i;
            break;
          }
          at = i + 1;
        }
        lines.splice(at, 0, reminder, "");
        content = lines.join("\n");
      }
    }
    if (content !== await this.app.vault.read(dailyFile)) {
      await this.app.vault.modify(dailyFile, content);
    }
  }
  daysBetween(fromStr, toStr) {
    const a = /* @__PURE__ */ new Date(`${fromStr}T12:00:00`);
    const b = /* @__PURE__ */ new Date(`${toStr}T12:00:00`);
    return Math.round((b.getTime() - a.getTime()) / 86400000);
  }
  // 周报「本周悬而未决」聚合：本周仍开放的未解决问题
  async refreshWeeklyOpenIssuesForDate(dateKey) {
    const date = /* @__PURE__ */ new Date(`${dateKey}T12:00:00`);
    const weekId = formatWeekId(date);
    const file = await this.ensureWeeklyFile(weekId);
    const content = await this.app.vault.read(file);
    if (!/^##\s+本周悬而未决/m.test(content)) return;
    const monday = weekIdToDate(weekId);
    const todayStr = formatDateOnly(/* @__PURE__ */ new Date());
    const byText = /* @__PURE__ */ new Map();
    for (let d = 0; d < 7; d++) {
      const day = new Date(monday);
      day.setDate(monday.getDate() + d);
      const dayStr = formatDateOnly(day);
      const df = this.findDailyFileByDate(dayStr);
      if (!df) continue;
      let dc;
      try {
        dc = await this.app.vault.read(df);
      } catch (error) {
        continue;
      }
      const tasks = this.parseDailyTaskLines(dc);
      for (const t of tasks) {
        if (t.section === "open" && t.indent === 0 && !t.checked && t.text) {
          byText.set(t.text, { text: t.text, deadline: t.deadline, from: dayStr });
        }
      }
    }
    const list = [...byText.values()].sort((a, b) => {
      const rank = (x) => x.deadline && x.deadline < todayStr ? 0 : x.deadline ? 1 : 2;
      if (rank(a) !== rank(b)) return rank(a) - rank(b);
      return (a.deadline || "9999-12-31").localeCompare(b.deadline || "9999-12-31");
    });
    const body = list.length ? list.map((it) => {
      const dl = it.deadline ? ` ⏰${it.deadline}` : "";
      const overdue = it.deadline && it.deadline < todayStr ? `（逾期 ${this.daysBetween(it.deadline, todayStr)} 天）` : "";
      return `- [ ] ${it.text}${dl}（来自 [[${it.from}]]）${overdue}`;
    }) : ["（本周无）"];
    const next = this.replaceSectionBody(content, "weeklyOpen", body.join("\n"));
    if (next !== content) await this.app.vault.modify(file, next);
  }
  async initTodayDailyFull() {
    await this.openOrCreateDailyByDate();
    const todayStr = formatDateOnly(/* @__PURE__ */ new Date());
    const file = this.findDailyFileByDate(todayStr);
    if (!file) return;
    await this.initDailyFromPrevious(file);
    await this.injectFocusActionsIntoDaily(file);
    await this.seedProcessArea(file);
  }
  // 月报完成项汇总：v2.0 过程区 ✅ 块 + 旧 daily-done 锚点双源采集
  async collectMonthlyDoneItems(monthKey) {
    const items = [];
    for (const f of this.collectDailyFiles()) {
      if (!f.basename.startsWith(monthKey)) continue;
      let c;
      try {
        c = await this.app.vault.read(f);
      } catch (error) {
        continue;
      }
      const outcomes = this.collectCompletionOutcomes(c);
      for (const d of this.collectDailyDoneV2(c)) {
        items.push({ text: d.text, date: f.basename, bucket: d.bucket, file: f.basename, outcomes: outcomes.get(d.text) || [] });
      }
      const sec = c.match(/^#{1,6}[ \t]+完成项[^\n]*$/m);
      if (!sec) continue;
      const after = c.slice(sec.index);
      const endMatch = after.slice(sec[0].length).match(/^#{1,2}[ \t]+/m);
      const section = endMatch ? after.slice(0, sec[0].length + endMatch.index) : after;
      const re = /^[-*]\s*\[[xX]\]\s*(.+?)\s*✅\s*(\d{4}-\d{2}-\d{2}).*?<!--\s*daily-done:(\d{4}-\d{2}-\d{2}):(工作|学习|其它):/gm;
      let m;
      while ((m = re.exec(section)) !== null) {
        const text = m[1].replace(/<!--[\s\S]*?-->/g, "").trim();
        if (text && !items.some((x) => x.file === f.basename && x.text === text)) {
          items.push({ text, date: m[2], bucket: m[4], file: f.basename });
        }
      }
    }
    items.sort((a, b) => a.date.localeCompare(b.date));
    return items;
  }
  // v3.0：月报素材跟随完成态自动重算（仅当本月文件已存在，避免提前建月报）
  async refreshMonthlySummaryForDate(dateKey) {
    const monthKey = String(dateKey || "").slice(0, 7);
    if (!/^\d{4}-\d{2}$/.test(monthKey)) return 0;
    const [year, month] = monthKey.split("-");
    const path = `${this.F.monthly}/${year}/${month}.md`;
    if (!(this.app.vault.getAbstractFileByPath(path) instanceof import_obsidian.TFile)) return 0;
    return await this.buildMonthlySummarySection(monthKey);
  }
  async buildMonthlySummarySection(monthKey) {
    const items = await this.collectMonthlyDoneItems(monthKey);
    const weeks = [];
    const weekMap = /* @__PURE__ */ new Map();
    for (const it of items) {
      const wk = formatWeekId(/* @__PURE__ */ new Date(`${it.date}T12:00:00`));
      if (!weekMap.has(wk)) {
        weekMap.set(wk, { "工作": [], "学习": [], "其它": [] });
        weeks.push(wk);
      }
      weekMap.get(wk)[it.bucket].push(it);
    }
    const counts = { "工作": 0, "学习": 0, "其它": 0 };
    const bodyLines = [];
    for (const wk of weeks) {
      const group = weekMap.get(wk);
      const weekTotal = group["工作"].length + group["学习"].length + group["其它"].length;
      bodyLines.push(`### ${wk}（${weekTotal} 项）`, "");
      for (const b of ["工作", "学习", "其它"]) {
        if (group[b].length === 0) continue;
        counts[b] += group[b].length;
        bodyLines.push(`**${b}**（${group[b].length}）`, "");
        for (const it of group[b]) {
          bodyLines.push(`- ${it.text}（${it.date.slice(5)}）`);
          for (const outcome of it.outcomes || []) bodyLines.push(`  - ${outcome}`);
        }
        bodyLines.push("");
      }
    }
    bodyLines.push(`**合计 ${items.length} 项：工作 ${counts["工作"]} · 学习 ${counts["学习"]} · 其它 ${counts["其它"]}**`, "", `> 由插件自动聚合，重跑命令可刷新；生成于 ${formatDateOnly(/* @__PURE__ */ new Date())}`);
    const year = monthKey.split("-")[0];
    const month = monthKey.split("-")[1];
    const folderPath = `${this.F.monthly}/${year}`;
    const path = `${folderPath}/${month}.md`;
    let file = this.app.vault.getAbstractFileByPath(path);
    if (!(file instanceof import_obsidian.TFile)) {
      await this.ensureVaultFolder(folderPath);
      const template = await loadTemplateFile(this.app, "month-月度绩效", this.buildMonthlyTemplate(monthKey));
      await this.app.vault.create(path, template);
      file = this.app.vault.getAbstractFileByPath(path);
    }
    if (!(file instanceof import_obsidian.TFile)) throw new Error(`月报文件不可用：${path}`);
    let content = await this.app.vault.read(file);
    if (!/^##\s+本月完成项汇总/m.test(content)) {
      content = `${content.replace(/\s+$/, "")}

---

## 本月完成项汇总（自动）
`;
    }
    const next = this.replaceSectionBody(content, "monthlySummary", bodyLines.join("\n"));
    if (next !== content) await this.app.vault.modify(file, next);
    return items.length;
  }
  promptText(title, defaultValue) {
    return new Promise((resolve) => {
      const modal = new import_obsidian.Modal(this.app);
      modal.titleEl.setText(title);
      const input = modal.contentEl.createEl("input", { type: "text", value: defaultValue || "" });
      input.style.width = "100%";
      input.style.padding = "8px";
      input.style.marginTop = "12px";
      const btn = modal.contentEl.createEl("button", { text: "生成" });
      btn.style.margin = "12px 6px 0 0";
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        resolve(input.value.trim());
      };
      btn.addEventListener("click", () => {
        done();
        modal.close();
      });
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          done();
          modal.close();
        }
      });
      modal.onClose = () => done();
      modal.open();
      setTimeout(() => input.focus(), 50);
    });
  }
  async buildMonthlySummaryInteractive() {
    const now = /* @__PURE__ */ new Date();
    const def = `${now.getFullYear()}-${pad(now.getMonth() + 1)}`;
    const input = await this.promptText("生成月报完成项汇总（月份，格式 YYYY-MM）", def);
    if (!/^\d{4}-\d{2}$/.test(input)) {
      new import_obsidian.Notice("[ACT] 未输入有效月份，已取消");
      return;
    }
    try {
      const count = await this.buildMonthlySummarySection(input);
      new import_obsidian.Notice(`[ACT] 已生成 ${input} 完成项汇总（${count} 项），写入月报`);
      const year = input.split("-")[0];
      await this.openPathInSide(`${this.F.monthly}/${year}/${input.split("-")[1]}.md`);
    } catch (error) {
      new import_obsidian.Notice(`[ACT] 月报汇总生成失败：${error.message}`);
    }
  }
  // ==================== 旧版迁移（幂等，可重跑） ====================
  async lookupDailyBucket(dateKey, anchorText) {
    const df = this.findDailyFileByDate(dateKey);
    if (!df) return null;
    let c;
    try {
      c = await this.app.vault.read(df);
    } catch (error) {
      return null;
    }
    const re = new RegExp(`daily-done:${dateKey}:(工作|学习|其它):${escapeRegExp(anchorText)}`);
    const m = c.match(re);
    return m ? m[1] : null;
  }
  async convertLegacyWeekly(weeklyFile) {
    let content;
    try {
      content = await this.app.vault.read(weeklyFile);
    } catch (error) {
      return null;
    }
    let changed = false;
    const lines = content.split("\n");
    for (let i = 0; i < lines.length; i++) {
      if (/^###\s*\{\{dateHeading\}\}/.test(lines[i])) {
        let end = i + 1;
        while (end < lines.length && !/^#{1,3}\s+/.test(lines[end])) end++;
        lines.splice(i, end - i);
        changed = true;
        i--;
        continue;
      }
    }
    for (let i = 0; i < lines.length; i++) {
      const pm = lines[i].match(/^- 日志：(.*)$/);
      if (!pm) continue;
      const am = lines[i].match(/<!--\s*action:(\d{4}-\d{2}-\d{2})::([^>]*?)\s*-->/);
      if (!am) continue;
      const bucket = await this.lookupDailyBucket(am[1], am[2]) || "工作";
      lines[i] = lines[i].replace(/^- 日志：/, `- ${bucket}：`);
      changed = true;
    }
    let next = lines.join("\n");
    if (!/^##\s+本周细节/m.test(next)) {
      next = next.replace(/^(##\s+本周悬而未决|##\s+本周总结)/m, `## 本周细节\n\n（过程笔记、完成结果与证据按天聚合，保留原任务名和日报追溯线索）\n\n（本周无）\n\n---\n\n$1`);
      changed = true;
    }
    if (!/^##\s+本周悬而未决/m.test(next)) {
      const before = next;
      next = next.replace(/^(##\s+本周总结)/m, `## 本周悬而未决\n\n（自动聚合：本周仍开放的未解决问题，含截止日期与逾期天数；解决后自动移除）\n\n（本周无）\n\n---\n\n$1`);
      if (next === before) {
        next = `${next.replace(/\s+$/, "")}\n\n---\n\n## 本周悬而未决\n\n（自动聚合：本周仍开放的未解决问题，含截止日期与逾期天数；解决后自动移除）\n\n（本周无）\n`;
      }
      changed = true;
    }
    return changed ? next : null;
  }
  async convertLegacyMonthly(monthFile, monthKey) {
    let content;
    try {
      content = await this.app.vault.read(monthFile);
    } catch (error) {
      return false;
    }
    let next = content.replace(/^###\s+生活\s*$/m, "### 其它");
    if (!/^##\s+本月完成项汇总/m.test(next)) {
      next = `${next.replace(/\s+$/, "")}\n\n---\n\n## 本月完成项汇总（自动）\n`;
    }
    if (next !== content) {
      await this.app.vault.modify(monthFile, next);
    }
    await this.buildMonthlySummarySection(monthKey);
    return true;
  }
  async migrateLegacyReports() {
    // v2.0 冻结护栏：历史批量重写已停用（2026-09-22 曾因此损毁 37 份日报）
    new import_obsidian.Notice("[ACT] v2.0 已冻结 2026-09-23 之前的历史文件，批量迁移命令已停用");
    return { daily: 0, weekly: 0, monthly: 0, skipped: 0, errors: [] };
  }
  async injectFocusActionsIntoToday() {
    const todayStr = formatDateOnly(new Date());
    const folder = this.app.vault.getAbstractFileByPath(this.F.daily);
    if (!(folder instanceof import_obsidian.TFolder)) {
      new import_obsidian.Notice(`[ACT] 未找到日志目录：${this.F.daily}`);
      return;
    }
    let target = null;
    const walk = (f) => {
      for (const child of f.children) {
        if (child instanceof import_obsidian.TFolder) walk(child);
        else if (child instanceof import_obsidian.TFile && child.basename === todayStr) target = child;
      }
    };
    walk(folder);
    if (!target) {
      new import_obsidian.Notice(`[ACT] 未找到今日日报 ${todayStr}，请先创建日报再注入`);
      return;
    }
    const added = await this.injectFocusActionsIntoDaily(target);
    new import_obsidian.Notice(added > 0 ? `[ACT] 已注入 ${added} 条聚焦承诺行动` : "[ACT] 无待注入的聚焦承诺行动");
  }
  async injectFocusActionsIntoDaily(dailyFile) {
    const folder = this.app.vault.getAbstractFileByPath(this.F.focusAction);
    if (!(folder instanceof import_obsidian.TFolder)) return 0;
    if (this.isFrozenDate(this.dailyDateKey(dailyFile))) return 0;
    let content;
    try {
      content = await this.app.vault.read(dailyFile);
    } catch (error) {
      return 0;
    }
    if (!(/^##\s+(?:当日|今日)计划/m.test(content) || /^##\s+今日重点/m.test(content))) return 0;
    const injectedKeys = new Set();
    const injectRe = /<!--\s*act-focus:([^:>]+):([^>]+?)\s*-->/g;
    let im;
    while ((im = injectRe.exec(content)) !== null) injectedKeys.add(`${im[1]}::${im[2]}`);
    const additions = [];
    for (const child of folder.children) {
      if (!(child instanceof import_obsidian.TFile) || child.extension !== "md") continue;
      let fc;
      try {
        fc = await this.app.vault.read(child);
      } catch (error) {
        continue;
      }
      const fmBucket = (fc.match(/^daily-bucket:\s*(工作|学习|其它)\s*$/m) || [])[1] || "学习";
      let inActions = false;
      for (const line of fc.split("\n")) {
        if (/^##\s+下步行动/.test(line)) {
          inActions = true;
          continue;
        }
        if (inActions && /^#{1,2}\s+/.test(line)) break;
        if (!inActions) continue;
        const um = line.match(/^\s*(?:[-*]|\d+\.)\s*\[\s\]\s*(.+)$/);
        if (!um) continue;
        const text = um[1].replace(/^[!！]{1,3}\s*/, "").trim();
        if (!text) continue;
        const key = text.slice(0, 20);
        if (injectedKeys.has(`${child.basename}::${key}`)) continue;
        additions.push({ bucket: fmBucket, text, focus: child.basename, key });
      }
    }
    if (!additions.length) return 0;
    const result = this.injectFocusBlock(content, additions);
    if (result.added > 0) {
      try {
        await this.app.vault.modify(dailyFile, result.content);
      } catch (error) {
        return 0;
      }
    }
    return result.added;
  }
  injectFocusBlock(content, additions) {
    const lines = content.split("\n");
    const meta = {};
    const usePlan = /^##\s+(?:当日|今日)计划/m.test(content);
    let inFocus = false;
    let bucket = null;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (!inFocus) {
        if (usePlan ? /^##\s+(?:当日|今日)计划/.test(line) : /^##\s+今日重点/.test(line)) inFocus = true;
        continue;
      }
      if (/^#{1,2}\s+/.test(line) || /^---\s*$/.test(line)) break;
      const bm = line.match(/^#{1,6}\s+(工作|学习|其它)\s*$/);
      if (bm) {
        bucket = bm[1];
        meta[bucket] = { insertAt: i + 1, nextNum: 0 };
        continue;
      }
      if (!bucket || !meta[bucket]) continue;
      meta[bucket].insertAt = i + 1;
      const num = line.match(/^(\d+)\.\s+/);
      if (num) meta[bucket].nextNum = Math.max(meta[bucket].nextNum, parseInt(num[1], 10));
    }
    const byBucket = { "工作": [], "学习": [], "其它": [] };
    for (const a of additions) byBucket[a.bucket].push(a);
    let added = 0;
    for (const b of ["其它", "学习", "工作"]) {
      const m = meta[b];
      if (!m || byBucket[b].length === 0) continue;
      const block = [];
      for (const item of byBucket[b]) {
        m.nextNum++;
        block.push(usePlan ? `- ${item.text} <!-- act-focus:${item.focus}:${item.key} -->` : `${m.nextNum}. [ ] ${item.text} <!-- act-focus:${item.focus}:${item.key} -->`);
        added++;
      }
      lines.splice(m.insertAt, 0, ...block);
    }
    return { content: lines.join("\n"), added };
  }
  async setOrRemoveDeadlineAtCursor() {
    const editor = this.app.workspace.activeEditor?.editor;
    if (!editor) {
      new import_obsidian.Notice("请先聚焦编辑器");
      return;
    }
    const cursor = editor.getCursor();
    const line = editor.getLine(cursor.line);
    const dlMatch = line.match(/⏰\s*(\d{4}-\d{2}-\d{2})/);
    const today = new Date();
    const defaultDate = dlMatch
      ? dlMatch[1]
      : `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    const promptText = dlMatch
      ? `当前截止: ${dlMatch[1]} — 填新日期 = 替换，留空 = 移除`
      : "留空 = 不插入";
    const modal = new import_obsidian.Modal(this.app);
    modal.titleEl.setText("设置或移除截止日期 ⏰YYYY-MM-DD");
    const { contentEl } = modal;
    contentEl.createEl("p", { text: promptText, cls: "setting-item-description" });
    const input = contentEl.createEl("input", { type: "text", value: defaultDate });
    input.style.width = "100%";
    input.style.marginBottom = "12px";
    input.focus();
    input.select();
    const submit = () => {
      const val = input.value.trim();
      if (!val) {
        if (dlMatch) {
          const newLine = line.replace(/\s*⏰\s*\d{4}-\d{2}-\d{2}/, "");
          editor.setLine(cursor.line, newLine);
        }
        modal.close();
        return;
      }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(val)) {
        new import_obsidian.Notice("格式错误：应为 YYYY-MM-DD，留空则不操作");
        return;
      }
      if (dlMatch) {
        const newLine = line.replace(/⏰\s*\d{4}-\d{2}-\d{2}/, `⏰${val}`);
        editor.setLine(cursor.line, newLine);
      } else {
        const insertPos = { line: cursor.line, ch: line.length };
        editor.replaceRange(` ⏰${val}`, insertPos, insertPos);
      }
      modal.close();
    };
    const btn = contentEl.createEl("button", { text: "确定", cls: "mod-cta" });
    btn.onclick = submit;
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") submit();
      if (e.key === "Escape") modal.close();
    });
    modal.open();
  }
  async backfillHistory() {
    // v2.0 冻结护栏：历史批量回填已停用；当周数据用「刷新本周周报」命令对账
    new import_obsidian.Notice("[ACT] v2.0 已冻结 2026-09-23 之前的历史文件，全量回填命令已停用");
    return { daily: 0, dailyErrors: 0, weeks: 0, months: 0, errors: [] };
  }
  async backfillHistoryDisabled() {
    const stats = { daily: 0, dailyErrors: 0, weeks: 0, months: 0, errors: [] };
    const notice = new import_obsidian.Notice("[ACT] 全量回填进行中…", 0);
    try {
      const dailies = this.collectDailyFiles();
      const dateKeys = new Set();
      for (const f of dailies) {
        dateKeys.add(f.basename);
        try {
          await this.applyCompletionState(f);
          await this.syncFocusCheckins(f);
          stats.daily++;
        } catch (e) {
          stats.dailyErrors++;
          stats.errors.push(`日报 ${f.path}: ${e.message}`);
        }
      }
      await this.syncActionCompletedToWeekly();
      for (const f of dailies) {
        try {
          let c = await this.app.vault.read(f);
          if (/^##\s+完成项/m.test(c) && !/<!--\s*migrate-daily-v2\.3\s*-->/.test(c)) {
            c = this.migrateDailyCompletedSection(c);
            c = `${c.replace(/\s+$/, "")}\n\n<!-- migrate-daily-v2.3 -->\n`;
            await this.app.vault.modify(f, c);
            stats.migrated++;
          }
        } catch (e) {
          stats.errors.push(`迁移 ${f.path}: ${e.message}`);
        }
      }
      for (const dk of dateKeys) {
        try {
          await this.refreshWeeklyOpenIssuesForDate(dk);
          stats.weeks++;
        } catch (e) {
          stats.errors.push(`周报 ${dk}: ${e.message}`);
        }
      }
      const monthKeySet = new Set();
      for (const dk of dateKeys) monthKeySet.add(dk.slice(0, 7));
      for (const mk of monthKeySet) {
        try {
          await this.buildMonthlySummarySection(mk);
          stats.months++;
        } catch (e) {
          stats.errors.push(`月报 ${mk}: ${e.message}`);
        }
      }
      new import_obsidian.Notice(`[ACT] 回填完成：日报 ${stats.daily}（失败 ${stats.dailyErrors}），周报 ${stats.weeks}，月报 ${stats.months}${stats.errors.length ? `，失败 ${stats.errors.length}（见控制台）` : ""}`);
      if (stats.errors.length) console.error("[ACT] 回填失败明细", stats.errors);
    } finally {
      notice.hide();
    }
  }
  replaceSummaryDoneSubSection(content, newBody) {
    const lines = content.split("\n");
    let inSummary = false;
    let doneStart = -1;
    let doneEnd = -1;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (/^##\s+今日总结/.test(line)) {
        inSummary = true;
        continue;
      }
      if (inSummary && /^##\s+/.test(line) && doneStart !== -1) {
        doneEnd = i;
        break;
      }
      if (!inSummary) continue;
      if (doneStart === -1 && /^###\s+今日完成项（自动）/.test(line)) {
        doneStart = i + 1;
      }
    }
    if (doneStart === -1) return content;
    if (doneEnd === -1) doneEnd = lines.length;
    return [...lines.slice(0, doneStart), ...newBody.split("\n"), ...lines.slice(doneEnd)].join("\n");
  }
  migrateDailyCompletedSection(content) {
    const lines = content.split("\n");
    let completedStart = -1;
    let completedEnd = -1;
    for (let i = 0; i < lines.length; i++) {
      if (/^##\s+完成项/.test(lines[i])) {
        completedStart = i;
        continue;
      }
      if (completedStart !== -1 && i > completedStart && /^#{1,2}\s+/.test(lines[i])) {
        completedEnd = i;
        break;
      }
    }
    if (completedStart === -1) return content;
    if (completedEnd === -1) completedEnd = lines.length;
    const completedBody = lines.slice(completedStart + 1, completedEnd).join("\n").replace(/^\s+|\s+$/g, "");
    let summaryStart = -1;
    for (let i = 0; i < lines.length; i++) {
      if (/^##\s+今日总结/.test(lines[i])) {
        summaryStart = i;
        break;
      }
    }
    if (summaryStart === -1) return content;
    let hasSummaryDone = false;
    for (let i = summaryStart + 1; i < lines.length; i++) {
      if (/^##\s+/.test(lines[i])) break;
      if (/^###\s+今日完成项（自动）/.test(lines[i])) {
        hasSummaryDone = true;
        break;
      }
    }
    let updated;
    if (!hasSummaryDone) {
      lines.splice(summaryStart + 1, 0, "", "### 今日完成项（自动）", "", completedBody);
      updated = lines.join("\n");
    } else {
      updated = lines.join("\n");
    }
    return updated.replace(/^##\s+完成项[\s\S]*?(?=\n##\s|\n---)/m, "").replace(/^\n{3,}/gm, "\n\n");
  }
  // v2.0.5 ⭐ 打字触发：计划区行尾 ⭐ ↔ 今日重点指针行
  // 仅成员同步（有⭐无指针→加；无⭐有指针→删；手写指针无计划对应→保留），零完成态联动
  async syncStarPointers(dailyFile) {
    const dateKey = this.dailyDateKey(dailyFile);
    if (!dateKey || this.isFrozenDate(dateKey)) return 0;
    let content;
    try {
      content = await this.app.vault.read(dailyFile);
    } catch (error) {
      return 0;
    }
    const { lines, map } = this.splitDailySections(content);
    const plan = map.plan;
    const focus = map.focus;
    if (!plan || !focus) return 0;
    const taskInfo = (lineText) => {
      const m = lineText.match(/^\s*(?:[-*])\s+(.+)$/);
      if (!m) return null;
      const info = this.cleanTaskText(m[1]);
      return info.text ? info : null;
    };
    const planTexts = /* @__PURE__ */ new Map();
    const stars = /* @__PURE__ */ new Set();
    for (let i = plan.start + 1; i < plan.end; i++) {
      const info = taskInfo(lines[i]);
      if (!info) continue;
      planTexts.set(info.text, info.star);
      if (info.star) stars.add(info.text);
    }
    const pointerRows = [];
    for (let i = focus.start + 1; i < focus.end; i++) {
      const info = taskInfo(lines[i]);
      if (info) pointerRows.push({ lineIdx: i, text: info.text });
    }
    const pointerTexts = new Set(pointerRows.map((p) => p.text));
    const toAdd = [...stars].filter((s) => !pointerTexts.has(s));
    const toRemove = pointerRows.filter((p) => planTexts.has(p.text) && !planTexts.get(p.text));
    if (toAdd.length === 0 && toRemove.length === 0) return 0;
    const removalIdx = new Set(toRemove.map((r) => r.lineIdx));
    const kept = [];
    for (let i = 0; i < lines.length; i++) if (!removalIdx.has(i)) kept.push(lines[i]);
    // 删除指针行后行号会变：重新定位插入点（说明行/占位行之后，下一个区标题之前）
    const focusStart = kept.indexOf(lines[focus.start]);
    let insertAt = focusStart + 1;
    for (let i = focusStart + 1; i < kept.length; i++) {
      if (/^#{1,2}\s+/.test(kept[i])) break;
      if (/^\s*(?:[-*])\s+/.test(kept[i])) insertAt = i + 1;
    }
    kept.splice(insertAt, 0, ...toAdd.map((s) => `- ${s}`));
    const next = kept.join("\n");
    if (next === content) return 0;
    this.dailyCheckSyncing = true;
    try {
      await this.app.vault.modify(dailyFile, next);
    } finally {
      this.dailyCheckSyncing = false;
    }
    return toAdd.length + toRemove.length;
  }
  async syncFocusCheckins(dailyFile) {
    const dateKey = (dailyFile.basename.match(/^(\d{4}-\d{2}-\d{2})/) || [])[1];
    if (!dateKey) return;
    let content;
    try {
      content = await this.app.vault.read(dailyFile);
    } catch (error) {
      return;
    }
    const checkinRe = /^[ \t]*(?:[-*]|\d+\.)\s*\[[xX]\]\s*(.+?)\s*<!--\s*act-focus:([^:>]+):([^>]+?)\s*-->[ \t]*$/gm;
    const checkins = [];
    let cm;
    while ((cm = checkinRe.exec(content)) !== null) checkins.push(cm);
    if (!checkins.length) return;
    const byFocus = new Map();
    for (const c of checkins) {
      if (!byFocus.has(c[2])) byFocus.set(c[2], []);
      byFocus.get(c[2]).push(c[1].replace(/^[!！]{1,3}\s*/, "").replace(/~~/g, "").trim());
    }
    for (const [focusName, texts] of byFocus) {
      const file = this.app.vault.getAbstractFileByPath(`${this.F.focusAction}/${focusName}.md`);
      if (!(file instanceof import_obsidian.TFile)) continue;
      let fc;
      try {
        fc = await this.app.vault.read(file);
      } catch (error) {
        continue;
      }
      let fcChanged = false;
      for (const text of texts) {
        const key = text.slice(0, 20);
        const lines = fc.split("\n");
        let inActions = false;
        let matchedLine = -1;
        for (let i = 0; i < lines.length; i++) {
          if (/^##\s+下步行动/.test(lines[i])) {
            inActions = true;
            continue;
          }
          if (inActions && /^#{1,2}\s+/.test(lines[i])) break;
          if (!inActions) continue;
          const um = lines[i].match(/^[ \t]*(?:[-*]|\d+\.)\s*\[\s\]\s*(.+)$/);
          if (um && um[1].replace(/^[!！]{1,3}\s*/, "").trim().slice(0, 20) === key) {
            matchedLine = i;
            break;
          }
        }
        if (matchedLine < 0) continue;
        lines[matchedLine] = lines[matchedLine].replace(/\[\s\]/, "[x]");
        fc = this.appendFocusProgress(lines.join("\n"), dateKey, text);
        fcChanged = true;
      }
      if (fcChanged) {
        try {
          await this.app.vault.modify(file, fc);
        } catch (error) {
        }
      }
    }
  }
  appendFocusProgress(content, dateKey, text) {
    const heading = `### ${dateKey}`;
    const entry = `- 完成于日报 [[${dateKey}]]：${text}`;
    if (content.includes(entry)) return content;
    const lines = content.split("\n");
    let sectionIdx = -1;
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].trim() === heading) {
        sectionIdx = i;
        break;
      }
    }
    if (sectionIdx >= 0) {
      let end = sectionIdx + 1;
      while (end < lines.length && !/^#{1,3}\s+/.test(lines[end])) end++;
      lines.splice(end, 0, entry);
      return lines.join("\n");
    }
    let prIdx = -1;
    for (let i = 0; i < lines.length; i++) {
      if (/^##\s+进展记录/.test(lines[i])) {
        prIdx = i;
        break;
      }
    }
    if (prIdx >= 0) {
      let end = prIdx + 1;
      while (end < lines.length && !/^#{1,2}\s+/.test(lines[end])) end++;
      lines.splice(end, 0, heading, "", entry, "");
    } else {
      lines.push("", "## 进展记录", "", heading, "", entry, "");
    }
    return lines.join("\n");
  }
  resolveDidaCompletedLogPath(date) {
    const template = this.getCompletedLogPathTemplate();
    const rendered = renderDidaLogTemplate(
      template.replace(/\{weeklyFolder\}/g, this.F.weekly).replace(/\{dailyFolder\}/g, this.F.daily),
      date
    ).replace(/^\/+/, "");
    return rendered.endsWith(".md") ? rendered : `${rendered}.md`;
  }
  getCompletedLogPathTemplate() {
    if (this.settings.dida.completedLogTarget === "daily") return "{dailyFolder}/{dailyDate}.md";
    if (this.settings.dida.completedLogTarget === "custom") {
      return this.settings.dida.completedLogPathTemplate?.trim() || DEFAULT_DIDA.completedLogPathTemplate;
    }
    return "{weeklyFolder}/{weekId}.md";
  }
  describeCompletedLogTarget() {
    if (this.settings.dida.completedLogTarget === "daily") return "\u6BCF\u65E5\u65E5\u5FD7\uFF08\u6309\u5B8C\u6210\u65E5\u671F\u5199\u5165\u5BF9\u5E94\u65E5\u5FD7\uFF09";
    if (this.settings.dida.completedLogTarget === "custom") return `\u81EA\u5B9A\u4E49\u7B14\u8BB0\uFF08${this.settings.dida.completedLogPathTemplate || DEFAULT_DIDA.completedLogPathTemplate}\uFF09`;
    return "\u6BCF\u5468\u5468\u8BB0\uFF08\u6309\u5B8C\u6210\u65E5\u671F\u5199\u5165\u5BF9\u5E94\u5468\u8BB0\uFF09";
  }
  async ensureDidaCompletedLogFile(path, weekId) {
    const existing = this.app.vault.getAbstractFileByPath(path);
    if (existing instanceof import_obsidian.TFile) return existing;
    const defaultWeeklyPath = `${this.F.weekly}/${weekId}.md`;
    if (path === defaultWeeklyPath) return await this.ensureWeeklyFile(weekId);
    const parentPath = path.split("/").slice(0, -1).join("/");
    if (parentPath) await this.ensureVaultFolder(parentPath);
    await this.app.vault.create(path, "");
    const created = this.app.vault.getAbstractFileByPath(path);
    if (created instanceof import_obsidian.TFile) return created;
    throw new Error(`Failed to create Dida completed log: ${path}`);
  }
  async ensureVaultFolder(path) {
    const parts = path.split("/").filter(Boolean);
    let current = "";
    for (const part of parts) {
      current = current ? `${current}/${part}` : part;
      const existing = this.app.vault.getAbstractFileByPath(current);
      if (existing instanceof import_obsidian.TFolder) continue;
      if (existing) throw new Error(`Cannot create folder because a file exists at: ${current}`);
      await this.app.vault.createFolder(current);
    }
  }
  async createMarkdownNote(folderPath, baseName, content) {
    await this.ensureVaultFolder(folderPath);
    let candidate = `${folderPath}/${safeFileName(baseName)}.md`;
    let index = 2;
    while (this.app.vault.getAbstractFileByPath(candidate)) {
      candidate = `${folderPath}/${safeFileName(baseName)}-${index}.md`;
      index += 1;
    }
    await this.app.vault.create(candidate, content.replace(/\s*$/, "\n"));
    const created = this.app.vault.getAbstractFileByPath(candidate);
    if (created instanceof import_obsidian.TFile) return created;
    throw new Error(`Failed to create note: ${candidate}`);
  }
  buildWeeklyTemplate(weekId) {
    const date = weekIdToDate(weekId);
    const { monday, sunday } = getWeekBounds(date);
    const range = `${monday.getMonth() + 1}\u6708${monday.getDate()}\u65E5 \u2014 ${sunday.getMonth() + 1}\u6708${sunday.getDate()}\u65E5`;
    const ci = getCycleInfo(monday, this.settings.cycleMode);
    const cycleId = `${weekId.split("-")[0]}-${ci.cycle}`;
    const weekOfCycle = ci.weekOfCycle;
    return [
      `# ${weekId}\uFF08${range}\uFF09`,
      ``,
      `\u5173\u8054\u5468\u671F\uFF1A[[${cycleId}]]`,
      ``,
      `## \u672C\u5468\u8BA1\u5212`,
      ``,
      `> ${cycleId.split("-")[1]} \u7B2C${weekOfCycle}\u5468`,
      ``,
      `\uFF08\u884C\u5185\u6807\u7B7E\u540C\u65E5\u62A5\uFF1A#work / #work/\u9879\u76EE / #learn / #life\uFF09`,
      ``,
      `- [ ] `,
      ``,
      `---`,
      ``,
      `## \u672C\u5468\u7B56\u7565\u6267\u884C`,
      ``,
      `\uFF08\u63D2\u4EF6\u7528\u672C\u8282\u5224\u65AD\u300C\u5468\u8BA1\u5212\u300D\u662F\u5426\u542F\u52A8\uFF09`,
      ``,
      `---`,
      ``,
      `## \u672C\u5468\u8981\u4E8B`,
      ``,
      ``,
      ``,
      `---`,
      ``,
      `## \u6BCF\u65E5\u8BB0\u5F55`,
      ``,
      `\uFF08\u5B8C\u6210\u9879\u81EA\u52A8\u6309\u5929\u3001\u6309\u5DE5\u4F5C/\u5B66\u4E60/\u5176\u5B83\u540C\u6B65\u5230\u8FD9\u91CC\uFF09`,
      ``,
      ``,
      ``,
      `---`,
      ``,
      `## \u672C\u5468\u7EC6\u8282`,
      ``,
      `\uFF08\u8FC7\u7A0B\u7B14\u8BB0\u6309\u5929\u805A\u5408\uFF0C\u7B14\u8BB0\u5E26\u539F\u4EFB\u52A1\u540D\uFF1B\u89E3\u51B3\u5373\u8DDF\u968F\u4EFB\u52A1\u5757\u6D88\u5931\uFF09`,
      ``,
      `\uFF08\u672C\u5468\u65E0\uFF09`,
      ``,
      `---`,
      ``,
      `## \u672C\u5468\u5EF6\u671F`,
      ``,
      `\uFF08\u524D\u4E00\u65E5\u672A\u5B8C\u6210\u81EA\u52A8\u5EF6\u7EED\u7684\u4EFB\u52A1\uFF0C\u6309\u5929\u805A\u5408\uFF09`,
      ``,
      `\uFF08\u672C\u5468\u65E0\uFF09`,
      ``,
      `---`,
      ``,
      `## \u672C\u5468\u963B\u585E`,
      ``,
      `\uFF08\u5E26 //\u7B49\u5BA2\u6237 //\u7B49\u5BA1\u6279 //\u7B49\u6570\u636E //\u7B49\u540C\u4E8B \u7684\u4EFB\u52A1\uFF0C\u6309\u7B49\u5F85\u5BF9\u8C61\u5206\u7EC4\uFF0C\u9644\u7B49\u5F85\u5929\u6570\uFF1B\u6211\u65B9\u5DF2\u5B8C\u6210\uFF0C\u7B49\u5F85\u5916\u90E8\uFF09`,
      ``,
      `\uFF08\u672C\u5468\u65E0\uFF09`,
      ``,
      `---`,
      ``,
      `## \u672C\u5468\u60AC\u800C\u672A\u51B3`,
      ``,
      `\uFF08\u81EA\u52A8\u805A\u5408\uFF1A\u672C\u5468\u4ECD\u5F00\u653E\u7684\u672A\u89E3\u51B3\u95EE\u9898\uFF0C\u542B\u622A\u6B62\u65E5\u671F\u4E0E\u903E\u671F\u5929\u6570\uFF09`,
      ``,
      `\uFF08\u672C\u5468\u65E0\uFF09`,
      ``,
      `---`,
      ``,
      `## \u672C\u5468\u603B\u7ED3`,
      ``,
      `\u6267\u884C\u5206\uFF1A\u5F85\u5468\u672B\u586B\u5199`,
      ``,
      `---`,
      ``,
      `## \u672C\u5468\u5206\u6790`,
      ``,
      `\uFF08\u7531 AI \u649B\u5199\uFF0C\u63D2\u4EF6\u5237\u65B0\u4E0D\u8986\u76D6\uFF1A\u53EA\u53D6 #work \u4E8B\u9879\uFF0C\u540C\u4E00\u4E8B\u9879\u591A\u5929\u8FDB\u5C55\u5408\u5E76\u6210\u300C\u672C\u5468\u63A8\u8FDB / \u5B8C\u6210\u7ED3\u679C / \u9057\u7559\u95EE\u9898\u300D\u4E09\u6BB5\uFF09`,
      ``
    ].join("\n");
  }
  async getWeeklyTemplate(weekId) {
    const date = weekIdToDate(weekId);
    const { monday, sunday } = getWeekBounds(date);
    const range = `${monday.getMonth() + 1}\u6708${monday.getDate()}\u65E5 \u2014 ${sunday.getMonth() + 1}\u6708${sunday.getDate()}\u65E5`;
    const ci = getCycleInfo(monday, this.settings.cycleMode);
    const cycleId = `${weekId.split("-")[0]}-${ci.cycle}`;
    const yearCycle = ci.cycle;
    const weekOfCycle = ci.weekOfCycle;
    const template = await loadTemplateFile(this.app, "time-\u5468\u8BB0", this.buildWeeklyTemplate(weekId));
    return renderTemplate(template, { weekId, range, cycleId, yearCycle, weekOfCycle });
  }
  async ensureWeeklyFile(weekId) {
    const path = `${this.F.weekly}/${weekId}.md`;
    const existing = this.app.vault.getAbstractFileByPath(path);
    if (existing instanceof import_obsidian.TFile) return existing;
    await this.app.vault.create(path, await this.getWeeklyTemplate(weekId));
    const created = this.app.vault.getAbstractFileByPath(path);
    if (created instanceof import_obsidian.TFile) return created;
    throw new Error(`Failed to create weekly note: ${path}`);
  }
  async ensureCycleFile(cycleId) {
    const path = `${this.F.cycle}/${cycleId}.md`;
    const existing = this.app.vault.getAbstractFileByPath(path);
    if (existing instanceof import_obsidian.TFile) return existing;
    const yearCycle = cycleId.split("-")[1] || "Y1";
    const fallback = [
      `# ${cycleId}`,
      ``,
      `### G1 - 目标标题`,
      ``,
      `这个周期要拿到的结果：`,
      ``,
      `相关任务：`,
      `- [[YYMMDD-任务名]]`,
      ``,
      `### G2 - 目标标题`,
      ``,
      `这个周期要拿到的结果：`,
      ``,
      `相关任务：`,
      `- [[YYMMDD-任务名]]`,
      ``,
      `## 周期总结`,
      ``,
      `>`,
      ``
    ].join("\n");
    const template = await loadTemplateFile(this.app, "time-十二周", fallback);
    const content = renderTemplate(template, { cycleId, yearCycle });
    await this.app.vault.create(path, content);
    const created = this.app.vault.getAbstractFileByPath(path);
    if (created instanceof import_obsidian.TFile) {
      await this.openPathInSide(path);
      return created;
    }
    throw new Error(`Failed to create cycle note: ${path}`);
  }
  async appendProgressToTask(path, text) {
    const file = this.app.vault.getAbstractFileByPath(path);
    if (!(file instanceof import_obsidian.TFile)) {
      new import_obsidian.Notice("\u672A\u627E\u5230\u4EFB\u52A1\u7B14\u8BB0");
      return;
    }
    await this.app.vault.process(file, (content) => appendProgressEntry(content, text, this.settings.progressLog));
    new import_obsidian.Notice("\u5DF2\u4FDD\u5B58\u5230\u8FDB\u5C55\u8BB0\u5F55");
  }
  async completeTaskActionItem(path, lineIndex) {
    const file = this.app.vault.getAbstractFileByPath(path);
    if (!(file instanceof import_obsidian.TFile) || lineIndex < 0) {
      new import_obsidian.Notice("\u672A\u627E\u5230\u53EF\u5B8C\u6210\u7684\u884C\u52A8\u9879");
      return;
    }
    const completedDate = formatDateOnly(/* @__PURE__ */ new Date());
    let changed = false;
    await this.app.vault.process(file, (content) => {
      const next = completeTaskActionLine(content, lineIndex, completedDate);
      changed = next !== content;
      return next;
    });
    if (changed) {
      new import_obsidian.Notice("\u884C\u52A8\u9879\u5DF2\u5B8C\u6210");
    } else {
      new import_obsidian.Notice("\u884C\u52A8\u9879\u5DF2\u7ECF\u662F\u5B8C\u6210\u72B6\u6001");
    }
  }
  async openPath(path) {
    if (path.includes("#")) {
      await this.app.workspace.openLinkText(path, "", false);
      return;
    }
    const file = this.app.vault.getAbstractFileByPath(path);
    if (file instanceof import_obsidian.TFile) {
      const leaf = this.app.workspace.getLeaf(false);
      await leaf.openFile(file);
      this.app.workspace.revealLeaf(leaf);
      return;
    }
    await this.app.workspace.openLinkText(path, "", false);
  }
  async openPathInSide(path) {
    if (path.includes("#")) {
      await this.app.workspace.openLinkText(path, "", "split");
      return;
    }
    const file = this.app.vault.getAbstractFileByPath(path);
    if (file instanceof import_obsidian.TFile) {
      const leaf = this.app.workspace.getLeaf("split", "vertical");
      await leaf.openFile(file);
      this.app.workspace.setActiveLeaf(leaf, { focus: true });
      return;
    }
    await this.app.workspace.openLinkText(path, "", "split");
  }
  async openOrCreateDaily(path) {
    const existing = this.app.vault.getAbstractFileByPath(path);
    if (existing instanceof import_obsidian.TFile) {
      await this.openPathInSide(path);
      return;
    }
    const parentPath = path.split("/").slice(0, -1).join("/");
    if (parentPath) await this.ensureVaultFolder(parentPath);
    const template = await this.getDailyTemplate();
    await this.app.vault.create(path, template);
    const created = this.app.vault.getAbstractFileByPath(path);
    if (created instanceof import_obsidian.TFile) {
      await this.initDailyFromPrevious(created);
      await this.injectFocusActionsIntoDaily(created);
      await this.seedProcessArea(created);
    }
    await this.openPathInSide(path);
  }
  async openOrCreateDailyByDate(date = /* @__PURE__ */ new Date()) {
    const dailyPath = getDailyPath(this.F.daily, date);
    await this.openOrCreateDaily(dailyPath);
  }
  async openOrCreateWeeklyByDate(date = /* @__PURE__ */ new Date()) {
    const weekId = formatWeekId(date);
    await this.ensureWeeklyFile(weekId);
    const weekPath = `${this.F.weekly}/${weekId}.md`;
    await this.openPathInSide(weekPath);
  }
  async openOrCreateCycleByDate(date = /* @__PURE__ */ new Date()) {
    const ci = getCycleInfo(date, this.settings.cycleMode);
    const cycleId = `${date.getFullYear()}-${ci.cycle}`;
    await this.ensureCycleFile(cycleId);
    const cyclePath = `${this.F.cycle}/${cycleId}.md`;
    await this.openPathInSide(cyclePath);
  }
  async openOrCreateMonthlySummary(date = /* @__PURE__ */ new Date()) {
    const year = date.getFullYear();
    const month = pad(date.getMonth() + 1);
    const monthKey = `${year}-${month}`;
    const folderPath = `${this.F.monthly}/${year}`;
    const path = `${folderPath}/${month}.md`;
    const existing = this.app.vault.getAbstractFileByPath(path);
    if (existing instanceof import_obsidian.TFile) {
      await this.openPathInSide(path);
      return;
    }
    await this.ensureVaultFolder(folderPath);
    const template = await loadTemplateFile(this.app, "month-月度绩效", this.buildMonthlyTemplate(monthKey));
    await this.app.vault.create(path, template);
    await this.openPathInSide(path);
  }
  buildMonthlyTemplate(monthKey) {
    return `# ${monthKey} 月度绩效总结

## 一、绩效评分

### 基本信息

- 姓名：
- 部门：交付管理中心
- 岗位：技术开发
- 考核月份：${monthKey}

### KPI 指标

| 指标类别 | 指标项 | 权重 | 目标值 | 实际值 | 完成度 | 得分 | 数据来源 |
|---------|--------|------|--------|--------|--------|------|----------|
| 工作完成度 | 本月计划工作完成率 | 0.5 | 100% | | | | 周记 |
| 工作质量 | Bug 修复率 / 代码规范 | 0.1 | 100% | | | | 项目反馈 |
| 沟通协同 | 跨部门/团队协作配合 | 0.15 | 达标 | | | | 同事评价 |
| 文档规范 | 周报/日报/交接文档规范 | 0.05 | 按时提交 | | | | 直接主管 |
| 加减分项 | 突出贡献或过失 | 0-0.2 | - | | | | - |

**总分：**

### 加减分项说明

-

### 自我总结

1.
2.
3.

### 确认签字

- 被考核人：
- 考核人：
- HRBP：

---

## 二、月度工作计划分解

### 本月工作目标

1.
2.
3.

### 工作分解（WBS）

| 周次 | 工作内容 | 计划时间 | 完成标准 | 所需支持 | 是否完成 | 实际完成 | 未完成原因 | 改进计划 |
|------|---------|----------|----------|----------|----------|----------|------------|----------|
| 第一周 | | | | | | | | |
| 第二周 | | | | | | | | |
| 第三周 | | | | | | | | |
| 第四周 | | | | | | | | |

### 下月工作计划

1.
2.
3.

---

## 本月分析

（由 AI 撰写，插件刷新不覆盖：只取 #work 事项，同一事项多天进展合并成「本月推进 / 完成结果 / 遗留问题」三段）
`;
  }
  async getDailyTemplate() {
    const now = /* @__PURE__ */ new Date();
    const template = await loadTemplateFile(
      this.app,
      "time-\u65E5\u5FD7",
      `---
已回顾: false
---

## 当日计划

（一行一件事，行内标签：\`#work\` 工作 / \`#work/项目\` 项目级（新项目直接写，无需登记）/ \`#learn\` 学习 / \`#life\` 生活。行尾状态标记：不写 = 继续做；\`//部分\` = 今日推进了一部分；\`//等客户\` \`//等审批\` \`//等数据\` \`//等同事\` = 我方已做完、卡在外部；\`//取消\` = 放弃；\`//闭环\` = 自然结束。勾选 = 完成；⭐ = 今日重点）

- 

---

## 过程

（今天实际做了什么。勾选块头 checkbox = 完成：自动画删除线 + ✅ 并同步计划区与周报，块永久保留作账本；缩进一行 = 子任务/步骤；块下写 \`> [HH:MM] 事实\` = 过程与跟进记录；完成后可补 \`> [HH:MM] 结果：...\` 与 \`> 证据：![[截图]]、[[报告]]\`，自动同步周/月报素材；带 \`//等X\` 的块会自动收进下方「⏸ 等外部」小节。「//部分」事项状态变化时建议补一行 \`> [HH:MM] 已推进到哪/客户已回复\`，历史可回溯）

---

## 未解决的问题

（我方卡点/待跟进，与「等外部」区分。可选截止日期 ⏰2026-09-30；默认一直延续到解决，逾期置顶并带入次日）

- 

---

## 今日总结

（今天做成了什么、卡在哪里、明天第一件事——自由书写；完成清单看过程区已勾块与周报每日记录）

- 

---

## 明日计划

（明天要做的；明早建日报时自动带入「当日计划」，只带标题）

- 
`
    );
    return renderTemplate(template, {
      date: formatDateOnly(now),
      year: String(now.getFullYear()),
      month: pad(now.getMonth() + 1),
      day: pad(now.getDate())
    });
  }
  getPromptDraft(key) {
    return this.settings.promptDrafts?.[key] ?? { title: "", body: "" };
  }
  async savePromptDraft(key, value) {
    const title = value.title.trim();
    const body = value.body.trim();
    const hasExtraValue = Boolean(value.dueDate || value.dueTime || value.priority && value.priority !== "0");
    this.settings.promptDrafts = { ...this.settings.promptDrafts ?? {} };
    if (!title && !body && !hasExtraValue) {
      delete this.settings.promptDrafts[key];
    } else {
      this.settings.promptDrafts[key] = value;
    }
    await this.saveSettings();
  }
  async clearPromptDraft(key) {
    if (!this.settings.promptDrafts?.[key]) return;
    this.settings.promptDrafts = { ...this.settings.promptDrafts };
    delete this.settings.promptDrafts[key];
    await this.saveSettings();
  }
  openNotePrompt(key, title, titlePlaceholder, bodyPlaceholder, onSubmit, options = {}) {
    new NotePromptModal(
      this.app,
      title,
      titlePlaceholder,
      bodyPlaceholder,
      this.getPromptDraft(key),
      (value) => this.savePromptDraft(key, value),
      () => this.clearPromptDraft(key),
      onSubmit,
      options
    ).open();
  }
  captureDidaTask() {
    this.openNotePrompt(
      "dida-task",
      "\u65B0\u589E\u6EF4\u7B54\u4EFB\u52A1",
      "\u4EFB\u52A1\u6807\u9898",
      "\u8865\u5145\u4EFB\u52A1\u5907\u6CE8...",
      async ({ title, body, dueDate, dueTime, priority }) => {
        const created = await this.createDidaTask(title, body, dueDate, dueTime, priority);
        if (!created) throw new Error("Failed to create Dida task");
        const view = this.app.workspace.getLeavesOfType(VIEW_TYPE)[0]?.view;
        if (view instanceof ActWorkspaceView) {
          view.invalidateDidaActiveCache();
          await view.render();
        }
      },
      {
        helperText: "\u4FDD\u5B58\u4F4D\u7F6E\uFF1A\u6EF4\u7B54\u6E05\u5355\u6536\u4EF6\u7BB1\u3002\u9700\u8981\u5F52\u7C7B\u65F6\uFF0C\u53EF\u5728\u6EF4\u7B54\u6E05\u5355\u4E2D\u79FB\u52A8\u5230\u5BF9\u5E94\u6E05\u5355\u3002",
        dueDateLabel: "\u622A\u6B62\u65E5\u671F",
        dueTimeLabel: "\u622A\u6B62\u65F6\u95F4",
        priorityLabel: "\u4F18\u5148\u7EA7",
        defaultDueDate: formatDateOnly(/* @__PURE__ */ new Date()),
        defaultPriority: "0"
      }
    );
  }
  async getIndexCardTemplate() {
    const fallback = `---
created: {{date}}
---

# {{title}}

## 本领域 / 主题地图

- {{body}}`;
    return await loadTemplateFile(this.app, "card-索引卡", fallback);
  }
  async getMainCardTemplate() {
    const fallback = `---
created: {{date}}
index:
  - "[[k-领域]]"
---

# {{title}}

（完整观点：单独可读——背景、逻辑、结论）

## 相关链接

- {{body}}`;
    return await loadTemplateFile(this.app, "card-核心卡", fallback);
  }
  async getBibCardTemplate() {
    const fallback = `---
created: {{date}}
index:
  - "[[k-领域]]"
---

# {{title}}

## 摘录

（原文里真正让你停下来的话；少而准）

## 评论

（用自己的话：为什么有感觉、联想到什么）

## 相关链接

- [[k-领域]]
- {{body}}`;
    return await loadTemplateFile(this.app, "card-阅读卡", fallback);
  }
  captureIndexCard() {
    const choices = [
      { label: "\u5173\u952E\u5B57", folder: `${this.F.indexCard}/k-Topic-\u4E3B\u9898\u7D22\u5F15`, prefix: "k", titlePlaceholder: "\u5173\u952E\u5B57\u540D\u79F0" },
      { label: "\u4EBA\u7269", folder: `${this.F.indexCard}/b-Person-\u4EBA\u7269\u7D22\u5F15`, prefix: "b", titlePlaceholder: "\u4EBA\u7269\u540D\u79F0" }
    ];
    this.openChoiceModal("\u65B0\u589E\u7D22\u5F15", choices, (choice) => {
      this.openNotePrompt(
        `index-card-${choice.prefix}`,
        `\u65B0\u589E\u7D22\u5F15 \xB7 ${choice.label}`,
        choice.titlePlaceholder,
        "\u8865\u5145\u5B9A\u4E49\u3001\u76F8\u5173\u5361\u7247\u3001\u5907\u6CE8...",
        async ({ title, body }) => {
          const now = /* @__PURE__ */ new Date();
          const template = await this.getIndexCardTemplate();
          const noteContent = renderTemplate(template, {
            date: formatDateOnly(now),
            title,
            prefix: choice.prefix,
            body: body ? `${body}
` : ""
          });
          const file = await this.createMarkdownNote(choice.folder, `${choice.prefix}-${safeFileName(title)}`, noteContent);
          await this.openPathInSide(file.path);
          const view = this.app.workspace.getLeavesOfType(VIEW_TYPE)[0]?.view;
          if (view instanceof ActWorkspaceView) await view.render();
        }
      );
    });
  }
  async getKnowledgeCardTemplate() {
    const fallback = "---\ncreated: {{date}}\nindex:\n  - \"[[211115-k-\u5360\u661f\u672f]]\"\n---\n\n# {{title}}\n\n\uFF08\u4e00\u53e5\u8bdd\uff1a\u8fd9\u5f20\u5361\u67e5\u4ec0\u4e48\uff09\n\n## \u901f\u67e5\n\n## \u8981\u70b9\n\n{{body}}\n\n## \u76f8\u5173\u94fe\u63a5\n\n- \u7d22\u5f15\uff1a\n";
    return await loadTemplateFile(this.app, "card-\u77e5\u8bc6\u5361", fallback);
  }
  async getSessionCardTemplate() {
    const fallback = "---\ncreated: {{date}}\ndomain:\nsession_type: \u89e3\u8bfb\nindex:\n  - \"[[211115-k-\u5360\u661f\u672f]]\"\n---\n\n# {{title}}\n\n## \u5143\u4fe1\u606f\n\n- \u5bf9\u8c61\uff1a\n- \u4e3b\u9898\uff1a\n- \u6280\u6cd5/\u724c\u9635\uff1a\n\n## \u8fc7\u7a0b\n\n{{body}}\n\n## \u7ed3\u8bba\u4e0e\u5f85\u8ddf\u8fdb\n\n-\n\n## \u53ef\u5347\u683c\n\n- [ ] \u2192 \u77e5\u8bc6\u5361\uff1a\n- [ ] \u2192 \u6838\u5fc3\u5361\uff1a\n\n## \u76f8\u5173\u94fe\u63a5\n\n- \u77e5\u8bc6\uff1a\n- \u89c2\u70b9\uff1a\n";
    return await loadTemplateFile(this.app, "card-\u8fc7\u7a0b\u8bb0\u5f55", fallback);
  }
  listNumberedChildren(folderPath) {
    const folder = this.app.vault.getAbstractFileByPath(folderPath);
    if (!(folder instanceof import_obsidian.TFolder)) return [];
    return folder.children.map((c) => c.name.replace(/\.md$/i, ""));
  }
  async appendNumberingRegistry(line) {
    const regPath = this.F.numberingRegistry || "ACT/02-Card/_numbering-\u7f16\u53f7\u767b\u8bb0.md";
    const file = this.app.vault.getAbstractFileByPath(regPath);
    const stamp = formatDateOnly(/* @__PURE__ */ new Date());
    const entry = "\n- " + stamp + " \u00b7 " + line + "\n";
    if (file instanceof import_obsidian.TFile) {
      const cur = await this.app.vault.read(file);
      await this.app.vault.modify(file, cur + entry);
    }
  }
  captureKnowledgeCard() {
    const choices = [
      { label: "\u6838\u5fc3\u5361\u7247", folderKey: "mainCard", key: "main", template: "main" },
      { label: "\u9605\u8bfb\u5361\u7247", folderKey: "bibCard", key: "bib", template: "bib" },
      { label: "\u77e5\u8bc6\u5361\u7247", folderKey: "knowledgeCard", key: "knowledge", template: "knowledge" },
      { label: "\u8fc7\u7a0b\u8bb0\u5f55", folderKey: "sessionCard", key: "session", template: "session" }
    ];
    this.openChoiceModal("\u65b0\u589e\u5361\u7247", choices, (choice) => {
      const root = this.F[choice.folderKey];
      if (!root) {
        new import_obsidian.Notice("\u672a\u914d\u7f6e\u8be5\u7c7b\u578b\u6587\u4ef6\u5939\u8def\u5f84");
        return;
      }
      this.openNotePrompt(
        `knowledge-card-${choice.key}`,
        `\u65b0\u589e\u5361\u7247 \u00b7 ${choice.label}`,
        "\u6807\u9898\uff08\u4e0d\u542b\u7f16\u53f7\uff09",
        "\u7b2c\u4e00\u884c\u53ef\u5199\u7236\u76ee\u5f55\u76f8\u5bf9\u8def\u5f84\uff08\u53ef\u7a7a\uff09\uff1b\u5176\u4f59\u4e3a\u6b63\u6587",
        async ({ title, body }) => {
          const now = /* @__PURE__ */ new Date();
          let parentRel = "";
          let contentBody = body || "";
          const lines = (body || "").split("\n");
          if (lines[0] && /^(PATH:|\u8def\u5f84[:\uff1a])/i.test(lines[0])) {
            parentRel = lines[0].replace(/^(PATH:|\u8def\u5f84[:\uff1a])\s*/i, "").trim();
            contentBody = lines.slice(1).join("\n").trim();
          } else if (lines[0] && !lines[0].includes(" ") && (lines[0].includes("/") || lines[0].includes("\\") || /^\d+-/.test(lines[0]))) {
            parentRel = lines[0].trim();
            contentBody = lines.slice(1).join("\n").trim();
          }
          const folderPath = parentRel ? `${root}/${parentRel.replace(/\\/g, "/")}`.replace(/\/+/g, "/") : root;
          await this.ensureVaultFolder(folderPath);
          const parentLeaf = folderPath.split("/").filter(Boolean).pop() || "";
          const parentId = extractLeadingId(parentLeaf);
          const children = this.listNumberedChildren(folderPath);
          let fileBase;
          if (parentId) {
            const nextId = nextChildId(parentId, children);
            fileBase = choice.key === "session"
              ? `${nextId}-${formatDateOnly(now)}-${safeFileName(title)}`
              : `${nextId}-${safeFileName(title)}`;
          } else {
            new import_obsidian.Notice("\u7236\u76ee\u5f55\u540d\u65e0\u6570\u5b57\u7f16\u53f7\uff0c\u5df2\u7528\u624b\u586b\u6807\u9898");
            fileBase = choice.key === "session" ? `${formatDateOnly(now)}-${safeFileName(title)}` : safeFileName(title);
          }
          let template;
          if (choice.template === "main") template = await this.getMainCardTemplate();
          else if (choice.template === "bib") template = await this.getBibCardTemplate();
          else if (choice.template === "knowledge") template = await this.getKnowledgeCardTemplate();
          else template = await this.getSessionCardTemplate();
          const noteContent = renderTemplate(template, {
            date: formatDateOnly(now),
            title: choice.key === "session" ? `${formatDateOnly(now)}-${title}` : title,
            body: contentBody ? `${contentBody}\n` : ""
          });
          const file = await this.createMarkdownNote(folderPath, fileBase, noteContent);
          await this.appendNumberingRegistry(`${fileBase} @ ${folderPath}`);
          await this.openPathInSide(file.path);
          const view = this.app.workspace.getLeavesOfType(VIEW_TYPE)[0]?.view;
          if (view instanceof ActWorkspaceView) await view.render();
        }
      );
    });
  }
  openChoiceModal(title, choices, onChoose) {
    const modal = new import_obsidian.Modal(this.app);
    modal.titleEl.setText(title);
    modal.contentEl.addClass("act-choice-modal");
    for (const choice of choices) {
      const btn = modal.contentEl.createEl("button", { text: choice.label, cls: "act-folder-choice-btn", attr: { type: "button" } });
      btn.addEventListener("click", () => {
        modal.close();
        onChoose(choice);
      });
    }
    modal.open();
  }
  openDailyCapture() {
    if (this.captureBridge) {
      void this.captureBridge.activateView();
      return;
    }
    new import_obsidian.Notice("\u95EA\u5FF5\u6A21\u5757\u672A\u521D\u59CB\u5316");
  }
  async openSkillInTerminal(skillName) {
    const command = this.buildSkillCommand(skillName);
    await this.openCommandInTerminal(command, `\u5DF2\u6253\u5F00 Skill\uFF1A${skillName}`, `\u5DF2\u590D\u5236\u6307\u4EE4\u3002\u8BF7\u624B\u52A8\u7C98\u8D34\uFF1A${skillName}`);
  }
  async openCommandInTerminal(command, successMessage, fallbackMessage = "\u5DF2\u590D\u5236\u547D\u4EE4\uFF0C\u8BF7\u624B\u52A8\u7C98\u8D34\u5230\u7EC8\u7AEF") {
    const mode = this.settings.terminalMode;
    if (mode === "terminal") {
      const opened = await this.openInTerminalPlugin(command);
      if (opened) {
        new import_obsidian.Notice(successMessage);
        return;
      }
    }
    if (mode === "system") {
      const opened = await this.openExternalTerminal(command);
      if (opened) {
        new import_obsidian.Notice(successMessage);
        return;
      }
    }
    await this.copyText(command, fallbackMessage);
  }
  async openInTerminalPlugin(command) {
    const commands = this.app.commands;
    if (!commands?.executeCommandById) return false;
    commands.executeCommandById("terminal:open-terminal.integrated.root");
    await new Promise((r) => setTimeout(r, 500));
    const leaves = this.app.workspace.getLeavesOfType("terminal:terminal");
    const leaf = leaves[leaves.length - 1];
    if (!leaf) return false;
    const termView = leaf.view;
    const terminal = termView.emulator?.terminal;
    if (!terminal?.paste) return false;
    terminal.paste(command + "\n");
    return true;
  }
  buildSkillCommand(skillName) {
    const vaultPath = this.getVaultBasePath() ?? ".";
    const template = this.settings.skillCommandTemplate || DEFAULT_SETTINGS.skillCommandTemplate;
    return template.replace(/\{\{vault\}\}/g, shellQuote(vaultPath)).replace(/\{\{skill\}\}/g, skillName);
  }
  async copyText(text, notice = "\u5DF2\u590D\u5236") {
    try {
      await navigator.clipboard.writeText(text);
      new import_obsidian.Notice(notice);
      return;
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
      new import_obsidian.Notice(notice);
    }
  }
  getVaultBasePath() {
    const adapter = this.app.vault.adapter;
    return adapter.getBasePath?.() ?? "";
  }
  async openExternalTerminal(command) {
    const childProcess = getNodeChildProcess();
    if (!childProcess) return false;
    const platform = globalThis.process?.platform;
    if (platform === "darwin") {
      const script = command.trim() ? `tell application "Terminal"
activate
do script ${toAppleScriptString(command)}
end tell` : `tell application "Terminal"
activate
do script ""
end tell`;
      return new Promise((resolve) => {
        childProcess.execFile("osascript", ["-e", script], (error) => resolve(!error));
      });
    }
    if (platform === "win32") {
      const args = command.trim() ? ["cmd", "/k", command] : ["cmd"];
      return new Promise((resolve) => {
        childProcess.execFile("cmd", ["/c", "start", ...args], (error) => resolve(!error));
      });
    }
    return false;
  }
  getUpdateRepo() {
    return normalizeGitHubRepo(this.settings.updateRepo) || DEFAULT_UPDATE_REPO;
  }
  getUpdateHeaders() {
    const headers = { "Accept": "application/vnd.github.v3+json", "User-Agent": "act-workspace" };
    const token = this.settings.updateToken?.trim();
    if (token) headers["Authorization"] = `token ${token}`;
    return headers;
  }
  async checkForUpdate() {
    const now = Date.now();
    if (now - this.lastUpdateCheck < UPDATE_CHECK_INTERVAL_MS) {
      throw new Error("\u68C0\u67E5\u8FC7\u4E8E\u9891\u7E41\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5");
    }
    this.lastUpdateCheck = now;
    const repo = this.getUpdateRepo();
    const resp = await (0, import_obsidian.requestUrl)({
      url: `https://api.github.com/repos/${repo}/releases/latest`,
      headers: this.getUpdateHeaders()
    });
    const latest = resp.json.tag_name?.replace(/^v/, "") ?? "";
    if (!latest) throw new Error("\u65E0\u6CD5\u83B7\u53D6\u6700\u65B0\u7248\u672C\u53F7");
    return { hasUpdate: latest !== this.manifest.version, latest, current: this.manifest.version };
  }
  async performUpdate() {
    const repo = this.getUpdateRepo();
    const resp = await (0, import_obsidian.requestUrl)({
      url: `https://api.github.com/repos/${repo}/releases/latest`,
      headers: this.getUpdateHeaders()
    });
    const release = resp.json;
    const latest = release.tag_name?.replace(/^v/, "") ?? "";
    if (!latest) throw new Error("\u65E0\u6CD5\u83B7\u53D6\u6700\u65B0\u7248\u672C\u53F7");
    if (latest === this.manifest.version) return latest;
    const assets = release.assets ?? [];
    const pluginDir = this.manifest.dir;
    if (!pluginDir) throw new Error("\u65E0\u6CD5\u786E\u5B9A\u63D2\u4EF6\u76EE\u5F55");
    const filesToUpdate = ["main.js", "manifest.json", "styles.css"];
    let updated = 0;
    for (const filename of filesToUpdate) {
      const asset = assets.find((a) => a.name === filename);
      if (!asset) continue;
      const dlHeaders = { "User-Agent": "act-workspace" };
      const token = this.settings.updateToken?.trim();
      if (token) {
        dlHeaders["Authorization"] = `token ${token}`;
        dlHeaders["Accept"] = "application/octet-stream";
      }
      const dlUrl = token ? `https://api.github.com/repos/${repo}/releases/assets/${asset.id}` : asset.browser_download_url;
      const fileResp = await (0, import_obsidian.requestUrl)({ url: dlUrl, headers: dlHeaders });
      await this.app.vault.adapter.writeBinary(`${pluginDir}/${filename}`, fileResp.arrayBuffer);
      updated++;
    }
    if (updated === 0) throw new Error("Release \u4E2D\u672A\u627E\u5230\u53EF\u66F4\u65B0\u7684\u6587\u4EF6\uFF08\u9700\u8981 main.js / manifest.json\uFF09");
    return latest;
  }
};
var ActWorkspaceSettingTab = class extends import_obsidian.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.activeTab = 0;
    this.plugin = plugin;
  }
  display() {
    const { containerEl } = this;
    containerEl.empty();
    containerEl.addClass("act-settings");
    const tabs = ["\u884C\u52A8", "\u65F6\u95F4", "\u77E5\u8BC6", "\u95EA\u5FF5", "\u6EF4\u7B54\u6E05\u5355", "Skill", "\u66F4\u65B0", "\u652F\u6301"];
    if (this.activeTab >= tabs.length) this.activeTab = 0;
    if (tabs.length === 8) tabs.push("飞书");
    const tabBar = containerEl.createDiv({ cls: "act-settings-tab-bar" });
    const contentEl = containerEl.createDiv({ cls: "act-settings-content" });
    for (let i = 0; i < tabs.length; i++) {
      const tab = tabBar.createDiv({
        text: tabs[i],
        cls: `act-settings-tab${i === this.activeTab ? " is-active" : ""}`
      });
      tab.addEventListener("click", () => {
        this.activeTab = i;
        tabBar.querySelectorAll(".act-settings-tab").forEach((el, idx) => {
          el.toggleClass("is-active", idx === i);
        });
        this.renderTabContent(contentEl);
      });
    }
    this.renderTabContent(contentEl);
    this.renderFooter(containerEl);
    this.addSettingsStyles(containerEl);
  }
  renderFooter(container) {
    container.createDiv({ cls: "act-settings-footer" });
  }
  renderUpdateSection(container) {
    const section = container.createDiv({ cls: "act-update-section" });
    const header = section.createDiv({ cls: "act-update-header" });
    header.createSpan({ text: `\u5B50\u8A00 ACT \u5DE5\u4F5C\u53F0  v${this.plugin.manifest.version}`, cls: "act-update-version" });
    const statusEl = section.createDiv({ cls: "act-update-status" });
    section.createDiv({
      cls: "act-update-help",
      text: "\u70B9\u51FB\u300C\u68C0\u67E5\u66F4\u65B0\u300D\u83B7\u53D6\u6700\u65B0\u7248\u672C\u3002\u66F4\u65B0\u4E0D\u4F1A\u5F71\u54CD\u4F60\u7684\u914D\u7F6E\u548C\u6570\u636E\u3002"
    });
    const btnGroup = section.createDiv({ cls: "act-update-actions" });
    const checkBtn = btnGroup.createEl("button", { text: "\u68C0\u67E5\u66F4\u65B0", cls: "act-update-btn" });
    checkBtn.addEventListener("click", async () => {
      checkBtn.disabled = true;
      checkBtn.textContent = "\u68C0\u67E5\u4E2D...";
      statusEl.empty();
      try {
        const result = await this.plugin.checkForUpdate();
        if (result.hasUpdate) {
          statusEl.createSpan({ text: `\u53D1\u73B0\u65B0\u7248\u672C v${result.latest}`, cls: "act-update-available" });
          const updateBtn = statusEl.createEl("button", { text: "\u7ACB\u5373\u66F4\u65B0", cls: "act-update-btn is-primary" });
          updateBtn.addEventListener("click", async () => {
            updateBtn.disabled = true;
            updateBtn.textContent = "\u4E0B\u8F7D\u4E2D...";
            try {
              const version = await this.plugin.performUpdate();
              statusEl.empty();
              statusEl.createSpan({ text: `\u5DF2\u66F4\u65B0\u5230 v${version}\uFF0C\u8BF7\u91CD\u542F Obsidian \u6216\u91CD\u65B0\u52A0\u8F7D\u63D2\u4EF6`, cls: "act-update-success" });
              new import_obsidian.Notice(`\u5B50\u8A00 ACT \u5DE5\u4F5C\u53F0\u5DF2\u66F4\u65B0\u5230 v${version}\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u63D2\u4EF6`);
            } catch (err) {
              updateBtn.disabled = false;
              updateBtn.textContent = "\u7ACB\u5373\u66F4\u65B0";
              new import_obsidian.Notice(`\u66F4\u65B0\u5931\u8D25\uFF1A${err instanceof Error ? err.message : String(err)}`);
            }
          });
        } else {
          statusEl.createSpan({ text: "\u5DF2\u662F\u6700\u65B0\u7248\u672C \u2713", cls: "act-update-latest" });
        }
      } catch (err) {
        statusEl.createSpan({ text: `\u68C0\u67E5\u5931\u8D25\uFF1A${err instanceof Error ? err.message : String(err)}`, cls: "act-update-error" });
      } finally {
        checkBtn.disabled = false;
        checkBtn.textContent = "\u68C0\u67E5\u66F4\u65B0";
      }
    });
  }
  renderTabContent(container) {
    container.empty();
    switch (this.activeTab) {
      case 0:
        this.renderActionTab(container);
        break;
      case 1:
        this.renderTimeTab(container);
        break;
      case 2:
        this.renderCardTab(container);
        break;
      case 3:
        this.renderCaptureTab(container);
        break;
      case 4:
        this.renderDidaTab(container);
        break;
      case 5:
        this.renderSkillTab(container);
        break;
      case 6:
        this.renderUpdateSection(container);
        break;
      case 7:
        this.renderSupportTab(container);
        break;
      case 8:
        this.renderLarkTab(container);
        break;
    }
  }
  renderLarkTab(container) {
    const card = container.createDiv({ cls: "act-support-card" });
    card.createEl("h2", { text: "飞书快记" });
    card.createEl("p", {
      text: "手机在「Obsidian 快记」群发消息，电脑端启动或每 10 分钟拉取一次，按消息原时间写入对应日报「过程」区，并用 lark 标记去重。",
      cls: "act-support-lead"
    });
    const cfg = this.plugin.larkQuick();
    const save = async () => {
      await this.plugin.saveSettings();
    };
    new import_obsidian.Setting(card).setName("启用自动同步").setDesc("关闭后仍可用命令「同步飞书快记」手动拉取").addToggle((toggle) => {
      toggle.setValue(!!cfg.enabled).onChange(async (value) => {
        cfg.enabled = value;
        await save();
      });
    });
    new import_obsidian.Setting(card).setName("App ID").addText((text) => {
      text.setPlaceholder("cli_xxx").setValue(cfg.appId).onChange(async (value) => {
        cfg.appId = value.trim();
        await save();
      });
    });
    new import_obsidian.Setting(card).setName("App Secret").setDesc("粘贴后优先直连飞书，不依赖 Trae；保存在本插件 data.json（已被 .gitignore 忽略）。留空则走本机 lark-cli 通道").addText((text) => {
      text.inputEl.type = "password";
      text.setPlaceholder("留空则使用 lark-cli 通道").setValue(cfg.appSecret || "").onChange(async (value) => {
        cfg.appSecret = value.trim();
        await save();
      });
    });
    new import_obsidian.Setting(card).setName("快记群 chat_id").setDesc("oc_ 开头，仅拉取这个群的消息").addText((text) => {
      text.setPlaceholder("oc_xxx").setValue(cfg.chatId).onChange(async (value) => {
        cfg.chatId = value.trim();
        await save();
      });
    });
    const last = cfg.lastSyncAt ? formatDateTime(new Date(cfg.lastSyncAt)) : "从未同步";
    new import_obsidian.Setting(card).setName("立即同步").setDesc(`上次同步：${last}；已归档 ${Object.keys(cfg.imported || {}).length} 条`).addButton((button) => {
      button.setButtonText("同步飞书快记").onClick(async () => {
        button.setDisabled(true);
        try {
          await this.plugin.syncLarkQuickCapture();
        } catch (error) {
          new import_obsidian.Notice(`[ACT] 同步失败：${error instanceof Error ? error.message : String(error)}`);
        } finally {
          button.setDisabled(false);
          this.display();
        }
      });
    });
  }
  renderSupportTab(container) {
    const card = container.createDiv({ cls: "act-support-card" });
    card.createEl("h2", { text: "\u652F\u6301\u4E0E\u8D44\u6E90" });
    card.createEl("p", { text: "\u516C\u4F17\u53F7\uFF1Akiven\u5927\u6C49\u5821\uFF08\u540C\u540D\uFF09", cls: "act-support-lead" });
    card.createEl("div", { text: "\u2B07\uFE0F", cls: "act-support-arrow" });
    const list = card.createDiv({ cls: "act-support-list" });
    list.createEl("p", { text: "\u5F80\u671F\u4E2A\u4EBA\u751F\u4EA7\u529B\u89C6\u9891\u5408\u96C6" });
    list.createEl("p", { text: "Obsidian \u5B98\u65B9\u540C\u6B65\u62FC\u8F66\uFF1A\u5DF2\u62FC 4000+" });
    list.createEl("p", { text: "Obsidian + AI \u7B14\u8BB0\u7CFB\u7EDF\u6559\u7A0B\uFF1A\u5B66\u5458 200+" });
    const blogLine = card.createEl("p", { cls: "act-support-blog" });
    blogLine.appendText("\u8BE6\u60C5\u4ECB\u7ECD\u4E0E\u8D2D\u4E70\uFF0C\u8BF7\u67E5\u770B\u4E2A\u4EBA\u535A\u5BA2\uFF1A");
    const link = blogLine.createEl("a", { text: "kivenbig.com", href: "https://kivenbig.com" });
    link.addEventListener("click", (event) => {
      event.preventDefault();
      window.open("https://kivenbig.com", "_blank");
    });
  }
  getVaultFolders() {
    const folders = [];
    const recurse = (folder) => {
      if (folder.path) folders.push(folder);
      for (const child of folder.children) {
        if (child instanceof import_obsidian.TFolder) recurse(child);
      }
    };
    recurse(this.app.vault.getRoot());
    return folders.sort((a, b) => a.path.localeCompare(b.path, "zh-CN"));
  }
  folderSetting(container, key, label, desc) {
    new import_obsidian.Setting(container).setName(label).setDesc(desc).addSearch((search) => {
      const folders = this.getVaultFolders();
      const currentValue = this.plugin.settings.folders[key];
      const listId = `act-folder-${key}`;
      const optionsEl = container.createEl("datalist");
      optionsEl.id = listId;
      for (const folder of folders) {
        optionsEl.createEl("option", { attr: { value: folder.path } });
      }
      search.inputEl.setAttribute("list", listId);
      search.inputEl.setAttribute("autocomplete", "off");
      search.setPlaceholder(DEFAULT_FOLDERS[key]).setValue(currentValue).onChange(async (value) => {
        this.plugin.settings.folders[key] = value;
        await this.plugin.saveSettings();
      });
    });
  }
  renderActionTab(container) {
    container.createDiv({
      text: "\u884C\u52A8\u5C42\u5BF9\u5E94\u7684 Vault \u6587\u4EF6\u5939\u8DEF\u5F84\u3002\u4FEE\u6539\u540E\u9700\u91CD\u65B0\u6253\u5F00\u5DE5\u4F5C\u53F0\u751F\u6548\u3002",
      cls: "setting-item-description"
    });
    this.folderSetting(container, "inbox", "\u6536\u4EF6\u7BB1", "\u5FEB\u901F\u6355\u83B7\u5165\u53E3");
    this.folderSetting(container, "focusAction", "\u805A\u7126\u627F\u8BFA", "\u6838\u5FC3\u4EFB\u52A1\u6587\u4EF6\u5939");
    this.folderSetting(container, "activeAction", "\u6D3B\u8DC3\u8DDF\u8FDB", "\u8DDF\u8FDB\u4EFB\u52A1\u6587\u4EF6\u5939");
    this.folderSetting(container, "maybeAction", "\u5C06\u6765\u4E5F\u8BB8", "\u6682\u7F13\u4EFB\u52A1\u6587\u4EF6\u5939");
    this.folderSetting(container, "thought", "\u95EA\u5FF5", "ACT \u95EA\u5FF5\u6587\u4EF6\u5939");
    container.createEl("h3", { text: "\u4EFB\u52A1\u6E05\u5355" });
    new import_obsidian.Setting(container).setName("\u9690\u85CF\u5DF2\u5B8C\u6210\u7684\u4EFB\u52A1\u7B14\u8BB0").setDesc("\u5F00\u542F\u540E\uFF0C\u6240\u6709\u884C\u52A8\u9879\u5747\u5DF2\u5B8C\u6210\u7684\u4EFB\u52A1\u7B14\u8BB0\u4E0D\u4F1A\u51FA\u73B0\u5728\u300C\u4EFB\u52A1\u6E05\u5355 \xB7 \u4ECA\u65E5\u300D\u4E2D\u3002\u5173\u95ED\u5219\u59CB\u7EC8\u663E\u793A\u3002").addToggle((toggle) => {
      toggle.setValue(this.plugin.settings.hideCompletedNotes);
      toggle.onChange(async (value) => {
        this.plugin.settings.hideCompletedNotes = value;
        await this.plugin.saveSettings();
      });
    });
    container.createEl("h3", { text: "\u8FDB\u5C55\u8BB0\u5F55" });
    new import_obsidian.Setting(container).setName("\u5199\u5165\u6807\u9898").setDesc("\u4FDD\u5B58\u8FDB\u5C55\u65F6\u5199\u5165\u5230\u54EA\u4E2A\u6807\u9898\u4E0B\u9762\u3002\u652F\u6301 # / ## / ###\uFF0C\u4F8B\u5982\uFF1A## \u8FDB\u5C55\u8BB0\u5F55\u3002").addText((text) => {
      text.setPlaceholder(DEFAULT_PROGRESS_LOG.heading);
      text.setValue(this.plugin.settings.progressLog.heading);
      text.inputEl.style.width = "100%";
      text.onChange(async (value) => {
        this.plugin.settings.progressLog.heading = value.trim() || DEFAULT_PROGRESS_LOG.heading;
        await this.plugin.saveSettings();
      });
    });
    new import_obsidian.Setting(container).setName("\u5199\u5165\u683C\u5F0F").setDesc("\u4E09\u7EA7\u6807\u9898 + \u65F6\u95F4\uFF1A### 2026-06-15 16:21\uFF1B\u9879\u76EE\u7B26 + \u65F6\u95F4\uFF1A- 2026-06-15 16:21 \u5185\u5BB9\u3002").addDropdown((dropdown) => {
      dropdown.addOption("heading-time", "\u4E09\u7EA7\u6807\u9898 + \u65F6\u95F4");
      dropdown.addOption("bullet-time", "\u9879\u76EE\u7B26 + \u65F6\u95F4");
      dropdown.setValue(this.plugin.settings.progressLog.format);
      dropdown.onChange(async (value) => {
        this.plugin.settings.progressLog.format = value;
        await this.plugin.saveSettings();
      });
    });
  }
  renderTimeTab(container) {
    new import_obsidian.Setting(container).setName("过程块卡片化渲染").setDesc("把日报「过程」区带锚点的任务块渲染为卡片，更美观；仅影响显示，不改动笔记内容。关闭即回到原生 markdown。").addToggle((toggle) => {
      toggle.setValue(!!this.plugin.settings.renderProcessCards).onChange(async (value) => {
        this.plugin.settings.renderProcessCards = value;
        await this.plugin.saveSettings();
        this.plugin.rerenderProcessCardViews();
      });
    });
    new import_obsidian.Setting(container).setName("\u5468\u671F\u5212\u5206\u65B9\u5F0F").setDesc("\u6309\u5B63\u5EA6\u6708\u4EFD\uFF081-3/4-6/7-9/10-12\u6708\uFF09\u6216\u4E25\u683C\u6BCF 12 \u5468\u5212\u5206").addDropdown((dropdown) => {
      dropdown.addOption("monthly", "\u6309\u5B63\u5EA6\u6708\u4EFD\uFF08\u63A8\u8350\uFF09");
      dropdown.addOption("weekly", "\u4E25\u683C 12 \u5468");
      dropdown.setValue(this.plugin.settings.cycleMode);
      dropdown.onChange(async (value) => {
        this.plugin.settings.cycleMode = value;
        await this.plugin.saveSettings();
        const view = this.plugin.app.workspace.getLeavesOfType(VIEW_TYPE)[0]?.view;
        if (view instanceof ActWorkspaceView) await view.render();
      });
    });
    container.createEl("h3", { text: "\u6587\u4EF6\u5939\u8DEF\u5F84" });
    this.folderSetting(container, "daily", "\u65E5\u5FD7", "\u6BCF\u65E5\u65E5\u5FD7\u6587\u4EF6\u5939");
    this.folderSetting(container, "weekly", "\u5468\u8BB0", "\u6BCF\u5468\u5468\u8BB0\u6587\u4EF6\u5939");
    this.folderSetting(container, "cycle", "\u5468\u671F\u76EE\u6807", "12 \u5468/\u5B63\u5EA6\u76EE\u6807\u6587\u4EF6\u5939");
    this.folderSetting(container, "vision", "\u613F\u666F", "\u957F\u671F\u613F\u666F\u6587\u4EF6\u5939");
  }
  renderCardTab(container) {
    container.createDiv({
      text: "\u77E5\u8BC6\u5C42\u5BF9\u5E94\u7684 Vault \u6587\u4EF6\u5939\u8DEF\u5F84\u3002\u4FEE\u6539\u540E\u9700\u91CD\u65B0\u6253\u5F00\u5DE5\u4F5C\u53F0\u751F\u6548\u3002",
      cls: "setting-item-description"
    });
    const cardTypes = [
      { key: "mainCard", folderKey: "mainCard", label: "\u6838\u5FC3\u5361", desc: "\u6838\u5FC3\u89C2\u70B9\u5361\u7247" },
      { key: "bibCard", folderKey: "bibCard", label: "\u9605\u8BFB\u5361", desc: "\u9605\u8BFB\u7B14\u8BB0\u5361\u7247" },
      { key: "indexCard", folderKey: "indexCard", label: "\u7D22\u5F15\u5361", desc: "\u4E3B\u9898\u7D22\u5F15\u5361\u7247" },
      { key: "knowledgeCard", folderKey: "knowledgeCard", label: "\u77E5\u8BC6\u5361", desc: "\u8BCD\u5178\u4E0E\u6280\u6CD5\u77E5\u8BC6\u5361" },
      { key: "sessionCard", folderKey: "sessionCard", label: "\u8FC7\u7A0B\u8BB0\u5F55", desc: "\u5355\u6B21\u89E3\u8BFB/\u54A8\u8BE2/\u5B9E\u9A8C\u8BB0\u5F55" },
      { key: "newCard", folderKey: "newCard", label: "\u65B0\u5361\u6682\u5B58", desc: "\u5F85\u7F16\u53F7\u65B0\u5361" }
    ];
    for (const ct of cardTypes) {
      const vis = this.plugin.settings.cardVisibility ?? {};
      const isVisible = vis[ct.key] !== false;
      new import_obsidian.Setting(container).setName(ct.label).setDesc(ct.desc).addToggle((toggle) => {
        toggle.setValue(isVisible).onChange(async (value) => {
          if (!this.plugin.settings.cardVisibility) this.plugin.settings.cardVisibility = {};
          this.plugin.settings.cardVisibility[ct.key] = value;
          await this.plugin.saveSettings();
        });
        toggle.toggleEl.setAttribute("aria-label", "\u5728\u524D\u7AEF\u663E\u793A");
      }).addSearch((search) => {
        const folders = this.getVaultFolders();
        const listId = `act-card-folder-${ct.key}`;
        const optionsEl = container.createEl("datalist");
        optionsEl.id = listId;
        for (const folder of folders) {
          optionsEl.createEl("option", { attr: { value: folder.path } });
        }
        search.inputEl.setAttribute("list", listId);
        search.inputEl.setAttribute("autocomplete", "off");
        search.setPlaceholder(DEFAULT_FOLDERS[ct.folderKey] || "\u7559\u7A7A\u5219\u4E0D\u663E\u793A").setValue(this.plugin.settings.folders[ct.folderKey]).onChange(async (value) => {
          this.plugin.settings.folders[ct.folderKey] = value;
          await this.plugin.saveSettings();
        });
      });
    }
    container.createEl("h3", { text: "\u6570\u636E\u89C6\u56FE\u8DF3\u8F6C" });
    container.createDiv({
      text: "\u70B9\u51FB\u77E5\u8BC6\u5C42\u7EDF\u8BA1\u5361\u7247\u65F6\u6253\u5F00\u7684 .base \u6570\u636E\u89C6\u56FE\u8DEF\u5F84\u3002\u652F\u6301 \u6587\u4EF6\u540D#\u89C6\u56FE\u540D \u683C\u5F0F\u3002\u7559\u7A7A\u5219\u4E0D\u53EF\u70B9\u51FB\u3002",
      cls: "setting-item-description"
    });
    const dvLabels = [
      { key: "mainCard", label: "\u6838\u5FC3\u5361" },
      { key: "bibCard", label: "\u9605\u8BFB\u5361" },
      { key: "indexCard", label: "\u7D22\u5F15\u5361" },
      { key: "newCard", label: "\u65B0\u5361\u6682\u5B58" }
    ];
    for (const item of dvLabels) {
      new import_obsidian.Setting(container).setName(item.label).addSearch((search) => {
        const files = this.app.vault.getFiles().filter((f) => f.extension === "base").map((f) => f.path).sort((a, b) => a.localeCompare(b, "zh-CN"));
        const listId = `act-dv-${item.key}`;
        const optionsEl = container.createEl("datalist");
        optionsEl.id = listId;
        for (const filePath of files) {
          optionsEl.createEl("option", { attr: { value: filePath } });
        }
        search.inputEl.setAttribute("list", listId);
        search.inputEl.setAttribute("autocomplete", "off");
        search.setPlaceholder(DEFAULT_DV_PATHS[item.key]).setValue(this.plugin.settings.dvPaths[item.key]).onChange(async (value) => {
          this.plugin.settings.dvPaths[item.key] = value;
          await this.plugin.saveSettings();
        });
      });
    }
  }
  renderCaptureTab(container) {
    if (!this.plugin.captureBridge) {
      container.createEl("p", { text: "\u95EA\u5FF5\u6A21\u5757\u672A\u521D\u59CB\u5316\u3002" });
      return;
    }
    if (!this.captureSettingsPanel) {
      this.captureSettingsPanel = new MobileDailyCaptureSettingTab(this.app, this.plugin.captureBridge);
    }
    this.captureSettingsPanel.onConfigChange = () => {
      this.activeTab = 3;
      this.display();
    };
    this.captureSettingsPanel.displayConfigTab(container);
  }
  renderDidaTab(container) {
    new import_obsidian.Setting(container).setName("\u542F\u7528\u6EF4\u7B54\u6E05\u5355").setDesc("\u5F00\u542F\u540E\u53EF\u5728\u4ECA\u65E5\u805A\u7126\u4E2D\u67E5\u770B\u548C\u7BA1\u7406\u6EF4\u7B54\u6E05\u5355\u4EFB\u52A1\uFF0C\u5E76\u81EA\u52A8\u540C\u6B65\u5DF2\u5B8C\u6210\u4EFB\u52A1\u5230\u5468\u8BB0").addToggle((toggle) => {
      toggle.setValue(this.plugin.settings.dida.enabled);
      toggle.onChange(async (value) => {
        this.plugin.settings.dida.enabled = value;
        await this.plugin.saveSettings();
        const view = this.plugin.app.workspace.getLeavesOfType(VIEW_TYPE)[0]?.view;
        if (view instanceof ActWorkspaceView) await view.render();
      });
    });
    new import_obsidian.Setting(container).setName("Access Token").setDesc("\u6EF4\u7B54\u6E05\u5355\u5F00\u653E API \u7684 Access Token").addText((text) => {
      text.setPlaceholder("your-access-token");
      text.setValue(this.plugin.settings.dida.accessToken);
      text.inputEl.style.width = "100%";
      text.inputEl.type = "password";
      text.onChange(async (value) => {
        this.plugin.settings.dida.accessToken = value;
        await this.plugin.saveSettings();
      });
    });
    new import_obsidian.Setting(container).setName("\u5B8C\u6210\u8BB0\u5F55\u4FDD\u5B58\u4F4D\u7F6E").setDesc("\u9009\u62E9\u5B8C\u6210\u4EFB\u52A1\u540E\u5199\u5165\u54EA\u7C7B\u7B14\u8BB0\u3002\u9ED8\u8BA4\u4FDD\u5B58\u5230\u5BF9\u5E94\u5468\u8BB0\uFF1B\u5982\u679C\u60F3\u5B8C\u5168\u81EA\u5B9A\u4E49\u8DEF\u5F84\uFF0C\u518D\u9009\u62E9\u300C\u81EA\u5B9A\u4E49\u7B14\u8BB0\u300D\u3002").addDropdown((dropdown) => {
      dropdown.addOption("weekly", "\u6BCF\u5468\u5468\u8BB0");
      dropdown.addOption("daily", "\u6BCF\u65E5\u65E5\u5FD7");
      dropdown.addOption("custom", "\u81EA\u5B9A\u4E49\u7B14\u8BB0");
      dropdown.setValue(this.plugin.settings.dida.completedLogTarget);
      dropdown.onChange(async (value) => {
        this.plugin.settings.dida.completedLogTarget = value;
        if (value === "weekly") this.plugin.settings.dida.completedLogPathTemplate = "{weeklyFolder}/{weekId}.md";
        if (value === "daily") this.plugin.settings.dida.completedLogPathTemplate = "{dailyFolder}/{dailyDate}.md";
        await this.plugin.saveSettings();
        this.renderTabContent(container);
      });
    });
    const targetHelp = container.createDiv({ cls: "setting-item-description" });
    if (this.plugin.settings.dida.completedLogTarget === "weekly") {
      targetHelp.setText("\u5F53\u524D\u89C4\u5219\uFF1A\u6309\u5B8C\u6210\u65E5\u671F\u5199\u5165\u5BF9\u5E94\u5468\u8BB0\uFF0C\u4F8B\u5982 2026-W25.md\u3002");
    } else if (this.plugin.settings.dida.completedLogTarget === "daily") {
      targetHelp.setText("\u5F53\u524D\u89C4\u5219\uFF1A\u6309\u5B8C\u6210\u65E5\u671F\u5199\u5165\u5BF9\u5E94\u65E5\u5FD7\uFF0C\u4F8B\u5982 2026-06-15\uFF08\u5468\u4E00\uFF09.md\u3002");
    } else {
      targetHelp.setText("\u5F53\u524D\u89C4\u5219\uFF1A\u6309\u4E0B\u65B9\u81EA\u5B9A\u4E49\u8DEF\u5F84\u5199\u5165\u3002\u9002\u5408\u4F60\u60F3\u5355\u72EC\u7EF4\u62A4\u4E00\u4E2A\u5B8C\u6210\u8BB0\u5F55\u6C47\u603B\u7B14\u8BB0\u3002");
      new import_obsidian.Setting(container).setName("\u81EA\u5B9A\u4E49\u76EE\u6807\u7B14\u8BB0").setDesc("\u9AD8\u7EA7\u9009\u9879\u3002\u53EF\u7528\u5360\u4F4D\u7B26\uFF1A{weekId}=\u5468\u8BB0\u7F16\u53F7\uFF0C{date}=\u5B8C\u6210\u65E5\u671F\uFF0C{dailyDate}=\u65E5\u5FD7\u6587\u4EF6\u540D\uFF0C{year}/{month}/{day}=\u5E74\u6708\u65E5\u3002").addText((text) => {
        text.setPlaceholder("{weeklyFolder}/{weekId}.md");
        text.setValue(this.plugin.settings.dida.completedLogPathTemplate);
        text.inputEl.style.width = "100%";
        text.onChange(async (value) => {
          this.plugin.settings.dida.completedLogPathTemplate = value.trim() || DEFAULT_DIDA.completedLogPathTemplate;
          await this.plugin.saveSettings();
        });
      });
    }
    new import_obsidian.Setting(container).setName("\u5B8C\u6210\u8BB0\u5F55\u4FDD\u5B58\u6807\u9898").setDesc("\u8F93\u5165 # / ## / ### \u52A0\u6807\u9898\uFF0C\u63D2\u4EF6\u4F1A\u6309\u8BE5\u7EA7\u6807\u9898\u5199\u5165\u3002\u793A\u4F8B\uFF1A## \u6BCF\u65E5\u8BB0\u5F55\uFF1B\u82E5\u8F93\u5165\u4E00\u7EA7\u6216\u4E8C\u7EA7\u6807\u9898\uFF0C\u4F1A\u5728\u5176\u4E0B\u6309\u65E5\u671F\u81EA\u52A8\u5EFA\u7ACB\u4E0B\u4E00\u5C42\u5C0F\u8282\u3002\u4E5F\u53EF\u7528 ### {dateHeading} \u76F4\u63A5\u5199\u5230\u5F53\u5929\u6807\u9898\u4E0B\u3002").addText((text) => {
      text.setPlaceholder("## \u6BCF\u65E5\u8BB0\u5F55");
      text.setValue(this.plugin.settings.dida.completedLogHeading);
      text.inputEl.style.width = "100%";
      text.onChange(async (value) => {
        this.plugin.settings.dida.completedLogHeading = value.trim() || DEFAULT_DIDA.completedLogHeading;
        await this.plugin.saveSettings();
      });
    });
    const guideEl = container.createDiv({ cls: "act-settings-guide" });
    guideEl.createEl("h4", { text: "\u5982\u4F55\u83B7\u53D6 Access Token" });
    const steps = guideEl.createEl("ol");
    steps.createEl("li", { text: "\u524D\u5F80\u7F51\u9875\u7248\u6EF4\u7B54\u6E05\u5355\uFF08dida365.com\uFF09\u5E76\u767B\u5F55" });
    steps.createEl("li", { text: "\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u5934\u50CF\u300D\u2192\u300C\u8BBE\u7F6E\u300D" });
    steps.createEl("li", { text: "\u8FDB\u5165\u300C\u8D26\u6237\u4E0E\u5B89\u5168\u300D\u2192\u300CAPI \u53E3\u4EE4\u300D" });
    steps.createEl("li", { text: "\u521B\u5EFA\u53E3\u4EE4\u5E76\u590D\u5236\uFF0C\u7C98\u8D34\u5230\u4E0A\u65B9 Access Token \u8F93\u5165\u6846" });
  }
  renderSkillTab(container) {
    new import_obsidian.Setting(container).setName("\u7EC8\u7AEF\u6A21\u5F0F").setDesc("\u70B9\u51FB Skill \u6309\u94AE\u65F6\u6253\u5F00\u54EA\u4E2A\u7EC8\u7AEF").addDropdown((dropdown) => {
      dropdown.addOption("terminal", "Terminal \u63D2\u4EF6");
      dropdown.addOption("system", "\u7CFB\u7EDF\u7EC8\u7AEF\uFF08macOS/Windows\uFF09");
      dropdown.addOption("copy", "\u4EC5\u590D\u5236\u547D\u4EE4");
      dropdown.setValue(this.plugin.settings.terminalMode);
      dropdown.onChange(async (value) => {
        this.plugin.settings.terminalMode = value;
        await this.plugin.saveSettings();
      });
    });
    new import_obsidian.Setting(container).setName("CLI \u5DE5\u5177").setDesc("\u9009\u62E9\u7528\u4E8E\u8FD0\u884C Skill \u7684\u547D\u4EE4\u884C\u5DE5\u5177").addDropdown((dropdown) => {
      dropdown.addOption("claude", "Claude Code\uFF08claude\uFF09");
      dropdown.addOption("codex", "Codex\uFF08codex\uFF09");
      dropdown.addOption("custom", "\u81EA\u5B9A\u4E49\u6A21\u677F");
      const current = this.plugin.settings.skillCommandTemplate;
      if (current.includes("claude '")) dropdown.setValue("claude");
      else if (current.includes("codex '")) dropdown.setValue("codex");
      else dropdown.setValue("custom");
      dropdown.onChange(async (value) => {
        if (value === "claude") {
          this.plugin.settings.skillCommandTemplate = "cd {{vault}} && claude '{{skill}}'";
        } else if (value === "codex") {
          this.plugin.settings.skillCommandTemplate = "cd {{vault}} && codex '{{skill}}'";
        } else if (value === "custom") {
          this.plugin.settings.skillCommandTemplate = "";
        }
        await this.plugin.saveSettings();
        this.renderTabContent(container);
      });
    });
    const isCustom = !this.plugin.settings.skillCommandTemplate.includes("claude '") && !this.plugin.settings.skillCommandTemplate.includes("codex '");
    if (isCustom) {
      new import_obsidian.Setting(container).setName("\u81EA\u5B9A\u4E49\u547D\u4EE4\u6A21\u677F").setDesc("\u53EF\u7528\u53D8\u91CF\uFF1A{{vault}} = Vault \u8DEF\u5F84\uFF0C{{skill}} = Skill \u540D\u79F0").addText((text) => {
        text.setPlaceholder(DEFAULT_SETTINGS.skillCommandTemplate);
        text.setValue(this.plugin.settings.skillCommandTemplate);
        text.inputEl.style.width = "100%";
        text.onChange(async (value) => {
          this.plugin.settings.skillCommandTemplate = value;
          await this.plugin.saveSettings();
        });
      });
    }
    const skillListEl = container.createDiv({ cls: "act-settings-skill-list" });
    this.renderSkillList(skillListEl);
  }
  renderSkillList(container) {
    container.empty();
    const skills = this.plugin.settings.skillItems;
    for (let i = 0; i < skills.length; i++) {
      const item = skills[i];
      new import_obsidian.Setting(container).setName(`#${i + 1}`).addText((text) => {
        text.setPlaceholder("\u6309\u94AE\u540D\u79F0");
        text.setValue(item.label);
        text.inputEl.style.width = "80px";
        text.onChange(async (value) => {
          item.label = value;
          await this.plugin.saveSettings();
        });
      }).addText((text) => {
        text.setPlaceholder("skill \u540D\u79F0\uFF08\u5982 \u65E5\u5E38-\u6BCF\u65E5\u5F00\u573A\uFF09");
        text.setValue(item.skill);
        text.inputEl.style.width = "200px";
        text.onChange(async (value) => {
          item.skill = value;
          await this.plugin.saveSettings();
        });
      }).addExtraButton((btn) => {
        btn.setIcon("trash-2").setTooltip("\u5220\u9664").onClick(async () => {
          skills.splice(i, 1);
          await this.plugin.saveSettings();
          this.renderSkillList(container);
        });
      });
    }
    new import_obsidian.Setting(container).addButton((btn) => {
      btn.setButtonText("\u6DFB\u52A0 Skill").setCta().onClick(async () => {
        skills.push({ label: "", skill: "" });
        await this.plugin.saveSettings();
        this.renderSkillList(container);
      });
    });
  }
  addSettingsStyles(container) {
    const style = container.createEl("style");
    style.textContent = `
      .act-settings-tab-bar {
        display: flex;
        gap: 4px;
        border-bottom: 1px solid var(--background-modifier-border);
        margin-bottom: 16px;
      }
      .act-settings-tab {
        padding: 8px 16px;
        cursor: pointer;
        font-size: 14px;
        color: var(--text-muted);
        border-bottom: 2px solid transparent;
        transition: color 0.15s, border-color 0.15s;
        user-select: none;
      }
      .act-settings-tab:hover {
        color: var(--text-normal);
      }
      .act-settings-tab.is-active {
        color: var(--text-accent);
        border-bottom-color: var(--text-accent);
        font-weight: 600;
      }
      .act-settings-content {
        min-height: 200px;
      }
      .act-settings-guide {
        margin-top: 16px;
        padding: 12px 16px;
        border-radius: 8px;
        background: var(--background-secondary);
        font-size: 13px;
        color: var(--text-muted);
        line-height: 1.6;
      }
      .act-settings-guide h4 {
        margin: 0 0 8px 0;
        font-size: 13px;
        font-weight: 600;
        color: var(--text-normal);
      }
      .act-settings-guide ol {
        margin: 0;
        padding-left: 20px;
      }
      .act-support-card {
        max-width: 760px;
        padding: 28px 32px;
        border-radius: 18px;
        background: var(--background-primary);
        border: 1px solid var(--background-modifier-border);
        color: var(--text-normal);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.06);
      }
      .act-support-card h2 {
        margin: 0 0 14px 0;
        font-size: 24px;
        font-weight: 800;
        color: var(--text-normal);
      }
      .act-support-card p {
        margin: 0;
        font-size: 18px;
        line-height: 1.75;
        color: var(--text-normal);
      }
      .act-support-lead {
        font-weight: 700;
      }
      .act-support-arrow {
        margin: 8px 0 14px 0;
        font-size: 22px;
        line-height: 1;
      }
      .act-support-list {
        margin: 0 0 6px 24px;
      }
      .act-support-blog {
        font-weight: 700;
      }
      .act-support-blog a {
        color: var(--text-accent);
        text-decoration: underline;
        text-underline-offset: 3px;
      }
      .act-update-section {
        padding: 16px 0;
        margin-bottom: 12px;
        border-bottom: 1px solid var(--background-modifier-border);
      }
      .act-update-header {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 10px;
      }
      .act-update-version {
        font-size: 15px;
        font-weight: 600;
        color: var(--text-normal);
      }
      .act-update-actions {
        margin-bottom: 10px;
      }
      .act-update-help {
        margin: 0 0 12px 0;
        font-size: 12px;
        line-height: 1.5;
        color: var(--text-muted);
      }
      .act-update-btn {
        padding: 4px 14px;
        font-size: 13px;
        border-radius: 6px;
        cursor: pointer;
        border: 1px solid var(--background-modifier-border);
        background: var(--background-secondary);
        color: var(--text-normal);
      }
      .act-update-btn:hover {
        background: var(--background-modifier-hover);
      }
      .act-update-btn.is-primary {
        background: var(--interactive-accent);
        color: var(--text-on-accent);
        border-color: var(--interactive-accent);
        margin-left: 10px;
      }
      .act-update-btn:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .act-update-status {
        display: flex;
        align-items: center;
        min-height: 28px;
        font-size: 13px;
        margin-bottom: 8px;
      }
      .act-update-available {
        color: var(--text-accent);
        font-weight: 500;
      }
      .act-update-latest {
        color: var(--text-success, #2d5a3d);
      }
      .act-update-success {
        color: var(--text-success, #2d5a3d);
        font-weight: 500;
      }
      .act-update-error {
        color: var(--text-error);
      }
      .act-settings-footer {
        margin-top: 32px;
        padding: 20px;
        border-top: 1px solid var(--background-modifier-border);
        background: var(--background-secondary);
        border-radius: 8px;
        font-size: 13px;
        line-height: 1.8;
        color: var(--text-muted);
      }
      .act-settings-footer h3 {
        margin: 0 0 10px 0;
        font-size: 14px;
        font-weight: 600;
        color: var(--text-normal);
      }
      .act-settings-footer p {
        margin: 6px 0;
      }
      .act-footer-links {
        margin: 8px 0 8px 16px;
      }
      .act-footer-link-item {
        position: relative;
        padding-left: 12px;
      }
      .act-footer-link-item::before {
        content: "";
        position: absolute;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: var(--text-faint);
      }
      .act-footer-blog-link {
        color: var(--text-accent);
        text-decoration: underline;
        cursor: pointer;
      }
    `;
  }
};
