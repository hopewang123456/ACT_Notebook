# 子言ACT工作台（Obsidian 插件）

ACT 工作台 + 闪念簿合一：Today 聚焦、Action / Card / Time 与快速闪念录入。

基于 [KivenBig/obsidian-act-console](https://github.com/KivenBig/obsidian-act-console) 与 [KivenBig/obsidian-act-capture](https://github.com/KivenBig/obsidian-act-capture) 合并定制，含 Windows CRLF 任务解析修复。

GitHub：https://github.com/hopewang123456/ACT_Notebook

## 本目录即插件安装目录

```
<Vault>/.obsidian/plugins/ziyan-act-workbench/
```

`data.json` 为本地配置，**不入库**（已在 `.gitignore`）。

## 启用

1. 关闭旧插件 ACT 工作台 / ACT 闪念簿
2. Obsidian **设置 → 社区插件** 启用「子言ACT工作台」
3. 重载 Obsidian

## 重建（在 Vault 根目录）

```powershell
python .obsidian/plugins/build-ziyan-act-workbench.py
node --check .obsidian/plugins/ziyan-act-workbench/main.js
```

## 推送到 GitHub

```powershell
cd E:\Obsidian\Vaults\.obsidian\plugins\ziyan-act-workbench
git add -A
git commit -m "your message"
git push
```

## 发布 Release

```powershell
powershell -File scripts/package-release.ps1
```

将 `dist/` 下 4 个文件上传到 GitHub Release。详见 [UPLOAD.md](UPLOAD.md)。

## 插件内更新

**设置 → 子言ACT工作台 → 更新** → 检查更新 → 立即更新（拉本仓库 Release，不走 Obsidian 商城）。
