import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "简历",
  description: "吴诚睿的前端开发实习简历：教育背景、专业技能与项目经历。",
};

// 苹果风格卡片：大圆角、半透明白、柔和阴影
const cardClass =
  "rounded-[26px] border border-black/[0.06] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_18px_40px_-24px_rgba(0,0,0,0.18)]";

const cardHoverClass =
  "transition-transform duration-300 ease-out hover:-translate-y-0.5";

const skillGroups = [
  {
    label: "前端基础",
    value:
      "HTML5 / CSS3（Flex、Grid、响应式）、JavaScript（ES6+、异步）、TypeScript 基础",
  },
  {
    label: "React / Next.js",
    value:
      "函数组件与常用 Hooks、受控表单、React Router 路由与守卫；了解 App Router、服务端组件、动态路由与 Metadata SEO",
  },
  {
    label: "工程化",
    value: "Vite / Next.js 构建、npm、Git / GitHub、Chrome DevTools 定位问题",
  },
  {
    label: "其他",
    value:
      "HTTP 基础、localStorage 与 Markdown 内容驱动；能阅读英文文档并独立解决问题",
  },
];

const projectItems = [
  {
    title: "后台管理系统",
    slug: "admin-dashboard",
    stack: "React 19 · React Router 7 · Vite · 原生 CSS",
    bullets: [
      "独立完成登录态管理、路由守卫、侧边栏布局与用户管理模块",
      "抽象独立数据层解耦接口调用，处理分页边界与请求竞态",
    ],
  },
  {
    title: "电影收藏",
    slug: "movie-collection",
    stack: "React 19 · React Router 7 · Vite · localStorage",
    bullets: [
      "使用 HashRouter 适配静态托管，刷新子页面不会 404",
      "收藏数据持久化到 localStorage，原生 CSS 完成响应式布局",
    ],
  },
  {
    title: "个人博客",
    slug: "personal-blog",
    stack: "Next.js 16 · React 19 · TypeScript · Tailwind CSS · Markdown",
    bullets: [
      "深蓝双栏布局：左侧 sticky 个人信息与导航，右侧 About 与文章列表，移动端自动堆叠",
      "文章列表加入鼠标跟随光晕，Markdown 驱动内容，静态生成全部文章页",
    ],
  },
];

export default function ResumePage() {
  return (
    <div className="relative isolate">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-0 -z-10 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl"
      />

      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
        {/* 头部 */}
      <div className="flex flex-col gap-6 border-b border-zinc-200 pb-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-orange-500">RESUME</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900">
            吴诚睿
          </h1>
          <p className="mt-2 text-base text-zinc-600">
            前端开发实习生 · 2028 届 · 武汉
          </p>
          <p className="mt-1 text-sm text-zinc-500">
            长江大学 · 计算机科学与技术 · 本科
          </p>
        </div>

        <a
          href="/resume.pdf"
          download
          className="inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-[#004170] px-6 text-sm font-medium text-white transition hover:bg-[#00345a]"
        >
          下载 PDF 简历 ↓
        </a>
      </div>

      {/* 教育经历 */}
      <section className="mt-10">
        <h2 className="text-lg font-semibold tracking-tight text-zinc-900">
          教育经历
        </h2>

        <div className={`mt-4 ${cardClass} p-6 sm:p-7`}>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-semibold text-zinc-900">
              长江大学 · 计算机科学与技术
            </p>
            <p className="text-sm text-zinc-500">2024.09 — 2028.06</p>
          </div>
          <p className="mt-2 text-sm text-zinc-600">
            GPA 3.7 / 5.0 · 专业排名前 20%
          </p>
          <p className="mt-1 text-sm leading-7 text-zinc-600">
            主修课程：数据结构、计算机网络、数据库原理、Web 前端开发
          </p>
          <p className="mt-1 text-sm text-zinc-600">
            证书：CET-6 579 · CET-4 614
          </p>
        </div>
      </section>

      {/* 专业技能 */}
      <section className="mt-10">
        <h2 className="text-lg font-semibold tracking-tight text-zinc-900">
          专业技能
        </h2>

        <div
          className={`mt-4 divide-y divide-black/[0.06] overflow-hidden ${cardClass}`}
        >
          {skillGroups.map((group) => (
            <div
              key={group.label}
              className="flex flex-col gap-1 p-5 transition hover:bg-zinc-50/70 sm:flex-row sm:gap-6 sm:p-6"
            >
              <p className="w-24 shrink-0 text-sm font-medium text-zinc-900">
                {group.label}
              </p>
              <p className="text-sm leading-7 text-zinc-600">{group.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 项目经历 */}
      <section className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold tracking-tight text-zinc-900">
            项目经历
          </h2>
          <Link
            href="/projects"
            className="text-sm font-medium text-zinc-900 transition hover:text-orange-600"
          >
            查看详情 →
          </Link>
        </div>

        <div className="mt-4 space-y-4">
          {projectItems.map((project) => (
            <div
              key={project.slug}
              className={`${cardClass} ${cardHoverClass} p-6 sm:p-7`}
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <Link
                  href={`/projects/${project.slug}`}
                  className="font-semibold text-zinc-900 transition hover:text-indigo-600"
                >
                  {project.title}
                </Link>
                <p className="text-xs text-zinc-500">{project.stack}</p>
              </div>

              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-7 text-zinc-600">
                {project.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 联系方式 */}
      <section className="mt-10">
        <h2 className="text-lg font-semibold tracking-tight text-zinc-900">
          联系方式
        </h2>

        <div
          className={`mt-4 flex flex-wrap gap-x-8 gap-y-3 ${cardClass} p-6 text-sm sm:p-7`}
        >
          <p className="text-zinc-600">邮箱：1336530171@qq.com</p>
          <a
            href="https://github.com/macoto-wcr"
            target="_blank"
            rel="noreferrer"
            className="text-zinc-600 transition hover:text-indigo-600"
          >
            GitHub：github.com/macoto-wcr ↗
          </a>
          <p className="text-zinc-600">所在地：武汉</p>
        </div>
      </section>
      </div>
    </div>
  );
}
