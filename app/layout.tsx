import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";

// metadata：Next 约定的导出，内容会写进浏览器标签和搜索结果，不会显示在页面上
// title 写成对象时：
//   default  = 本层（layout 自己）的标题，比如首页显示 "吴诚睿 | 前端开发"
//   template = 只作用于子页面，%s 会被子页面 metadata 里的 title 替换
//              例：/projects/admin-dashboard 返回 title:"后台管理系统" → 标签显示 "后台管理系统 | 吴诚睿"
// 注意：%s 只接收子页面的 metadata.title，不读页面正文里的 h1 / h2
export const metadata: Metadata = {
  title: {
    default: "吴诚睿 | 前端开发",
    template: "%s | 吴诚睿",
  },
  description:
    "吴诚睿的个人作品集。长江大学计算机科学与技术专业，React / Next.js 方向前端开发。",
};

// children 是 Next 自动传进来的"当前网址对应的页面"：
//   访问 /resume 时，children 就是 app/resume/page.tsx 的内容
//   访问 /projects 时，children 就换成 app/projects/page.tsx 的内容
// 类型 ReactNode 表示"任何能显示的东西"（文字、标签、组件都可以）
// 下面 <main>{children}</main> 就是把这部分内容塞进外壳的洞里
export default function RootLayout({
  children, // 从 props 里解构出 children，等价于 props.children
}: {
  children: ReactNode; // TypeScript 类型标注：children 是一个 ReactNode
}) {
  return (
    <html lang="zh-CN" className="h-full">
      <body className="flex min-h-full flex-col">
        <header className="sticky top-0 z-40 border-b border-zinc-200/60 bg-[#fbfbfd]/80 backdrop-blur-xl">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
            <Link
              href="/"
              className="flex items-center gap-2.5 text-[17px] font-semibold tracking-[-0.022em] text-[#1d1d1f] transition-opacity duration-200 hover:opacity-60"
            >
              <span
                aria-hidden="true"
                className="h-7 w-7 rounded-full bg-orange-500 shadow-sm shadow-orange-500/30"
              />
              Eric Wu
            </Link>

            <nav className="flex items-center gap-1 text-sm">
              <Link
                href="/"
                className="rounded-full px-3 py-1.5 text-zinc-600 transition hover:bg-zinc-200/60 hover:text-zinc-900"
              >
                首页
              </Link>
              <Link
                href="/projects"
                className="rounded-full px-3 py-1.5 text-zinc-600 transition hover:bg-zinc-200/60 hover:text-zinc-900"
              >
                项目
              </Link>
              <Link
                href="/resume"
                className="rounded-full px-3 py-1.5 text-zinc-600 transition hover:bg-zinc-200/60 hover:text-zinc-900"
              >
                简历
              </Link>
              <a
                href="https://github.com/macoto-wcr"
                target="_blank"
                rel="noreferrer"
                className="ml-1 hidden rounded-full border border-[#004170] bg-[#004170] px-3 py-1.5 text-white transition hover:border-[#00345a] hover:bg-[#00345a] hover:text-white sm:inline-block"
              >
                GitHub ↗
              </a>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-zinc-200">
          <div className="mx-auto max-w-7xl px-6 py-8 text-center text-sm text-zinc-500">
            © 2026 吴诚睿 · 用 Next.js 搭建
          </div>
        </footer>
      </body>
    </html>
  );
}
