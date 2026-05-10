import Link from "next/link";
import { ArrowRight, BarChart3, BookOpenCheck, ClipboardCheck, Factory } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { getChapters, getQuestions } from "../lib/repositories";

export default async function HomePage() {
  const [chapters, questions] = await Promise.all([getChapters(), getQuestions()]);
  const stages = Array.from(new Set(chapters.map((chapter) => chapter.stage)));

  return (
    <div className="bg-[linear-gradient(180deg,#f8fbfc_0%,#eef5f7_55%,#f8fbfc_100%)]">
      <section className="mx-auto grid min-h-[calc(100vh-76px)] max-w-7xl grid-cols-1 content-center gap-10 px-5 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div className="flex flex-col justify-center">
          <Badge className="mb-5 w-fit bg-amber-100 text-slate-900 hover:bg-amber-100">CAQ Six Sigma Green Belt</Badge>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl">
            面向现场改善与质量工程实践的绿带备考工作台
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            按 DMAIC 路径学习核心知识，使用题库、模拟考试、错题本和进度仪表盘，把统计工具、过程能力、控制计划与实际制造场景连起来。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/outline">
                开始学习
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/exam">进入模拟考试</Link>
            </Button>
          </div>
          <div className="mt-8 grid max-w-2xl grid-cols-3 gap-3">
            <Metric value={chapters.length.toString()} label="学习章节" />
            <Metric value={questions.length.toString()} label="示例题目" />
            <Metric value={stages.length.toString()} label="DMAIC 阶段" />
          </div>
        </div>
        <div className="grid content-center gap-4">
          <Card className="border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Factory className="h-5 w-5 text-primary" />
                今日学习路径
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                ["Define", "识别 CTQ、项目章程与利益相关方"],
                ["Measure", "MSA、抽样、过程能力与基线绩效"],
                ["Analyze", "根因分析、假设检验与相关回归"],
                ["Improve", "DOE、精益改善与风险控制"],
                ["Control", "SPC、控制计划与标准化移交"]
              ].map(([stage, text], index) => (
                <div key={stage} className="grid grid-cols-[36px_1fr] gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md bg-slate-100 text-sm font-semibold text-primary">
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-950">{stage}</div>
                    <div className="text-sm leading-6 text-slate-600">{text}</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Feature icon={BookOpenCheck} title="章节内容" text="Markdown 内容，便于扩展 MDX 组件。" />
            <Feature icon={ClipboardCheck} title="题库练习" text="单选、多选、判断、计算题。" />
            <Feature icon={BarChart3} title="学习仪表盘" text="进度、正确率、薄弱知识点。" />
          </div>
        </div>
      </section>
    </div>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-md border bg-white p-4 shadow-sm">
      <div className="text-2xl font-semibold text-slate-950">{value}</div>
      <div className="mt-1 text-sm text-slate-600">{label}</div>
    </div>
  );
}

function Feature({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  return (
    <Card className="border-slate-200 shadow-sm">
      <CardContent className="p-4">
        <Icon className="h-5 w-5 text-accent" />
        <div className="mt-3 font-semibold text-slate-950">{title}</div>
        <p className="mt-1 text-sm leading-6 text-slate-600">{text}</p>
      </CardContent>
    </Card>
  );
}
