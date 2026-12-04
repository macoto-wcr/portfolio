// ============================================================
// lib/projects.ts —— 项目数据的"数据层"
// 职责：读取 content/projects/ 下的 markdown 文件，解析成 JS 对象，给页面用。
// 数据流：.md 文件 → 读文件 → 解析元信息 → 返回对象 → 页面渲染
// 注意：这个文件只在服务器上运行（用了 node:fs），不会发到浏览器。
// ============================================================

// Node 内置文件系统模块（Promise 版本）：
//   readdir  = 列出文件夹里有哪些文件
//   readFile = 读取一个文件的内容
// "node:" 前缀表示它是 Node 自带的，不是 npm 装的
import { readdir, readFile } from "node:fs/promises";

// Node 内置路径模块：安全地拼接路径（自动处理 / 和 \）
import path from "node:path";

// Next 的缓存工具：
//   cacheLife = 这个函数的结果缓存多久
//   cacheTag  = 给缓存打标签，方便以后按标签清除
import { cacheLife, cacheTag } from "next/cache";

// marked：第三方库，把 markdown 文本转成 HTML 字符串
import { marked } from "marked";

// ------------------------------------------------------------
// 类型定义（TypeScript 的"数据结构说明书"，编译后会被删掉）
// ------------------------------------------------------------

// 列表页需要的一个项目对象长什么样
export type Project = {
  slug: string; // 网址标识：文件名去掉 .md，比如 movie-collection
  title: string; // 项目名
  summary: string; // 一句话简介
  tech: string[]; // 字符串数组，比如 ["React 19", "Vite"]
  period: string; // 时间，比如 "个人项目 · 2026"
  live?: string; // ? 表示可选：可能没有线上地址
  repo?: string; // 可选：可能没有仓库地址
  cover: string; // 封面图路径
  order: number; // 排序用，越小越靠前
};

// & 表示"并且"：详情页 = 列表数据 + 渲染好的 html
export type ProjectDetail = Project & { html: string };

// 项目 markdown 文件所在目录
// process.cwd() = 命令运行时的工作目录（一般是项目根目录）
const projectsDir = path.join(process.cwd(), "content/projects");

// ------------------------------------------------------------
// 函数 1：解析 markdown 开头的元信息（frontmatter）
// ------------------------------------------------------------

// 输入：
// ---
// title: 电影收藏
// tech: React, Vite
// ---
// 输出：{ title: "电影收藏", tech: "React, Vite" }
function parseFrontmatter(raw: string) {
  // 正则：匹配开头 --- 到下一个 --- 之间的内容
  //   ^---        开头三个横线
  //   \r?\n       换行（\r 可选，兼容 Windows 换行）
  //   ([\s\S]*?)  中间任意内容（包括换行），? 表示尽量少匹配
  //   \r?\n---    换行 + 结尾三个横线
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);

  // 没匹配到（文件没有元信息）就返回空对象
  // Record<string, string> 是 TypeScript 内置类型（不用 import）：
  //   表示"键是字符串、值也是字符串的对象"，比如 { title: "电影收藏" }
  // as 是"类型断言"：告诉 TS 把这个空对象当作 Record 类型，好和另一条返回路径保持一致
  if (!match) return {} as Record<string, string>;

  // 标注成 Record 后，下面 result[key] = value 才不会报错
  // （普通 {} 会被 TS 当成"没有任何属性"，不允许随便用字符串下标）
  const result: Record<string, string> = {};

  // match[1] 是括号里捕获到的内容（两个 --- 之间的部分）
  // 按换行切成一行一行
  for (const line of match[1].split(/\r?\n/)) {
    // 找第一个冒号的位置
    const index = line.indexOf(":");
    // 没有冒号的行（比如空行）跳过
    if (index === -1) continue;

    // 冒号前是键，冒号后是值
    const key = line.slice(0, index).trim();
    const value = line
      .slice(index + 1)
      .trim()
      // 去掉值两边的引号（"xxx" 或 'xxx'）
      .replace(/^["']|["']$/g, "");

    result[key] = value;
  }

  return result;
}

// ------------------------------------------------------------
// 函数 2：把解析出来的字符串整理成 Project 对象
// ------------------------------------------------------------

// data 是 parseFrontmatter 返回的对象：键和值都是字符串（Record<string, string>）
// ?? 是"空值合并"：左边是 null 或 undefined 时才用右边
// （跟 || 不同：|| 遇到 ""、0、false 也会用右边；?? 只认 null / undefined）
function toProject(slug: string, data: Record<string, string>): Project {
  return {
    slug,
    title: data.title ?? "未命名项目",
    summary: data.summary ?? "",
    // 1) 按逗号切成数组
    // 2) 每项去掉首尾空格
    // 3) filter(Boolean) 去掉空字符串
    tech: (data.tech ?? "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
    period: data.period ?? "",
    // || 表示：空字符串也算"没有"，转成 undefined
    live: data.live || undefined,
    repo: data.repo || undefined,
    cover: data.cover ?? "",
    // Number 把字符串转数字；没有 order 时默认 99
    order: Number(data.order ?? 99),
  };
}

// ------------------------------------------------------------
// 函数 3：读取全部项目（给列表页用）
// ------------------------------------------------------------

export async function getAllProjects(): Promise<Project[]> {
  "use cache"; // Next 指令：这个函数的结果可以缓存（必须是函数体第一句）
  cacheLife("days"); // 缓存有效期：一天
  cacheTag("projects"); // 打标签，以后可以按标签清缓存

  // 列出 content/projects 里的所有文件名
  const files = await readdir(projectsDir);

  // Promise.all：并行处理所有文件，等全部完成
  const projects = await Promise.all(
    files
      // 只处理 .md 文件
      .filter((file) => file.endsWith(".md"))
      // 每个文件：读内容 → 解析元信息 → 转成对象
      .map(async (file) => {
        const raw = await readFile(path.join(projectsDir, file), "utf8");
        const data = parseFrontmatter(raw);
        // 文件名去掉 .md 当作 slug
        return toProject(file.replace(/\.md$/, ""), data);
      })
  );

  // sort 比较函数：a.order - b.order 为正就交换 → 从小到大
  return projects.sort((a, b) => a.order - b.order);
}

// ------------------------------------------------------------
// 函数 4：读取单个项目（给详情页用）
// ------------------------------------------------------------

// 读取单个项目（给详情页用）
// 参数 slug 来自网址：访问 /projects/movie-collection → slug = "movie-collection"
// 返回值：找到就返回 { ...项目字段, html }，找不到返回 null
// 类型 ProjectDetail | null 读作"ProjectDetail 或者 null"，两种情况都要处理
export async function getProject(slug: string): Promise<ProjectDetail | null> {
  // Next 指令：让这个函数的结果进入缓存（必须是函数体第一句）
  "use cache";
  cacheLife("days"); // 缓存有效期：一天
  cacheTag("projects"); // 打标签，以后可以按标签整体清除

  // 安全校验：slug 只允许字母、数字、横线
  // 正则 /^[a-z0-9-]+$/i 末尾的 i = 忽略大小写
  // 防止有人用 /projects/../.. 这类路径读到系统文件（路径穿越攻击）
  if (!/^[a-z0-9-]+$/i.test(slug)) return null;

  try {
    // 用模板字符串拼文件名：slug = "movie-collection" → movie-collection.md
    // path.join 再把它拼到 content/projects 后面，得到完整路径
    // "utf8" 表示按文本读取；不传的话拿到的是二进制数据（Buffer）
    const raw = await readFile(path.join(projectsDir, `${slug}.md`), "utf8");

    // 解析开头的 --- 元信息，得到 { title, summary, tech, ... }（值都是字符串）
    const data = parseFrontmatter(raw);

    // 把开头那段 --- ... --- 连同后面的换行删掉（替换成 "" 就是删除）
    // 剩下的 body 才是 markdown 正文
    const body = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "");

    // marked.parse：markdown 正文 → HTML 字符串
    // 例：## 项目简介 → <h2>项目简介</h2>
    const html = await marked.parse(body);

    // ... 是展开运算符：把 toProject 返回对象的所有字段摊开放进来
    // 相当于 { slug, title, summary, tech, period, ..., html }
    return { ...toProject(slug, data), html };
  } catch {
    // readFile 找不到文件会抛错，这里兜住，不让整个页面崩溃
    // 返回 null，页面里 if (!project) notFound() 就会显示 404
    return null;
  }
}
