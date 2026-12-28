import IllustratedHeader from "@/components/IllustratedHeader";
import { useEffect, useState } from "react";
import {
  Bot,
  ExternalLink,
  MonitorPlay,
  Copy,
  Check,
  AlertCircle,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import ResourceSection from "@/components/ResourceSection";
import AssistantEmbed from "@/components/AssistantEmbed";
import {
  EMPTY_MANIFEST,
  loadManifest,
  type AssistantItem,
  type Manifest,
} from "@/lib/manifest";

export default function AIAssistants() {
  const [manifest, setManifest] = useState<Manifest>(EMPTY_MANIFEST);
  const [embed, setEmbed] = useState<AssistantItem | null>(null);


  useEffect(() => {
    loadManifest().then(setManifest);
  }, []);

  return (
    <div>
      {/* Header */}
      <IllustratedHeader scene="assistant">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-white/90 text-xs font-medium mb-5">
            <Bot className="w-3.5 h-3.5" />
            AI 智能体
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            智能体工具与操作课程
          </h1>
          <p className="text-white/85 leading-relaxed max-w-2xl">
            智能体暂未开放在线使用。可先观看教智绘和语文素材检索助手的操作演示。
          </p>
          <a
            href="#assistant-courses"
            className="inline-flex items-center gap-2 mt-5 px-4 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-white text-sm font-medium transition-colors"
          >
            <MonitorPlay className="w-4 h-4" />
            跳到操作课程（{manifest.assistantCourses.length}）
          </a>
      </IllustratedHeader>

      {manifest.assistants.length > 0 && <section className="container py-10">
          <h2 className="mb-5 text-2xl font-bold">全部智能体</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {manifest.assistants.map((a) => {
              const hasUrl = !!(a.url || "").trim();
              const hasSdk = !!(a.sdk && a.sdk.type);
              return (
                <Card key={a.id} className="h-full border-border/50 hover:border-primary/25 transition-colors">
                  <CardContent className="p-5 flex flex-col h-full">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-primary/8 flex items-center justify-center shrink-0">
                        <Bot className="w-5 h-5 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display font-semibold text-[15px] text-foreground leading-snug break-words">
                          {a.name}
                        </h3>
                        <Badge variant="outline" className="text-[10px] mt-1.5">
                          {a.kind}
                        </Badge>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                      {a.desc}
                    </p>

                    <div className="flex items-center gap-2 pt-3 border-t border-border/50">
                      {hasSdk && (
                        <Button
                          size="sm"
                          className="text-xs h-8"
                          onClick={() => setEmbed(a)}
                        >
                          <MonitorPlay className="w-3.5 h-3.5 mr-1.5" />
                          站内打开
                        </Button>
                      )}
                      {hasUrl && (
                        <Button size="sm" variant={hasSdk ? "outline" : "default"} className="text-xs h-8" asChild>
                          <a href={a.url} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                            新窗口
                          </a>
                        </Button>
                      )}
                      {!hasSdk && !hasUrl && (
                        <span className="text-xs text-muted-foreground">发布地址 / SDK 待配置</span>
                      )}
                      {hasUrl && !hasSdk && (
                        <span className="text-[11px] text-muted-foreground ml-auto">仅新窗口</span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
      </section>}

      {/* 智能体页面里多加的一个课程部分 */}
      <div className="border-t border-border/50 gradient-subtle">
        <ResourceSection
          sectionId="assistant-courses"
          items={manifest.assistantCourses}
          manifest={manifest}
          title="操作课程"
          description="跟随视频完成操作，展开配套资料可下载示例成果图。"
        />
      </div>

      {/* 站内打开：优先官方 SDK；仅有公开链接时尝试 iframe（官方域名会拒绝，保底新窗口） */}
      <Dialog open={embed !== null} onOpenChange={(open) => !open && setEmbed(null)}>
        <DialogContent className="max-w-5xl">
          <DialogHeader>
            <DialogTitle className="text-base pr-6">{embed?.name}</DialogTitle>
            <DialogDescription className="text-xs">
              {embed?.sdk?.type
                ? "通过 TRAE 轻量版官方 Web SDK / Chat SDK 在站内加载。"
                : "官方域名不允许被 iframe 嵌入第三方网页，这里可能显示空白，请改用「新窗口打开」。"}
            </DialogDescription>
          </DialogHeader>
          {embed &&
            (embed.sdk?.type ? (
              <AssistantEmbed assistant={embed} />
            ) : (
              <div className="rounded-lg border border-border/60 overflow-hidden bg-muted/30">
                <iframe
                  key={embed.url}
                  src={embed.url}
                  title={embed.name}
                  className="w-full h-[65vh] border-0"
                  allow="clipboard-write; microphone; camera; fullscreen"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            ))}
          {embed && !!(embed.url || "").trim() && (
            <div className="flex justify-end">
              <Button size="sm" variant="outline" asChild>
                <a href={embed.url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                  新窗口打开
                </a>
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
