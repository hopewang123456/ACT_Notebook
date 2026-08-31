# 上传指南

本地仓库已就绪：`E:\Obsidian\ACT_Notebook`（已 git commit）。

## 第一步：在 GitHub 创建空仓库

1. 打开 https://github.com/new
2. Owner：`hopewang123456`
3. Repository name：`ACT_Notebook`
4. **Public**
5. **不要**勾选 Add README / .gitignore / license（本地已有）
6. 点击 **Create repository**

## 第二步：推送代码

在 PowerShell 中执行：

```powershell
cd E:\Obsidian\ACT_Notebook
git branch -M main
git remote add origin https://github.com/hopewang123456/ACT_Notebook.git
git push -u origin main
```

若远程已有 README 导致冲突，改用：

```powershell
git pull origin main --rebase
git push -u origin main
```

## 第三步：创建首个 Release（插件内更新依赖此步）

1. 打开 https://github.com/hopewang123456/ACT_Notebook/releases/new
2. **Choose a tag**：输入 `1.0.0`，选「Create new tag on publish」
3. **Release title**：`v1.0.0`
4. 在 **Attach binaries** 上传 `dist/` 目录下 4 个文件：
   - `main.js`
   - `manifest.json`
   - `styles.css`
   - `checksums.json`
5. 发布 **Publish release**

若尚未生成 `dist/`，先运行：

```powershell
powershell -File E:\Obsidian\ACT_Notebook\scripts\package-release.ps1
```

## 第四步：在 Obsidian 验证自更新

1. 重载 Obsidian
2. **设置 → 子言ACT工作台 → 更新** → 检查更新
3. 应显示「已是最新版本」（本地已是 1.0.0 且 Release 也是 1.0.0）

下次发版：改 `manifest.json` 的 `version` → 重新打包 → 新建 Release → 插件内检查更新。

## 仓库地址

https://github.com/hopewang123456/ACT_Notebook
