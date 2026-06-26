# 部署到 GitHub Pages

## 一次性设置

### 方案 A：用户级 Pages（推荐）

仓库名必须是 `apodex.github.io`。

1. 在 GitHub 新建仓库 `apodex.github.io`
2. 把 `site/` 里的所有内容 push 到这个仓库的 `main` 分支
3. 在仓库 **Settings → Pages**：
   - Source 选 **GitHub Actions**
4. 等 1-2 分钟，第一次 workflow 跑完后会自动部署

访问 `https://apodex.github.io` 即可。

### 方案 B：项目级 Pages

仓库名可以是任意（如 `my-garden`）。

1. 在 GitHub 新建仓库
2. 修改 `astro.config.mjs`：
   ```js
   const SITE_URL = 'https://<你的用户名>.github.io/<仓库名>';
   // ...
   base: '/<仓库名>',
   ```
3. push 后 GitHub Actions 会自动部署

访问 `https://<你的用户名>.github.io/<仓库名>`。

## 绑定自定义域名（apodex.com）

1. 在域名注册商处，把 `apodex.com` 的 CNAME 指向 `<你的用户名>.github.io`
2. 在仓库 **Settings → Pages → Custom domain** 填 `apodex.com`
3. 勾选 **Enforce HTTPS**

`astro.config.mjs` 里的 `site: 'https://apodex.com'` 已经设好，无需再改。

## 日常使用

- **写新内容**：在 `src/content/<集合>/` 下新建 `.md` 文件，提交即可
- **本地预览**：`npm run dev`
- **部署**：push 到 `main` 后 GitHub Actions 自动构建并发布

## 故障排查

如果 GitHub Actions 失败：

1. 看 Actions 日志
2. 本地跑 `npm run build` 验证
3. 检查 `astro.config.mjs` 的 `base` 是否与仓库名一致