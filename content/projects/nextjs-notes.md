---
title: Next.js 学习笔记站
summary: 基于 App Router 的多页面站点，文章由 markdown 文件驱动，构建时生成静态页面。
tech: Next.js 16, React 19, App Router, marked, Tailwind CSS
period: 个人项目 · 2026
live: https://nextjs-learning-wcr3.vercel.app/
repo: https://github.com/macoto-wcr/nextjs-learning
cover: /covers/nextjs-notes.webp
order: 3
---

## 项目简介

一个用 Next.js App Router 搭建的多页面站点，包含首页、文章列表、文章详情、关于和联系五个页面。文章内容存放在 markdown 文件里，构建时自动生成对应的静态页面。

## 我做了什么

- 使用 App Router 组织页面结构，把导航和页脚放进根布局，所有页面共用
- 用 Node 的 `fs` 读取 `content/posts` 下的 markdown 文件，自己解析 frontmatter，并用 `marked` 转成 HTML
- 通过 `generateStaticParams` 在构建时生成全部文章页面，每页用 `generateMetadata` 输出独立的标题和描述
- 用 `notFound()` 处理不存在的文章，返回统一的 404 页面

## 难点与解决

**frontmatter 解析**：markdown 开头 `---` 里的元信息不能直接交给渲染器，否则会变成正文。先单独解析出标题、日期、标签，再把剩余部分交给 `marked`，列表页只读元信息，详情页才读正文。

**动态路由参数**：Next.js 16 里 `params` 是一个 Promise，页面组件必须写成 `async` 并用 `await params` 取值，否则拿不到 slug。

**静态生成**：在 `generateStaticParams` 里返回全部 slug，构建时就把每篇文章提前生成成 HTML，访问时不需要再读文件。

## 技术栈

Next.js 16 · React 19 · App Router · marked · Tailwind CSS
