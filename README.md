# 吴诚睿 · 前端作品集

> 长江大学 · 计算机科学与技术 · React / Next.js 方向

**在线预览：** https://portfolio-phi-ashy-ldqvfr445w.vercel.app/

用 Next.js App Router 搭建的个人作品集，包含首页、项目列表、项目详情、简历和 404 页面。项目内容由 markdown 文件驱动，新增项目只需要添加一个 `.md` 文件，无需改动路由代码。

## 页面

| 路径 | 内容 |
| --- | --- |
| `/` | 自我介绍、技能标签、爱好图片卡片 |
| `/projects` | 项目列表（封面、简介、技术栈） |
| `/projects/[slug]` | 项目详情（正文由 markdown 渲染，附在线预览 / 源码入口） |
| `/resume` | 简历：教育背景、专业技能、项目经历，支持下载 PDF |
| 其他 | 自定义 404 页面 |

## 项目展示

| 后台管理系统 | 电影收藏 | Next.js 学习笔记站 |
| --- | --- | --- |
| <img src="public/covers/admin-login.webp" width="220" /> | <img src="public/covers/movie-home.webp" width="220" /> | <img src="public/covers/nextjs-notes.webp" width="220" /> |
| [在线预览](https://admin-dashboard-react-rust.vercel.app/) · [源码](https://github.com/macoto-wcr/admin-dashboard-react) | [在线预览](https://movie-collection-vite.vercel.app/) · [源码](https://github.com/macoto-wcr/movie-collection-vite) | [在线预览](https://nextjs-learning-wcr3.vercel.app/) · [源码](https://github.com/macoto-wcr/nextjs-learning) |

## 技术栈

- **框架**：Next.js 16（App Router / Turbopack）
- **UI**：React 19 + TypeScript
- **样式**：Tailwind CSS 4
- **内容**：marked（markdown → HTML），自定义 frontmatter 解析
- **部署**：Vercel

## 本地运行

```bash
npm install
npm run dev
```

打开 http://localhost:3000

生产构建：

```bash
npm run build
npm start
```

## 目录结构

```
app/
├─ layout.tsx              # 全站导航、页脚
├─ page.tsx                # 首页
├─ projects/
│  ├─ page.tsx             # 项目列表
│  └─ [slug]/page.tsx      # 项目详情（动态路由）
├─ resume/page.tsx         # 简历
└─ not-found.tsx           # 404
components/                # 复用组件
content/projects/          # 每个项目一个 markdown 文件
lib/projects.ts            # 读取、解析项目数据
public/covers/             # 项目封面图
public/hobbies/            # 首页爱好配图
public/resume.pdf          # 简历 PDF
```

## 新增一个项目

1. 在 `content/projects/` 下新建 `项目名.md`
2. 写入 frontmatter 与正文：

```markdown
---
title: 项目名
summary: 一句话介绍
tech: React, TypeScript, Vite
period: 个人项目 · 2026
live: https://项目地址
repo: https://github.com/...
cover: /covers/封面.webp
order: 4
---

## 项目简介
...

## 我做了什么
...
```

3. 把封面图放进 `public/covers/`
4. 刷新页面，列表和详情页自动出现；`order` 越小越靠前

## 实现要点

- **文件路由**：`app/` 下的文件夹即网址，`page.tsx` 是页面，`layout.tsx` 是全站外壳
- **动态路由**：`app/projects/[slug]/page.tsx` 匹配 `/projects/任意名称`，通过 `await params` 拿到 `slug`
- **静态生成**：`generateStaticParams()` 在构建时列出全部项目，预生成静态页面
- **独立 SEO**：每个详情页通过 `generateMetadata()` 输出自己的标题与描述，根布局用 `title.template` 统一追加站点名
- **内容驱动**：`lib/projects.ts` 用 Node 的 `fs` 读取 markdown，解析 frontmatter，并用 `marked` 转成 HTML
- **缓存**：`"use cache"` + `cacheLife("days")`，项目内容一天更新一次
- **响应式**：Tailwind 的 `sm:` / `md:` 断点，移动端单列、桌面端多列

## 部署

推送到 `main` 分支后，Vercel 自动构建并部署。

## 联系

- 邮箱：1336530171@qq.com
- GitHub：[macoto-wcr](https://github.com/macoto-wcr)
