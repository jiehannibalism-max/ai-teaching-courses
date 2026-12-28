import type { ReactNode } from "react";

const art = {
  lessons: "老师带领学生对照织锦和平板上的几何图案",
  assistant: "纸雕梯田和鼓楼从电脑中展开，纸鸟飞向窗外",
  community: "三位老师在挂着蓝白扎染布的廊下交流备课心得",
  about: "草原上，老师与学生一起望向高飞的风筝",
  world: "纸飞机环绕地球仪飞行",
  research: "桌上铺开的田野笔记与植物标本",
  teacher: "窗边备课的老师与远处的梯田",
  desk: "教案、平板和几何教具",
};

export default function IllustratedHeader({ scene, children }: {
  scene: keyof typeof art;
  children: ReactNode;
}) {
  return (
    <section className="overflow-hidden bg-gradient-to-br from-[#10283f] via-[#123b50] to-[#125855]">
      <div className="container grid items-center gap-7 pt-9 pb-12 md:grid-cols-2 md:gap-10 md:py-12">
        <div className="min-w-0">{children}</div>
        <div className="relative mx-auto w-full max-w-xl">
          <div aria-hidden="true" className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-2xl border border-amber-200/45" />
          <img
            src={import.meta.env.BASE_URL + "images/" + scene + ".webp"}
            alt={art[scene]}
            width={1120}
            height={630}
            className="relative aspect-video w-full rounded-2xl object-cover shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}
