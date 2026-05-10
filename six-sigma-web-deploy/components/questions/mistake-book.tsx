"use client";

import { useEffect, useMemo, useState } from "react";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { ATTEMPTS_KEY } from "../../lib/progress";
import type { Question, QuestionAttempt } from "../../lib/types";

export function MistakeBook({ questions }: { questions: Question[] }) {
  const [attempts, setAttempts] = useState<QuestionAttempt[]>([]);

  useEffect(() => {
    setAttempts(JSON.parse(localStorage.getItem(ATTEMPTS_KEY) ?? "[]"));
  }, []);

  const mistakes = useMemo(() => {
    const wrongIds = new Set(attempts.filter((attempt) => !attempt.correct).map((attempt) => attempt.questionId));
    return questions.filter((question) => wrongIds.has(question.id));
  }, [attempts, questions]);

  return (
    <div className="mx-auto max-w-5xl px-5 py-8 lg:px-8">
      <div className="mb-6">
        <Badge className="mb-3 bg-teal-50 text-teal-800 hover:bg-teal-50">错题本</Badge>
        <h1 className="text-3xl font-semibold tracking-normal text-slate-950">错误题目与对应知识点</h1>
        <p className="mt-3 leading-7 text-slate-600">练习和模考中的错题会自动汇总到这里，便于回到薄弱知识点复习。</p>
      </div>
      <div className="space-y-4">
        {mistakes.length === 0 ? (
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="p-6 text-slate-600">暂无错题。完成一些题库练习后这里会自动更新。</CardContent>
          </Card>
        ) : (
          mistakes.map((question) => (
            <Card key={question.id} className="border-slate-200 shadow-sm">
              <CardHeader>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">{question.stage}</Badge>
                  <Badge variant="secondary">{question.knowledgePoint}</Badge>
                </div>
                <CardTitle className="pt-3 leading-7">{question.stem}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-sm font-semibold text-slate-950">正确答案：{question.answer.join("、")}</div>
                <p className="mt-2 text-sm leading-6 text-slate-700">{question.explanation}</p>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
