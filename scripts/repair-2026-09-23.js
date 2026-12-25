// 2026-09-23 存量修复（冻结+最小补录）：一次性脚本
// 用法：node scripts/repair-2026-09-23.js          → dry-run，只打印计划
//       node scripts/repair-2026-09-23.js --apply  → 实际写盘（需先关闭 Obsidian，且已备份）
"use strict";
const fs = require("fs");
const path = require("path");

const APPLY = process.argv.includes("--apply");
const DAILY_ROOT = "E:/Obsidian/Vaults/ACT/03-Time/34-Daily-日志/2026";
const WEEKLY = "E:/Obsidian/Vaults/ACT/03-Time/33-Weekly-每周/2026-W39.md";
const D0922 = path.join(DAILY_ROOT, "09/2026-09-22.md");
const AUG_SHELLS = ["08-04", "08-05", "08-06", "08-07", "08-10", "08-11", "08-12", "08-13", "08-14"];

const report = { cleaned: [], shells: [], backfill0922: null, w39: null, reconcile: [], errors: [] };
const assert = (cond, msg) => { if (!cond) throw new Error("[修复脚本] 前提断言失败: " + msg); };
const read = (p) => fs.readFileSync(p, "utf8");
const write = (p, c) => { if (APPLY) fs.writeFileSync(p, c, "utf8"); };

// ---------- A. 清污：删除历史日报中的 act-focus:260922 注入行（09-22 之前） ----------
function cleanPollution() {
  const files = [];
  for (const mm of ["08", "09"]) {
    const dir = path.join(DAILY_ROOT, mm);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir)) {
      const m = f.match(/^(\d{4}-\d{2}-\d{2})\.md$/);
      if (!m) continue;
      const date = m[1];
      if (date >= "2026-09-22") continue; // 09-22 起为合法注入
      files.push({ date, p: path.join(dir, f) });
    }
  }
  for (const { date, p } of files) {
    const c = read(p);
    if (!c.includes("act-focus:260922-")) continue;
    const lines = c.split("\n");
    const kept = lines.filter((l) => !l.includes("act-focus:260922-"));
    const removed = lines.length - kept.length;
    assert(removed >= 1, `${p} 命中数异常`);
    // 删除行后若留下连续空行+紧跟小节标题的空洞，压成单个空行
    const next = kept.join("\n").replace(/\n{3,}/g, "\n\n");
    write(p, next);
    report.cleaned.push(`${date} 删除 ${removed} 行污染`);
  }
}

// ---------- B. 8 月空壳标注 ----------
function annotateShells() {
  for (const d of AUG_SHELLS) {
    const p = path.join(DAILY_ROOT, "08", `2026-${d}.md`);
    const c = read(p);
    if (c.includes("本文件 2026-09-22 23:41 被插件批量重写致内容损毁")) {
      report.shells.push(`${d} 已标注，跳过`);
      continue;
    }
    assert(c.length < 1600, `${d} 不是预期的空壳（${c.length} 字节），人工核查`);
    const lines = c.split("\n");
    assert(lines[0] === "---", `${d} 无 frontmatter`);
    let close = -1;
    for (let i = 1; i < Math.min(lines.length, 20); i++) if (lines[i] === "---") { close = i; break; }
    assert(close > 0, `${d} frontmatter 未闭合`);
    const note = "<!-- [2026-09-23 标注] 本文件 2026-09-22 23:41 被插件批量重写致内容损毁，原文待从 Obsidian「文件恢复」快照找回；找回前请勿当作当日事实引用 -->";
    lines.splice(close + 1, 0, "", note);
    write(p, lines.join("\n"));
    report.shells.push(`${d} 已加损毁标注`);
  }
}

// ---------- C. 9-22 补账 ----------
function backfill0922() {
  const c = read(D0922);
  const L1 = "- [ ] 在IRS上跑通协同代码的工作流";
  const L2 = "- 在IRS上跑通协同代码的工作流 ⭐";
  const L3 = "- [ ] 在IRS上跑通协同代码，生成制品";
  assert(c.includes(L1 + "\n"), "9-22 过程区工作流块不存在（格式漂移，停）");
  assert(c.includes(L2 + "\n"), "9-22 计划区工作流行不存在（格式漂移，停）");
  assert(c.includes(L3 + "\n"), "9-22 过程区制品块不存在（格式漂移，停）");
  let next = c
    .replace(L1 + "\n", "- [x] ~~在IRS上跑通协同代码的工作流~~ ✅2026-09-22\n")
    .replace(L2 + "\n", "- ~~在IRS上跑通协同代码的工作流~~ ⭐ ✅2026-09-22\n");
  const done = [
    "确认归集的access_log采集二期停车数据正常，避免周涛问起来",
    "查看昨天和董于静沟通未成功归集表未归集原因，持续跟进，优化归集脚本",
    "打省数据局电话，明确接口对接时间",
    "拉取协同代码到本地",
    "解决 git 分支冲突",
    "触发 IRS 构建",
    "发数据格式邮件给张工",
    "跟进IRS审批（沟通到对接时间，截图存证）"
  ];
  const blocks = ["", "- [x] ~~在IRS上跑通协同代码的工作流~~ ✅2026-09-22", ...done.map((t) => `- [x] ~~${t}~~ ✅2026-09-22`), ""].join("\n");
  next = next.replace(L3 + "\n", L3 + "\n" + blocks);
  assert(next !== c, "9-22 补账未产生变化");
  write(D0922, next);
  report.backfill0922 = `工作流块+计划行标完成；补 ${done.length} 个已完成块（来自 W39 无源记录）`;
}

// ---------- D. W39 清理 ----------
function cleanW39() {
  const c = read(WEEKLY);
  const REMOVE_TEXTS = [
    "action:2026-09-21::定位网约车数据缺失原因并修复", // 同义重复（保留「找到修复方案」，有日报 daily-done 源）
    "action:2026-09-22::跑通协同代码制品的工作流", // 同义重复（保留与日报同文本的「在IRS上跑通协同代码的工作流」）
    "action:2026-09-22::跑通代码制品的工作流", // 同义重复
    "action:2026-09-22::跟进IRS审批，官网审批还在等市里的接口上架", // 日报未勾：假完成（任务仍开放）
    "action:2026-09-22::检查归集表qt_parking_analysis的数据是否同", // 日报未勾：保留 09-23 记录
    "action:2026-09-22::检查董老师说的未归集成功的其它数据库表（第三方巡检表、舆情热 ", // 日报未勾：保留 09-23 记录
    "action:2026-09-22::跟进目前进度，截图如下" // 子任务残迹；截图证据在本周细节
  ];
  const lines = c.split("\n");
  const kept = [];
  let removed = 0;
  for (const l of lines) {
    if (REMOVE_TEXTS.some((t) => l.includes(t))) { removed++; continue; }
    kept.push(l);
  }
  assert(removed === REMOVE_TEXTS.length, `W39 命中 ${removed} 行 ≠ 预期 ${REMOVE_TEXTS.length} 行（格式漂移，停）`);
  let next = kept.join("\n");
  // 本周细节区连续空行收敛 + 每日记录区内零散文备空行收敛
  next = next.replace(/\n{3,}/g, "\n\n");
  write(WEEKLY, next);
  report.w39 = `删除 ${removed} 条假记录/重复；连续空行收敛`;
}

// ---------- E. 对账 ----------
function reconcile() {
  const c = read(WEEKLY);
  const d21 = read(path.join(DAILY_ROOT, "09/2026-09-21.md"));
  const d22 = read(D0922);
  const dayFile = { "2026-09-21": d21, "2026-09-22": d22 };
  let ok = 0, pending = 0;
  for (const l of c.split("\n")) {
    const m = l.match(/<!-- action:(\d{4}-\d{2}-\d{2})::(.*?) -->\s*$/);
    if (!m || !/^\s*-/.test(l)) continue;
    const [, date, text] = m;
    const src = dayFile[date];
    if (!src) { report.reconcile.push(`[挂起] ${date} 无日报（自愈：${text.slice(0, 24)}）`); pending++; continue; }
    const t = text.trim();
    if (src.includes(t) || src.includes(t.replace(/~~/g, ""))) { ok++; continue; }
    // daily-done 旧锚点文本
    if (src.includes(t.slice(0, 20))) { ok++; continue; }
    report.reconcile.push(`[缺失] ${date} 日报无 ${t.slice(0, 30)}`);
  }
  report.reconcile.push(`—— 对账结果：${ok} 条有源，${pending} 条挂起待 9-23 自愈，缺失 ${report.reconcile.filter((r) => r.startsWith("[缺失]")).length} 条`);
}

try {
  cleanPollution();
  annotateShells();
  backfill0922();
  cleanW39();
  reconcile();
  console.log(`模式：${APPLY ? "APPLY（已写盘）" : "DRY-RUN（未写盘，加 --apply 执行）"}`);
  console.log(JSON.stringify(report, null, 2));
} catch (e) {
  console.error(e.message);
  console.error("已中止，未完成的写入不会继续。dry-run 复核后重跑。");
  process.exit(1);
}
