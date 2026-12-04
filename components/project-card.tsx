import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects"; // @/ = 项目根目录，这里是根目录/lib/projects.ts

// ============================================================
// 项目卡片组件：把"一个项目"画成一张竖版卡片
//   封面图（16:10） + 标题 + 两行简介 + 技术标签 + 箭头
// 整张卡片是链接，点击进入 /projects/对应slug
//
// 注意：目前没有任何页面 import 它，属于备用零件。
// 以后要用时这样写：
//   import { ProjectCard } from "@/components/project-card";
//   <ProjectCard project={项目对象} />
// ============================================================

// { project }: { project: Project }
//   ↑ 从参数里解构出 project
//      ↑ TypeScript 类型标注：这个参数必须是 Project 类型
// Project 定义在 lib/projects.ts，包含 slug / title / summary / tech / cover 等字段
export function ProjectCard({ project }: { project: Project }) {
  // 整张卡片是链接：href 用模板字符串拼出 /projects/<slug>
  // group 是 Tailwind 的"分组"标记，子元素上的 group-hover: 会在整张卡片悬停时生效
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-xl hover:shadow-zinc-200/60"
    >
      {/* 封面区：父元素 relative + 图片 fill 才会填满这个 16:10 的框 */}
      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-100">
        {/* 有封面才渲染图片；cover 为空字符串时不显示 */}
        {project.cover ? (
          // fill：填满父容器（父元素必须有 relative）
          // unoptimized：跳过 Next 的图片优化，原样输出
          // sizes：告诉浏览器不同屏幕该下载多大的图
          <Image
            src={project.cover}
            alt={`${project.title} 项目封面`}
            fill
            unoptimized
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-base font-semibold text-zinc-900">
            {project.title}
          </h3>
          {/* 箭头：悬停整张卡片时右移并变靛蓝色 */}
          <span className="text-zinc-300 transition group-hover:translate-x-0.5 group-hover:text-indigo-500">
            →
          </span>
        </div>

        {/* line-clamp-2：最多显示两行，超出的部分用省略号 */}
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-zinc-600">
          {project.summary}
        </p>

        {/* 技术标签：slice(0, 4) 只取前 4 个；map 里的 key 是 React 列表渲染必需的 */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map((item) => (
            <span
              key={item}
              className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs text-zinc-600"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
