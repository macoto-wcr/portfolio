---
title: 电影收藏
summary: 电影收藏与检索应用，包含电影列表、详情页、收藏管理与 404 页面，支持桌面与移动端。
tech: React 19, React Router 7, Vite, localStorage
period: 个人项目 · 2026
live: https://movie-collection-vite.vercel.app/
repo: https://github.com/macoto-wcr/movie-collection-vite
cover: /covers/movie-home.webp
order: 2
---

## 项目简介

电影收藏与检索应用，包含电影列表、详情页、收藏管理与 404 页面。收藏数据保存在浏览器本地，刷新页面不会丢失，布局兼容桌面与移动端。

## 我做了什么

- 使用 React Router 组织多页面路由，采用 HashRouter 适配静态托管，刷新子页面不会 404
- 收藏数据持久化到 localStorage，刷新后保留；使用受控组件完成搜索与筛选交互
- 使用原生 CSS Flex / Grid 与媒体查询完成响应式布局，兼容桌面与移动端

## 难点与解决

**静态托管的刷新 404**：使用 History 路由时，直接访问 `/movie/123` 这类子路径，静态服务器找不到对应文件，刷新就会 404。改用 HashRouter，把路径放在 `#` 后面，刷新和分享链接都不会再丢页面。

**收藏状态持久化**：把收藏的电影 id 存进 localStorage，应用启动时读取并还原；增删收藏时同步写回，保证刷新之后收藏还在。

**响应式布局**：用 Flex / Grid 搭页面骨架，再通过媒体查询在不同宽度下调整列数和间距，而不是给每个尺寸单独写一套样式。

## 技术栈

React 19 · React Router 7 · Vite · 原生 CSS · localStorage
