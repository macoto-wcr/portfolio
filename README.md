# 吴诚睿 · 个人作品集

用 Next.js App Router 搭建的个人作品集，包含首页、项目列表、项目详情和简历页。

## 技术栈

- Next.js 16（App Router）
- React 19 + TypeScript
- Tailwind CSS 4
- marked（把 markdown 转成 HTML）

## 本地运行

```bash
npm install
npm run dev
```

打开 http://localhost:3000

## 目录结构

```
app/
├─ layout.tsx            # 全站导航和页脚
├─ page.tsx              # 首页
├─ projects/
│  ├─ page.tsx           # 项目列表
│  └─ [slug]/page.tsx    # 项目详情
└─ resume/page.tsx       # 简历
content/projects/        # 每个项目一个 markdown 文件
lib/projects.ts          # 读取并解析项目文件
components/              # 复用组件
public/covers/           # 项目封面图
public/resume.pdf        # 简历 PDF
```

## 添加一个新项目

1. 在 `content/projects/` 新建 `项目名.md`
2. 按下面的格式写开头：

```markdown
---
title: 项目名
summary: 一句话介绍
tech: React, TypeScript, Vite
period: 个人项目 · 2026
live: https://项目地址
repo: https://github.com/...
cover: /covers/封面.svg
order: 4
---

## 项目简介
...

## 我做了什么
...
```

3. 把封面图放进 `public/covers/`
4. 刷新页面，列表和详情页会自动出现
