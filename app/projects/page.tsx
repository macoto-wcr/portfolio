import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
// @ 是 tsconfig.json 里配的路径别名："@/*": ["./*"]，即 @/ = 项目根目录
// 所以 "@/lib/projects" = 项目根目录/lib/projects.ts（.ts 后缀可省略，等价于 ../../lib/projects）
// { getAllProjects } 带大括号 = 按名字取具名导出，对应 lib/projects.ts 里的 export function getAllProjects
import { getAllProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "项目",
  description: "吴诚睿的前端项目：后台管理系统、电影收藏、Next.js 学习笔记站。",
};

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <div className="relative isolate mx-auto max-w-7xl px-6 py-16 sm:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-0 -z-10 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl"
      />

      <p className="text-sm font-medium text-orange-500">PROJECTS</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
        项目
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-8 text-zinc-600">
        从后台系统到工具站，三个项目都已经上线。每个项目都记录了做了什么、
        遇到什么问题，以及最后是怎么解决的。
      </p>

      <div className="mt-12 flex flex-col gap-8">
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group flex flex-col gap-6 rounded-[28px] border border-zinc-200 bg-white p-4 transition duration-500 ease-out hover:-translate-y-1 hover:border-zinc-300 hover:shadow-xl hover:shadow-zinc-200/60 sm:flex-row sm:items-center sm:p-5"
          >
            {/* 左边：项目截图 */}
            <div className="relative aspect-[9/5] w-full shrink-0 overflow-hidden rounded-[20px] bg-zinc-100 sm:w-[46%]">
              {project.cover ? (
                <Image
                  src={project.cover}
                  alt={`${project.title} 项目截图`}
                  fill
                  unoptimized
                  sizes="(min-width: 640px) 46vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.03]"
                />
              ) : null}
            </div>

            {/* 右边：名称、简介、技术栈 */}
            <div className="flex flex-1 flex-col px-1 pb-1 sm:px-4 sm:py-2">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">
                {project.title}
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-zinc-600">
                {project.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs text-zinc-600"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <p className="mt-6 text-sm font-medium text-zinc-900 transition group-hover:text-orange-600">
                查看详情 →
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
