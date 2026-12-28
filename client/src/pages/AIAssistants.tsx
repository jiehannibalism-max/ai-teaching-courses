import { useEffect, useRef, useState } from "react";
import { Download, MonitorPlay } from "lucide-react";
import IllustratedHeader from "@/components/IllustratedHeader";
import ResourceSection from "@/components/ResourceSection";
import { BASE, EMPTY_MANIFEST, assetUrl, loadManifest } from "@/lib/manifest";

const chapters = [
  [7, "手机提交作业"],
  [17, "照片同步入表"],
  [24, "AI 分析错因"],
  [37, "结果写回表格"],
  [43, "群通知与补充练习"],
] as const;

export default function AIAssistants() {
  const [manifest, setManifest] = useState(EMPTY_MANIFEST);
  const player = useRef<HTMLVideoElement>(null);
  useEffect(() => { loadManifest().then(setManifest); }, []);
  const feature = manifest.assistantCourses.find(item => item.id === "feishu-story");
  const video = feature && assetUrl(manifest, feature.file);
  const records = manifest.assistantCourses.filter(item => item !== feature);

  return (
    <div>
      <IllustratedHeader scene="assistant">
        <p className="text-sm mb-3 text-white/85">教师 AI 素养培训 · 团队作品</p>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
          我们的教学智能体
        </h1>
        <p className="text-white/90 leading-relaxed max-w-2xl">
          从备课、分级阅读到作业反馈，看看我们在扣子（Coze）里设计的教学助手。受版权和平台授权限制，本页仅展示部分作品与操作演示。
        </p>
        <a href="#assistant-courses" className="inline-flex items-center gap-2 mt-5 px-4 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-white text-sm">
          <MonitorPlay className="size-4" /> 查看操作实录（{records.length}）
        </a>
      </IllustratedHeader>
      {video && (
        <section id="feishu" className="container scroll-mt-20 py-9 grid lg:grid-cols-[1.55fr_1fr] gap-7 items-center">
          <video ref={player} controls playsInline preload="metadata" poster={BASE + "/images/feishu-poster.webp"}
            aria-label={feature.title} src={video} className="rounded-xl aspect-video bg-black w-full" />
          <div>
            <p className="text-primary font-semibold text-sm mb-2">学情分析助手 · 62 秒流程动画</p>
            <h2 className="text-2xl font-bold mb-3">一份作业，怎样变成下一道练习？</h2>
            <p className="text-sm text-muted-foreground leading-6">
              看一道英语错题如何触发补充练习。短片结合团队原声和飞书截图，学生提交、批改例题与 @ 家长的画面为动画示意。
            </p>
            <div className="flex gap-2 flex-wrap my-4">
              {chapters.map(([second, label]) => (
                <button key={second} className="text-xs rounded-lg border px-3 py-2 hover:bg-primary/10 focus-visible:outline-primary"
                  onClick={() => {
                    const el = player.current;
                    if (!el) return;
                    el.currentTime = second;
                    el.scrollIntoView({ block: "center" });
                    void el.play().catch(() => el.focus());
                  }}>
                  <span className="text-primary font-mono mr-2">00:{String(second).padStart(2, "0")}</span>{label}
                </button>
              ))}
            </div>
            <a className="inline-flex gap-2 items-center text-sm font-semibold text-primary hover:underline" href={video} download={feature.title + ".mp4"}>
              <Download className="size-4" /> 下载流程动画（{feature.size}）
            </a>
          </div>
        </section>
      )}
      <div className="border-y border-border/50 gradient-subtle">
        <ResourceSection sectionId="assistant-courses" items={records} manifest={manifest}
          title="操作实录" description="飞书实录展示表格和群消息。智课通与分级阅读实录选用初中物理单摆实验和小学语文《匆匆》两个教学案例。" />
      </div>
      <section className="container py-10">
        <h2 className="text-2xl font-bold mb-5">团队项目与工作流</h2>
        <div className="grid md:grid-cols-2 gap-5">
          {[
            ["coze-projects", "扣子项目集", "项目列表中可以看到智课通、学情分析助手、教智绘和语文分级阅读等作品。"],
            ["coze-flow", "学情分析工作流局部", "这组节点展示了读取表格、处理数据、检索资料和调用大模型的过程。"],
          ].map(([file, title, desc]) => (
            <figure key={file} className="rounded-xl border overflow-hidden">
              <a href={BASE + "/images/" + file + ".png"} target="_blank" rel="noopener noreferrer" className="flex items-center bg-white aspect-[3/1]">
                <img src={BASE + "/images/" + file + ".png"} alt={title + "，在新窗口查看大图"} loading="lazy" className="w-full h-full object-contain" />
              </a>
              <figcaption className="p-5 border-t">
                <h3 className="font-semibold mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-6">{desc}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
