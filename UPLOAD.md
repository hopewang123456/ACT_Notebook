# 上传指南

**仓库根目录即本插件文件夹**（不是单独的 `ACT_Notebook` 目录）。

## 第一步：在 GitHub 创建空仓库

1. https://github.com/new
2. Repository name：`ACT_Notebook`
3. **Public**，不勾选 README / .gitignore / license
4. **Create repository**

## 第二步：首次推送

```powershell
cd E:\Obsidian\Vaults\.obsidian\plugins\ziyan-act-workbench
git branch -M main
git remote add origin https://github.com/hopewang123456/ACT_Notebook.git
git push -u origin main
```

## 第三步：创建 Release

```powershell
powershell -File scripts/package-release.ps1
```

1. https://github.com/hopewang123456/ACT_Notebook/releases/new
2. Tag：`1.0.0`
3. 上传 `dist/` 内：`main.js`、`manifest.json`、`styles.css`、`checksums.json`
4. **Publish release**

## 日常发版

1. 改 `manifest.json` 的 `version`
2. `git add -A && git commit && git push`
3. `powershell -File scripts/package-release.ps1`
4. GitHub 新建 Release 并上传 `dist/` 文件

## 说明

- `data.json` 含个人路径与配置，已 `.gitignore`，不会推上去。
- Vault 父仓库也忽略了本目录，避免与插件 Git 冲突。
