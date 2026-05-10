"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Save } from "lucide-react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { QuestionCard } from "./question-card";
import { ATTEMPTS_KEY, CUSTOM_QUESTIONS_KEY, isAnswerCorrect } from "../../lib/progress";
import type { Question, QuestionAttempt } from "../../lib/types";

export function QuestionPractice({ questions }: { questions: Question[] }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [customQuestions] = useState<Question[]>(() => {
    if (typeof window === "undefined") return [];
    return JSON.parse(localStorage.getItem(CUSTOM_QUESTIONS_KEY) ?? "[]");
  });

  const allQuestions = useMemo(() => [...questions, ...customQuestions], [questions, customQuestions]);
  const question = allQuestions[index] ?? allQuestions[0];
  const correct = question ? isAnswerCorrect(question, selected) : false;

  function submit() {
    if (!question || selected.length === 0) return;
    const attempt: QuestionAttempt = {
      questionId: question.id,
      selected,
      correct,
      answeredAt: new Date().toISOString()
    };
    const stored = JSON.parse(localStorage.getItem(ATTEMPTS_KEY) ?? "[]") as QuestionAttempt[];
    localStorage.setItem(ATTEMPTS_KEY, JSON.stringify([...stored, attempt]));
    setSubmitted(true);
  }

  function next() {
    setIndex((current) => (current + 1) % allQuestions.length);
    setSelected([]);
    setSubmitted(false);
  }

  if (!question) return null;

  return (
    <div className="mx-auto max-w-5xl px-5 py-8 lg:px-8">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <Badge className="mb-3 bg-teal-50 text-teal-800 hover:bg-teal-50">题库练习</Badge>
          <h1 className="text-3xl font-semibold tracking-normal text-slate-950">按知识点逐题训练</h1>
          <p className="mt-3 leading-7 text-slate-600">支持单选、多选、判断和计算题。提交后会写入错题与正确率统计。</p>
        </div>
        <div className="text-sm text-slate-600">第 {index + 1} / {allQuestions.length} 题</div>
      </div>

      <QuestionCard question={question} selected={selected} onChange={setSelected} disabled={submitted} />

      {submitted && (
        <Card className={`mt-4 border-slate-200 shadow-sm ${correct ? "bg-emerald-50" : "bg-red-50"}`}>
          <CardContent className="p-5">
            <div className="font-semibold text-slate-950">{correct ? "回答正确" : `回答错误，正确答案：${question.answer.join("、")}`}</div>
            <p className="mt-2 text-sm leading-6 text-slate-700">{question.explanation}</p>
          </CardContent>
        </Card>
      )}

      <div className="mt-5 flex flex-wrap gap-3">
        <Button onClick={submit} disabled={submitted || selected.length === 0}>
          <Save className="mr-2 h-4 w-4" />
          提交答案
        </Button>
        <Button variant="outline" onClick={next}>
          <RotateCcw className="mr-2 h-4 w-4" />
          下一题
        </Button>
      </div>
    </div>
  );
}
