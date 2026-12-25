// 2026-09-23 把所有历史日报（2026-09-22 及更早）转为 v2 结构 + 清洗旧镜像
// 用法：node scripts/daily-to-v2.js              → dry-run
//       node scripts/daily-to-v2.js --apply     → 写盘（需 Obsidian 关闭）
//       DEBUG_BLOCKS=1 node scripts/daily-to-v2.js  → 打印块头判定过程
"use strict";
const fs = require("fs");
const path = require("path");

const APPLY = process.argv.includes("--apply");
const DAILY = "E:/Obsidian/Vaults/ACT/03-Time/34-Daily-日志/2026";
const SKIP_LOSS_NOTE = "[2026-09-23 标注] 本文件 2026-09-22 23:41 被插件批量重写致内容损毁";
const V2_ORDER = ["今日重点", "当日计划", "临时事项", "未解决的问题", "过程", "明日计划", "每日闪念", "今日总结", "今日创建的笔记"];

function isRealContent(line) {
  if (!line || !line.trim()) return false;
  if (/<!--[\s\S]*?-->/.test(line)) return false;
  if (/^\s*[-*]?\s*示例[：:]/.test(line)) return false;
  if (/^#{1,6}\s+/.test(line)) return false;
  if (/^\s*[-*]\s*(?:\[[ xX]\]\s*)?$/.test(line)) return false;
  return true;
}

function matchV2Title(title) {
  const t = title.trim();
  if (/^今日重点/.test(t)) return "今日重点";
  if (/^当日计划/.test(t)) return "当日计划";
  if (/^临时事项/.test(t)) return "临时事项";
  if (/^未解决的问题/.test(t)) return "未解决的问题";
  if (/^过程/.test(t)) return "过程";
  if (/^明日计划/.test(t)) return "明日计划";
  if (/^每日闪念/.test(t)) return "每日闪念";
  if (/^今日总结/.test(t)) return "今日总结";
  if (/^今日创建的笔记/.test(t)) return "今日创建的笔记";
  return null;
}

function emptySectionBody(key) {
  switch (key) {
    case "今日重点":
      return ["（当天必赢的 ≤3 件事；在计划区任务行尾敲一个 ⭐ 自动加入这里、删掉 ⭐ 自动移除，也可手写。本区只是指针，完成状态看过程区）", "", "- ", "", "---"];
    case "当日计划":
      return ["（今天的任务清单，分工作/学习/其它；纯列表即可，建报时自动播种进过程区。跨天没做完会 ⏭ 自动延续；放弃写 //取消；自然结束写 //闭环）", "", "### 工作", "", "- ", "", "### 学习", "", "- ", "", "### 其它", "", "- ", "", "---"];
    case "临时事项":
      return ["（计划外插入的任务，当场或短期处理；默认计入工作，行内加 #学习 / #其它 可改）", "", "- ", "", "---"];
    case "未解决的问题":
      return ["（卡点/待跟进；可选截止日期 ⏰2026-09-30；默认一直延续到解决，逾期标红置顶并带入次日）", "", "- "];
    case "过程":
      return ["（今天实际做了什么。勾选块头 checkbox = 完成：自动画删除线 + ✅ 并同步计划区与周报，块永久保留作账本；缩进一行 = 子任务/步骤；块下写 `> [HH:MM] 事实` = 过程与跟进记录；直接加 `- [ ] 新任务` 块，自动延续到明天。滚过夜的持续任务会自动排在下方「⏭ 持续跟进」区，当天新任务在上）", ""];
    case "明日计划":
      return ["（明天要做的；明早建日报时自动快照进「当日计划」）", "", "### 工作", "", "- ", "", "### 学习", "", "- ", "", "### 其它", "", "- "];
    case "每日闪念":
      return ["（随手记的灵感、想法、待整理）", "", "- "];
    case "今日总结":
      return ["（今天做成了什么、卡在哪里、明天第一件事——自由书写；完成清单看过程区已勾块与周报每日记录）", "", "- "];
    case "今日创建的笔记":
      return ["- [[ ]]"];
    default:
      return [""];
  }
}

function cleanProcessSection(processBody) {
  const lines = processBody.split("\n");
  const isGroupTitle = (l) => /^###\s*(进行中|延期|未解决|已完成|已发生)(\s*（\d+）)?\s*$/.test(l);
  const isBlockTitle = (l) => /^\*\*[^*]+\*\*/.test(l);
  const isCalloutHeader = (l) => /^\s*>\s*\[!\w+\][-+]?/.test(l);
  const isCalloutContent = (l) => /^\s*>/.test(l);
  const subRowRe = /^\s*(?:[-*]|\d+\.)\s+\[[ xX]\]\s*(.+?)(?:\s*<!--[\s\S]*?-->)?\s*$/;
  const extractTitle = (raw) => {
    let t = raw;
    t = t.replace(/[🟣🟡🟠🔴⚪🟢🚫✅]\s*/g, "");
    t = t.replace(/^[\[【][^】\]]+[\]】]\s*/, "");
    t = t.replace(/（来自\s*[^）]+）\s*$/, "");
    return t.trim();
  };
  const blockNameOf = (l) => {
    const m = l.match(/^\*\*([^*]+)\*\*/);
    return m ? extractTitle(m[1]) : null;
  };
  // 预收集所有任务名（用于识别块头是否是"镜像子任务"）
  const allTaskNames = new Set();
  for (const l of lines) {
    const m = l.match(subRowRe);
    if (m && m[1].trim()) allTaskNames.add(m[1].trim());
  }
  const blocks = [];
  let cur = null;
  let pendingSubs = [];
  let inCallout = false;
  const seenTasks = new Set();
  for (const line of lines) {
    if (isGroupTitle(line)) continue;
    if (isBlockTitle(line)) {
      const name = blockNameOf(line);
      if (!name) continue;
      const isChildMirror = allTaskNames.has(name);
      const alreadyInSubs = blocks.some((b) => b.subs.includes(name));
      if (isChildMirror || alreadyInSubs) { cur = null; continue; }
      cur = { name, subs: pendingSubs.slice() };
      pendingSubs = [];
      blocks.push(cur);
      inCallout = false;
      continue;
    }
    if (isCalloutHeader(line)) { inCallout = true; continue; }
    if (inCallout) {
      if (isCalloutContent(line)) continue;
      inCallout = false;
    }
    const sm = line.match(subRowRe);
    if (sm) {
      const task = sm[1].trim();
      if (cur && task === cur.name) continue;
      if (seenTasks.has(task)) continue; // v1.x 镜像冗余：同一任务第二次出现就丢
      seenTasks.add(task);
      if (cur) cur.subs.push(task);
      else pendingSubs.push(task);
    }
  }
  if (pendingSubs.length) {
    if (blocks.length) blocks[0].subs.push(...pendingSubs);
    else blocks.push({ name: null, subs: pendingSubs });
  }
  const out = [];
  for (const b of blocks) {
    if (b.name) {
      out.push(`- [ ] ${b.name}`);
      for (const s of b.subs) out.push(`  - [ ] ${s}`);
    } else {
      for (const s of b.subs) out.push(`- [ ] ${s}`);
    }
  }
  return out.join("\n");
}

function reorderToV2(content) {
  const lines = content.split("\n");
  let head = [];
  let i = 0;
  if (lines[0] === "---") {
    let end = -1;
    for (let j = 1; j < lines.length; j++) {
      if (lines[j] === "---") { end = j; break; }
    }
    if (end < 0) throw new Error("frontmatter 未闭合");
    head = lines.slice(0, end + 1);
    i = end + 1;
  }
  const sections = [];
  while (i < lines.length) {
    const m = lines[i].match(/^##\s+(.+?)\s*$/);
    if (m) {
      const title = m[1].trim();
      let end = lines.length;
      for (let j = i + 1; j < lines.length; j++) {
        if (/^##\s+/.test(lines[j])) { end = j; break; }
      }
      sections.push({ title, lines: lines.slice(i, end) });
      i = end;
    } else {
      i++;
    }
  }
  const has = {};
  for (const s of sections) {
    const key = matchV2Title(s.title);
    if (key && !has[key]) has[key] = s;
  }
  const presentOrder = sections.map((s) => matchV2Title(s.title)).filter(Boolean);
  const alreadyV2 = JSON.stringify(presentOrder) === JSON.stringify(V2_ORDER.filter((k) => has[k]));
  if (alreadyV2 && presentOrder.length === V2_ORDER.length) return { content, changed: false };

  const dropped = sections.filter((s) => /完成项/.test(s.title));
  const droppedTasks = [];
  for (const s of dropped) {
    for (const l of s.lines.slice(1)) {
      if (/^\s*[-*]\s+\[[xX]\]\s+.+✅/.test(l)) droppedTasks.push(l.replace(/\s+$/, ""));
    }
  }

  const out = [...head];
  for (const key of V2_ORDER) {
    out.push("", `## ${key}`, "");
    if (key === "过程") {
      const cleanedLines = has[key] ? cleanProcessSection(has[key].lines.slice(1).join("\n")) : "";
      if (cleanedLines.trim()) out.push(cleanedLines);
      if (droppedTasks.length) {
        out.push("", "<!-- 以下由 v1.x 完成项区合并（2026-09-23 转 v2） -->");
        for (const t of droppedTasks) out.push(t);
      }
      if (!cleanedLines.trim() && !droppedTasks.length) out.push(...emptySectionBody("过程"));
    } else if (has[key]) {
      out.push(...has[key].lines.slice(1));
    } else {
      out.push(...emptySectionBody(key));
    }
  }
  const next = out.join("\n").replace(/\n{3,}/g, "\n\n");
  return { content: next, changed: next !== content };
}

function walk(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const m of fs.readdirSync(dir)) {
    const p = path.join(dir, m);
    if (!fs.statSync(p).isDirectory()) continue;
    for (const f of fs.readdirSync(p)) {
      if (/^\d{4}-\d{2}-\d{2}\.md$/.test(f)) out.push(path.join(p, f));
    }
  }
  return out.sort();
}

function assert(cond, msg) { if (!cond) throw new Error("[脚本] " + msg); }

if (typeof module !== "undefined" && require.main !== module) {
  module.exports = { isRealContent, matchV2Title, emptySectionBody, cleanProcessSection, reorderToV2, V2_ORDER };
  return;
}

const report = { plan: [], skipped: [], errors: [] };
try {
  const files = walk(DAILY);
  for (const p of files) {
    const dateKey = (path.basename(p).match(/^(\d{4}-\d{2}-\d{2})/) || [])[1];
    if (!dateKey || dateKey >= "2026-09-23") { report.skipped.push(`${dateKey} 不在迁移范围`); continue; }
    const c = fs.readFileSync(p, "utf8");
    if (c.includes(SKIP_LOSS_NOTE)) { report.skipped.push(`${dateKey} 已标注损毁，跳过`); continue; }
    const { content: next, changed } = reorderToV2(c);
    const headOk = (c.startsWith("---") && next.startsWith("---")) || (!c.startsWith("---") && !next.startsWith("---"));
    assert(headOk, `${dateKey} frontmatter 完整性异常`);
    const beforeH2 = (c.match(/^##\s+(.+?)\s*$/gm) || []).map((l) => l.replace(/^##\s+/, "").trim());
    const afterH2 = (next.match(/^##\s+(.+?)\s*$/gm) || []).map((l) => l.replace(/^##\s+/, "").trim());
    for (const t of beforeH2) {
      if (/完成项/.test(t)) continue;
      assert(afterH2.includes(t), `${dateKey} H2 ${t} 丢失`);
    }
    assert(afterH2.length === 9, `${dateKey} H2 数 ${afterH2.length} ≠ 9`);
    const beforeBody = c.split("\n").filter(isRealContent);
    const afterBody = next.split("\n").filter(isRealContent);
    const taskRe = /^[\s]*[-*]\s+(?:\[[ xX]\]\s+)?(.+?)(?:\s*<!--[\s\S]*?-->)?$/;
    const tasksOf = (arr) => {
      const s = new Set();
      for (const l of arr) {
        const m = l.match(taskRe);
        if (m && m[1].trim()) s.add(m[1].trim().replace(/\s+/g, " "));
      }
      return s;
    };
    const beforeTasks = tasksOf(beforeBody);
    const afterTasks = tasksOf(afterBody);
    for (const t of beforeTasks) {
      const cleaned = t.replace(/^\[?[🟣🟡🟠🔴⚪🟢🚫✅]\]?\s*/, "").replace(/^[^【】\[\]]+[\[【][^】\]]+[\]】]\s*/, "").trim();
      const cmp = cleaned || t;
      const stripped = cmp.replace(/（来自\s*[^）]+）/g, "").trim();
      assert(afterTasks.has(cmp) || afterTasks.has(stripped), `${dateKey} 任务行 "${cmp.slice(0, 40)}..." 在转换后丢失`);
    }
    if (changed) {
      if (APPLY) fs.writeFileSync(p, next, "utf8");
      report.plan.push(`${dateKey}: ${(c.length / 1024).toFixed(1)}KB → ${(next.length / 1024).toFixed(1)}KB`);
    } else {
      report.skipped.push(`${dateKey} 已是 v2 结构`);
    }
  }
  console.log(`模式：${APPLY ? "APPLY（已写盘）" : "DRY-RUN（加 --apply 执行）"}`);
  console.log(`计划变更：${report.plan.length} 份`);
  for (const l of report.plan) console.log("  " + l);
  console.log(`跳过：${report.skipped.length} 份`);
  for (const l of report.skipped) console.log("  " + l);
} catch (e) {
  console.error(e.message);
  console.error("已中止，未完成的写入不会继续。");
  process.exit(1);
}
