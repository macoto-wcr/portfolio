// 从 next 包里取出 Link 组件，必须写这行引用，下面才能用 <Link> 跳转；不写会报 Link is not defined
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-6 py-32 text-center">
      <p className="text-sm font-medium text-indigo-600">404</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900">
        这个页面不存在
      </h1>
      <p className="mt-4 text-sm leading-7 text-zinc-600">
        可能是链接写错了，也可能这个项目还没做完。
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-11 items-center rounded-full bg-zinc-900 px-6 text-sm font-medium text-white transition hover:bg-zinc-700"
      >
        返回首页
      </Link>
    </div>
  );
}
