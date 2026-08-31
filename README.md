# 子言ACT工作台（Obsidian 插件）

ACT 工作台 + 闪念簿合一：Today 聚焦、Action / Card / Time 与快速闪念录入。

基于 [KivenBig/obsidian-act-console](https://github.com/KivenBig/obsidian-act-console) 与 [KivenBig/obsidian-act-capture](https://github.com/KivenBig/obsidian-act-capture) 合并定制，含 Windows CRLF 任务解析修复。

## 安装

### 手动安装

1. 下载 [最新 Release](https://github.com/hopewang123456/ACT_Notebook/releases/latest) 中的 `main.js`、`manifest.json`、`styles.css`
2. 复制到库目录：`<你的库>/.obsidian/plugins/ziyan-act-workbench/`
3. 在 Obsidian **设置 → 社区插件** 中启用「子言ACT工作台」
4. 重载 Obsidian

### 从本仓库克隆

```powershell
cd "你的库\.obsidian\plugins"
git clone https://github.com/hopewang123456/ACT_Notebook.git ziyan-act-workbench
```

然后在 Obsidian 中启用插件并重载。

## 插件内更新

设置 → 子言ACT工作台 → **更新** Tab → 检查更新 → 立即更新。

更新源为本仓库 GitHub Release，**不走 Obsidian 官方插件商城**。

## 开发 / 重建（在 Vault 内）

若你维护合并源码，在 Vault 中运行：

```powershell
python .obsidian/plugins/build-ziyan-act-workbench.py
node --check .obsidian/plugins/ziyan-act-workbench/main.js
```

构建脚本会同步 `main.js` / `manifest.json` / `styles.css` 到本仓库目录。

## 发布新版本

1. 修改功能后 bump `manifest.json` 的 `version`
2. 运行 `scripts/package-release.ps1` 生成 `dist/` 与 `checksums.json`
3. 在 GitHub 创建 Release（tag 与 version 一致，如 `1.0.1`）
4. 上传 `dist/` 中的 `main.js`、`manifest.json`、`styles.css`、`checksums.json`
5. 可选：更新根目录 `releases.json` 写更新说明

## 许可

MIT — 见 [LICENSE](LICENSE)。上游 ACT 插件版权归 KivenBig 所有。
