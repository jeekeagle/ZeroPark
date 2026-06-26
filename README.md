# Apodex · 个人数字园

这是「apodex.com」站点的源代码。一个承载多种生活面向的个人数字园：

- 📚 `/reading` — 书单
- 🎬 `/films` — 电影单
- 🛠️ `/projects` — 项目集
- 📓 `/journal` — 工作日志
- ✍️ `/blog` — 博客
- 🌸 `/daughter` — 女儿的成长记录

## 技术栈

- **Astro 5** — 静态站点生成器
- **MDX** — 支持 JSX 的 Markdown
- **内容集合（Content Collections）** — 类型安全的内容管理
- **GitHub Pages + Actions** — 自动部署

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器（默认 http://localhost:4321）
npm run dev

# 构建静态站点（输出到 ./dist）
npm run build

# 本地预览构建结果
npm run preview
```

## 添加内容

**所有内容都是 Markdown 文件**，存放在 `src/content/` 下对应集合的目录里。

例如添加一本书：

```bash
# 创建文件 src/content/books/<slug>.md
---
title: 《人类简史》
author: 尤瓦尔·赫拉利
status: read
rating: 5
date: 2024-03-15
tags: [历史, 思考]
cover: /images/books/sapiens.jpg
---

## 我的笔记

读完之后最震撼的是「认知革命」这一章……
```

每个集合的 schema 在 `src/content/config.ts` 定义。

## 目录结构

```
src/
├── content/        # 所有内容（Markdown / MDX）
│   ├── config.ts   # 内容集合 schema（统一数据模型）
│   ├── posts/      # 博客
│   ├── books/      # 书单
│   ├── films/      # 电影
│   ├── projects/   # 项目
│   ├── logs/       # 工作日志
│   └── daughter/   # 女儿成长记录
├── components/     # 复用组件
├── layouts/        # 布局
├── pages/          # 路由
└── styles/         # 全局样式
```

## 部署

推送到 `main` 分支，GitHub Actions 会自动构建并部署到 GitHub Pages。