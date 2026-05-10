"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AlertTriangle, Clock, Play, Send, Target } from "lucide-react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Progress } from "../ui/progress";
import { QuestionCard } from "./question-card";
import { ATTEMPTS_KEY, isAnswerCorrect, shuffle } from "../../lib/progress";
import { formatPercent } from "../../lib/utils";
import type { Question, QuestionAttempt } from "../../lib/types";

const EXAM_SIZE = 50;
const EXAM_MINUTES = 90;

export function ExamRunner({ questions }: { questions: Question[] }) {
  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(EXAM_MINUTES * 60);
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});

  const score = useMemo(() => {
    const correct = examQuestions.filter((question) => isAnswerCorrect(question, answers[question.id] ?? [])).length;
    const total = examQuestions.length;
    const rate = total ? correct / total : 0;
    return { correct, total, rate, points: Math.round(rate * 100) };
  }, [answers, examQuestions]);

  const wrongQuestions = useMemo(
    () => examQuestions.filter((question) => !isAnswerCorrect(question, answers[question.id] ?? [])),
    [answers, examQuestions]
  );

  const weakPoints = useMemo(() => {
    const stats = new Map<string, { total: number; wrong: number }>();
    examQuestions.forEach((question) => {
      const current = stats.get(question.knowledgePoint) ?? { total: 0, wrong: 0 };
      current.total += 1;
      if (!isAnswerCorrect(question, answers[question.id] ?? [])) current.wrong += 1;
      stats.set(question.knowledgePoint, current);
    });

    return Array.from(stats.entries())
      .map(([point, stat]) => ({ point, ...stat, wrongRate: stat.total ? stat.wrong / stat.total : 0 }))
      .filter((item) => item.wrong > 0)
      .sort((a, b) => b.wrongRate - a.wrongRate || b.wrong - a.wrong);
  }, [answers, examQuestions]);

  const submit = useCallback(() => {
    if (submitted || examQuestions.length === 0) return;
    const attempts: QuestionAttempt[] = examQuestions.map((question) => {
      const selected = answers[question.id] ?? [];
      return {
        questionId: question.id,
        selected,
        correct: isAnswerCorrect(question, selected),
        answeredAt: new Date().toISOString()
      };
    });
    const stored = JSON.parse(localStorage.getItem(ATTEMPTS_KEY) ?? "[]") as QuestionAttempt[];
    localStorage.setItem(ATTEMPTS_KEY, JSON.stringify([...stored, ...attempts]));
    setSubmitted(true);
  }, [answers, examQuestions, submitted]);

  useEffect(() => {
    if (!started || submitted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((value) => {
        if (value <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [started, submitted]);

  useEffect(() => {
    if (started && !submitted && secondsLeft === 0) submit();
  }, [secondsLeft, started, submitted, submit]);

  function start() {
    setExamQuestions(shuffle(questions).slice(0, Math.min(EXAM_SIZE, questions.length)));
    setAnswers({});
    setSecondsLeft(EXAM_MINUTES * 60);
    setSubmitted(false);
    setStarted(true);
  }

  const minutes = Math.floor(secondsLeft / 60).toString().padStart(2, "0");
  const seconds = (secondsLeft % 60).toString().padStart(2, "0");

  return (
    <div className="mx-auto max-w-5xl px-5 py-8 lg:px-8">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <Badge className="mb-3 bg-teal-50 text-teal-800 hover:bg-teal-50">模拟考试</Badge>
          <h1 className="text-3xl font-semibold tracking-normal text-slate-950">随机抽题限时测评</h1>
          <p className="mt-3 leading-7 text-slate-600">系统从题库随机抽取 {EXAM_SIZE} 道题，限时 {EXAM_MINUTES} 分钟，提交后自动评分并沉淀错题。</p>
        </div>
        {started && (
          <div className="flex h-11 items-center gap-2 rounded-md border bg-white px-4 font-semibold text-slate-950">
            <Clock className="h-4 w-4 text-primary" />
            {minutes}:{seconds}
          </div>
        )}
      </div>

      {!started ? (
        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-6">
            <p className="leading-7 text-slate-600">
              点击开始后系统会随机组卷。单选、判断和计算题为单答案选择，多选题需全部选对才计分；未作答题目按错误处理。
            </p>
            <Button className="mt-5" onClick={start}>
              <Play className="mr-2 h-4 w-4" />
              开始模拟考试
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {examQuestions.map((question, questionIndex) => (
            <div key={question.id}>
              <div className="mb-2 text-sm font-medium text-slate-600">题目 {questionIndex + 1}</div>
              <QuestionCard
                question={question}
                selected={answers[question.id] ?? []}
                onChange={(selected) => setAnswers((current) => ({ ...current, [question.id]: selected }))}
                disabled={submitted}
              />
              {submitted && (
                <div
                  className={`mt-2 rounded-md border p-3 text-sm leading-6 ${
                    isAnswerCorrect(question, answers[question.id] ?? []) ? "bg-emerald-50 text-emerald-900" : "bg-red-50 text-red-950"
                  }`}
                >
                  你的答案：{formatAnswer(answers[question.id])}。正确答案：{question.answer.join("、")}。{question.explanation}
                </div>
              )}
            </div>
          ))}

          {submitted ? (
            <div className="space-y-4">
              <Card className="border-slate-200 shadow-sm">
                <CardHeader>
                  <CardTitle>考试结果</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <ResultMetric label="总分" value={`${score.points} / 100`} />
                    <ResultMetric label="答对题数" value={`${score.correct} / ${score.total}`} />
                    <ResultMetric label="正确率" value={formatPercent(score.rate)} />
                  </div>
                  <Progress value={score.rate * 100} className="mt-5" />
                  <Button className="mt-5" variant="outline" onClick={start}>重新抽题</Button>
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
                  {weakPoints.length === 0 ? (
                    <p className="text-sm leading-6 text-slate-600">本次考试没有错题，知识点表现稳定。</p>
                  ) : (
                    weakPoints.map((item) => (
                      <div key={item.point}>
                        <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                          <span className="font-medium text-slate-950">{item.point}</span>
                          <span className="text-slate-600">错 {item.wrong} / {item.total}，错题率 {formatPercent(item.wrongRate)}</span>
                        </div>
                        <Progress value={item.wrongRate * 100} />
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>

              <Card className="border-slate-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-primary" />
                    错题解析
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {wrongQuestions.length === 0 ? (
                    <p className="text-sm leading-6 text-slate-600">本次没有错题，错题本不会新增记录。</p>
                  ) : (
                    wrongQuestions.map((question, index) => (
                      <div key={question.id} className="rounded-md border bg-white p-4">
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="outline">错题 {index + 1}</Badge>
                          <Badge variant="secondary">{question.knowledgePoint}</Badge>
                        </div>
                        <div className="mt-3 font-semibold leading-7 text-slate-950">{question.stem}</div>
                        <div className="mt-2 text-sm leading-6 text-slate-700">
                          你的答案：{formatAnswer(answers[question.id])}；正确答案：{question.answer.join("、")}
                        </div>
                        <p className="mt-2 text-sm leading-6 text-slate-700">{question.explanation}</p>
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>
            </div>
          ) : (
            <Button onClick={submit}>
              <Send className="mr-2 h-4 w-4" />
              提交并评分
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

function ResultMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border bg-white p-4">
      <div className="text-2xl font-semibold text-slate-950">{value}</div>
      <div className="mt-1 text-sm text-slate-600">{label}</div>
    </div>
  );
}

function formatAnswer(answer?: string[]) {
  return answer && answer.length > 0 ? answer.join("、") : "未作答";
}
