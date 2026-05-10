"use client";

import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, ClipboardCheck, Target } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Progress } from "../ui/progress";
import { ATTEMPTS_KEY, COMPLETED_CHAPTERS_KEY, getDashboardStats } from "../../lib/progress";
import { formatPercent } from "../../lib/utils";
import type { Chapter, Question, QuestionAttempt } from "../../lib/types";

export function DashboardClient({ chapters, questions }: { chapters: Chapter[]; questions: Question[] }) {
  const [attempts, setAttempts] = useState<QuestionAttempt[]>([]);
  const [completed, setCompleted] = useState<string[]>([]);

  useEffect(() => {
    setAttempts(JSON.parse(localStorage.getItem(ATTEMPTS_KEY) ?? "[]"));
    setCompleted(JSON.parse(localStorage.getItem(COMPLETED_CHAPTERS_KEY) ?? "[]"));
  }, []);

  const stats = useMemo(() => getDashboardStats(chapters, questions, attempts, completed), [chapters, questions, attempts, completed]);

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <Badge className="mb-3 bg-teal-50 text-teal-800 hover:bg-teal-50">学习进度</Badge>
        <h1 className="text-3xl font-semibold tracking-normal text-slate-950">质量工程师备考仪表盘</h1>
        <p className="mt-3 leading-7 text-slate-600">基于浏览器本地记录展示章节完成率、题目正确率和薄弱知识点。</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard icon={CheckCircle2} label="章节完成率" value={formatPercent(stats.chapterRate)} progress={stats.chapterRate * 100} />
        <StatCard icon={ClipboardCheck} label="题目覆盖率" value={formatPercent(stats.questionCoverage)} progress={stats.questionCoverage * 100} />
        <StatCard icon={Target} label="练习正确率" value={formatPercent(stats.accuracy)} progress={stats.accuracy * 100} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_420px]">
        <Card className="border-slate-200 shadow-sm">
          <CardHeader>
            <CardTitle>章节状态</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-2">
            {chapters.map((chapter) => (
              <div key={chapter.slug} className="rounded-md border p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="font-semibold text-slate-950">{chapter.title}</div>
                  <Badge variant={completed.includes(chapter.slug) ? "default" : "outline"}>
                    {completed.includes(chapter.slug) ? "完成" : "待学习"}
                  </Badge>
                </div>
                <div className="mt-2 text-sm text-slate-600">{chapter.stage}</div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-600" />
              薄弱知识点
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {stats.weakPoints.length === 0 ? (
              <p className="text-sm leading-6 text-slate-600">完成几道练习后，这里会显示需要优先复习的知识点。</p>
            ) : (
              stats.weakPoints.map((item) => (
                <div key={item.point}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-900">{item.point}</span>
                    <span className="text-slate-600">错题率 {formatPercent(item.wrongRate)}</span>
                  </div>
                  <Progress value={item.wrongRate * 100} />
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, progress }: { icon: LucideIcon; label: string; value: string; progress: number }) {
  return (
    <Card className="border-slate-200 shadow-sm">
      <CardContent className="p-5">
        <Icon className="h-5 w-5 text-primary" />
        <div className="mt-4 text-3xl font-semibold text-slate-950">{value}</div>
        <div className="mt-1 text-sm text-slate-600">{label}</div>
        <Progress value={progress} className="mt-4" />
      </CardContent>
    </Card>
  );
}
