// 从 next 包里取出 Image 组件，下面才能用 <Image> 显示图片；页面不用图片就可以删掉这行
import Image from "next/image";

// 图片路径以 / 开头 = 从网站根目录找，而 public 就是 Next 默认的根目录：
// "/hobbies/football.webp" 实际对应项目里的 public/hobbies/football.webp（网址里不出现 public）
const hobbies = [
  {
    title: "足球",
    en: "FOOTBALL",
    image: "/hobbies/football.webp",
    desc: "看球、聊战术，也下场踢两脚",
  },
  {
    title: "户外",
    en: "OUTDOORS",
    image: "/hobbies/outdoors-rain.webp",
    desc: "徒步、爬山，去有风的地方",
  },
  {
    title: "摄影",
    en: "PHOTOGRAPHY",
    image: "/hobbies/photography.webp",
    desc: "拍山、拍云，也记录日常",
  },
];

export default function Home() {
  return (
    <>
      <div className="mx-auto max-w-7xl px-6">
        {/* 首屏：自我介绍 */}
        <section className="relative pt-20 pb-12 sm:pt-28 sm:pb-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl"
          />

          <div className="relative">
            <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-6xl">
              你好，我是吴诚睿
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-600 sm:text-lg">
              长江大学计算机科学与技术专业大三学生，专注于 React 与 Next.js。
              喜欢把想法做成能用的网页，也享受把复杂交互拆解成清晰代码的过程。
            </p>

            <ul className="mt-8 flex flex-wrap gap-2 text-sm text-zinc-600">
              {["React 19", "Next.js 16", "TypeScript", "Vite", "Git"].map(
                (skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-zinc-200 bg-white px-3 py-1"
                  >
                    {skill}
                  </li>
                )
              )}
            </ul>
          </div>
        </section>
      </div>

      {/* 爱好 */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900">
            我的爱好
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-8">
            {hobbies.map((hobby) => (
              <figure
                key={hobby.title}
                className="group relative aspect-[3/4] overflow-hidden rounded-[26px] bg-zinc-200 shadow-[0_2px_8px_rgba(0,0,0,0.06),0_24px_48px_-28px_rgba(0,0,0,0.35)] ring-1 ring-black/5 transition duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_10px_24px_rgba(0,0,0,0.10),0_36px_72px_-28px_rgba(0,0,0,0.40)]"
              >
                <Image
                  src={hobby.image}
                  alt={hobby.title}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  quality={90}
                  className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                />

                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-[26px] ring-1 ring-white/10 ring-inset"
                />

                <figcaption className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[10px] font-medium tracking-[0.22em] text-white/55">
                    {hobby.en}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold tracking-tight text-white">
                    {hobby.title}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-white/75">
                    {hobby.desc}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
