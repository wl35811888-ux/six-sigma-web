import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { getChapters } from "../../lib/repositories";
import { dmaicStages } from "../../lib/stages";

export default async function OutlinePage() {
  const chapters = await getChapters();

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <Badge className="mb-3 bg-teal-50 text-teal-800 hover:bg-teal-50">学习大纲</Badge>
        <h1 className="text-3xl font-semibold tracking-normal text-slate-950">按 DMAIC 阶段组织考试知识点</h1>
        <p className="mt-3 leading-7 text-slate-600">
          从项目定义到控制移交，章节顺序贴近 CAQ 绿带考试常见结构，也便于制造现场的改善项目复盘。
        </p>
      </div>
      <div className="space-y-5">
        {dmaicStages.map((stage) => {
          const stageChapters = chapters.filter((chapter) => chapter.stage === stage.key);
          return (
            <Card key={stage.key} className="border-slate-200 shadow-sm">
              <CardHeader className="grid gap-2 sm:grid-cols-[180px_1fr]">
                <div>
                  <Badge variant="outline">{stage.key}</Badge>
                  <CardTitle className="mt-3 text-xl">{stage.title}</CardTitle>
                </div>
                <p className="text-sm leading-6 text-slate-600">{stage.description}</p>
              </CardHeader>
              <CardContent className="grid gap-3 md:grid-cols-2">
                {stageChapters.map((chapter) => (
                  <Link
                    key={chapter.slug}
                    href={`/chapters/${chapter.slug}`}
                    className="group rounded-md border bg-white p-4 transition hover:border-primary hover:shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="font-semibold text-slate-950">{chapter.title}</div>
                        <div className="mt-2 text-sm leading-6 text-slate-600">{chapter.summary}</div>
                      </div>
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-primary" />
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {chapter.knowledgePoints.map((point) => (
                        <Badge key={point} variant="secondary">{point}</Badge>
                      ))}
                    </div>
                  </Link>
                ))}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
