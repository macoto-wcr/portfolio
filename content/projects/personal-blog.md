---
title: 个人博客
summary: 用 Next.js App Router 搭建的个人博客：深蓝双栏布局、鼠标跟随光晕，文章由 Markdown 驱动。
tech: Next.js 16, React 19, TypeScript, Tailwind CSS, Markdown
period: 个人项目 · 2026
live: https://nextjs-learning-wcr3.vercel.app/
repo: https://github.com/macoto-wcr/nextjs-learning
cover: /covers/personal-blog.webp
order: 3
---

## 项目简介

一个用 Next.js App Router 搭建的个人博客。首页是深蓝双栏布局：左侧是名字、简介、导航和 GitHub，右侧是个人介绍和文章列表。文章存放在 markdown 文件里，新增一篇只需要添加一个 `.md` 文件。

## 我做了什么

- 用 App Router 组织首页、文章列表和文章详情；文章详情走 `app/blog/[slug]/page.tsx` 动态路由
- 首页做成左右双栏：左侧 sticky 个人信息与导航，右侧 About 文案和文章列表；移动端自动上下堆叠
- 文章列表加入鼠标跟随光晕：`onMouseMove` 把坐标写进 CSS 变量，再用 `radial-gradient` 渲染卡片高光
- 用 Node 的 `fs` 读取 `content/posts` 下的 markdown，解析 frontmatter，`marked` 渲染正文
- 用 `generateStaticParams` 预生成全部文章页，`generateMetadata` 输出每篇文章的标题和描述
- 用 `"use cache"` + `cacheLife("days")` 缓存文章数据，减少重复读文件
- 部署到 Vercel，推送 `main` 后自动构建

## 实现要点

**双栏布局**：桌面端左侧 `sticky` + `h-screen`，右侧内容滚动；移动端取消 sticky，两栏变成上下堆叠。

**文章光晕**：卡片的 `onMouseMove` 计算鼠标相对卡片的位置，写入 `--mouse-x` / `--mouse-y`，再用 `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), ...)` 渲染跟随光晕；悬停时同时改变背景、边框和阴影。

**Markdown 数据层**：`lib/posts.ts` 负责读文件、解析 frontmatter、调用 `marked`，页面只拿整理好的 `Post` / `PostDetail`，视图和数据层解耦。

**静态生成与 SEO**：`generateStaticParams` 在构建时列出全部 slug；`generateMetadata` 为每篇文章生成独立标题与描述。

## 技术栈

Next.js 16 · React 19 · TypeScript · Tailwind CSS · Markdown · Vercel
