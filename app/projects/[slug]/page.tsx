// Metadata：TypeScript 类型，用来检查 generateMetadata 的返回值
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
// notFound：主动触发 404（Next 会渲染最近的 not-found.tsx）
import { notFound } from "next/navigation";
// 数据层：getAllProjects 读全部项目，getProject 读单个项目
import { getAllProjects, getProject } from "@/lib/projects";

// 本文件里两个函数共用的 props 类型
//
// params 不是你定义的：Next 解析网址后，把它作为 props 传给页面组件。
// 访问 /projects/movie-collection 时，Next 传入：
//   { params: Promise<{ slug: "movie-collection" }> }
// 值的来源是网址里的动态段 [slug]，文件夹叫 [id] 的话这里就是 id。
// 名字 params 是 Next 的规定，不能改名；Next 15/16 起它是 Promise，必须先 await。
type Props = {
  params: Promise<{ slug: string }>;
};

// generateStaticParams 是 Next 的约定函数名（名字必须精确）：
// 构建时执行一次，返回的每一项对应一个要预生成的页面
// 这里读全部项目，告诉 Next："这几个 slug 都提前生成静态 HTML"
export async function generateStaticParams() {
  const projects = await getAllProjects();
  // 变成 [{ slug: "admin-dashboard" }, { slug: "movie-collection" }, ...]
  return projects.map((project) => ({ slug: project.slug }));
}

// generateMetadata 也是约定函数名：为当前页面生成 SEO 信息
// 返回的对象会变成浏览器标签标题和搜索结果描述
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; // 先 await 拿到 slug
  const project = await getProject(slug);

  // 项目不存在时给个兜底标题（页面本身随后会触发 404）
  if (!project) return { title: "项目不存在" };

  return {
    title: project.title, // 例如 "电影收藏"，再被 layout 模板拼成 "电影收藏 | 吴诚睿"
    description: project.summary, // 搜索结果里的那行描述
  };
}

// 默认导出 = 页面组件本身（函数名叫什么都可以）
// async：里面要 await 读数据；这是服务端组件，代码不会发到浏览器
//
// Next 渲染这个页面时会调用本函数，并传入 { params }（就是上面 Props 描述的那个对象）：
//   params 是 Promise 包着的路由参数，await 之后得到 { slug: "movie-collection" }
//   如果不 await 直接读 params.slug，拿到的是 undefined
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params; // /projects/movie-collection → slug = "movie-collection"
  const project = await getProject(slug);

  // 没找到 → 主动抛 404，渲染 app/not-found.tsx
  // notFound() 的返回类型是 never，所以这行之后 TS 知道 project 一定不是 null
  if (!project) notFound();

  return (
    <div className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
      <Link
        href="/projects"
        className="inline-flex h-9 items-center rounded-full border border-zinc-200 bg-white px-4 text-sm text-zinc-600 transition hover:border-zinc-300 hover:text-zinc-900"
      >
        ← 返回项目列表
      </Link>

      <header className="mt-8">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          {project.title}
        </h1>

        <p className="mt-4 text-base leading-8 text-zinc-600">
          {project.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((item) => (
            <span
              key={item}
              className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs text-zinc-600"
            >
              {item}
            </span>
          ))}
        </div>

        {(project.live || project.repo) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.live ? (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center rounded-full bg-black px-5 text-sm font-medium text-white transition hover:bg-zinc-800"
              >
                在线预览 ↗
              </a>
            ) : null}
            {project.repo ? (
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center rounded-full border border-black bg-black px-5 text-sm font-medium text-white transition hover:border-zinc-800 hover:bg-zinc-800 hover:text-white"
              >
                源码 ↗
              </a>
            ) : null}
          </div>
        )}
      </header>

      {project.cover ? (
        <div className="relative mt-10 aspect-[9/5] overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100">
          <Image
            src={project.cover}
            alt={`${project.title} 项目截图`}
            fill
            unoptimized
            preload
            sizes="(min-width: 768px) 768px, 100vw"
            className="object-cover"
          />
        </div>
      ) : null}

      {/* 自己项目里的 markdown，可以安全插入 */}
      <div
        className="prose-custom mt-12"
        dangerouslySetInnerHTML={{ __html: project.html }}
      />
    </div>
  );
}
