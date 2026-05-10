"use client";

import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { Plus, Save } from "lucide-react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { CUSTOM_QUESTIONS_KEY } from "../../lib/progress";
import type { Difficulty, DmaicStage, Question, QuestionType } from "../../lib/types";

const emptyQuestion: Question = {
  id: "",
  type: "single",
  stem: "",
  options: ["", "", "", ""],
  answer: ["A"],
  explanation: "",
  knowledgePoint: "",
  difficulty: "medium",
  stage: "Define"
};

export function QuestionAdmin({ questions }: { questions: Question[] }) {
  const [customQuestions, setCustomQuestions] = useState<Question[]>([]);
  const [editing, setEditing] = useState<Question>({ ...emptyQuestion, id: `custom-${Date.now()}` });

  useEffect(() => {
    setCustomQuestions(JSON.parse(localStorage.getItem(CUSTOM_QUESTIONS_KEY) ?? "[]"));
  }, []);

  const allQuestions = useMemo(() => [...questions, ...customQuestions], [questions, customQuestions]);

  function save() {
    const normalized = {
      ...editing,
      id: editing.id || `custom-${Date.now()}`,
      options: editing.options.filter(Boolean),
      answer: editing.answer.map((item) => item.trim().toUpperCase()).filter(Boolean)
    };
    const next = customQuestions.some((question) => question.id === normalized.id)
      ? customQuestions.map((question) => (question.id === normalized.id ? normalized : question))
      : [...customQuestions, normalized];
    setCustomQuestions(next);
    localStorage.setItem(CUSTOM_QUESTIONS_KEY, JSON.stringify(next));
    setEditing({ ...emptyQuestion, id: `custom-${Date.now()}` });
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
      <div className="mb-6">
        <Badge className="mb-3 bg-teal-50 text-teal-800 hover:bg-teal-50">管理后台</Badge>
        <h1 className="text-3xl font-semibold tracking-normal text-slate-950">题库新增与编辑</h1>
        <p className="mt-3 leading-7 text-slate-600">示例后台使用 localStorage 保存新增题目；正式部署可将相同字段接入 SQLite 或数据库 API。</p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_420px]">
        <Card className="border-slate-200 shadow-sm">
          <CardHeader>
            <CardTitle>题目字段</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <Labeled label="题干">
              <Textarea value={editing.stem} onChange={(event) => setEditing({ ...editing, stem: event.target.value })} />
            </Labeled>
            <div className="grid gap-4 md:grid-cols-2">
              <Labeled label="题型">
                <select className="h-10 rounded-md border bg-white px-3 text-sm" value={editing.type} onChange={(event) => setEditing({ ...editing, type: event.target.value as QuestionType })}>
                  <option value="single">单选</option>
                  <option value="multiple">多选</option>
                  <option value="true_false">判断</option>
                  <option value="calculation">计算</option>
                </select>
              </Labeled>
              <Labeled label="难度">
                <select className="h-10 rounded-md border bg-white px-3 text-sm" value={editing.difficulty} onChange={(event) => setEditing({ ...editing, difficulty: event.target.value as Difficulty })}>
                  <option value="easy">基础</option>
                  <option value="medium">中等</option>
                  <option value="hard">挑战</option>
                </select>
              </Labeled>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Labeled label="DMAIC 阶段">
                <select className="h-10 rounded-md border bg-white px-3 text-sm" value={editing.stage} onChange={(event) => setEditing({ ...editing, stage: event.target.value as DmaicStage })}>
                  {["Define", "Measure", "Analyze", "Improve", "Control"].map((stage) => <option key={stage} value={stage}>{stage}</option>)}
                </select>
              </Labeled>
              <Labeled label="知识点">
                <Input value={editing.knowledgePoint} onChange={(event) => setEditing({ ...editing, knowledgePoint: event.target.value })} />
              </Labeled>
            </div>
            <Labeled label="选项">
              <div className="grid gap-2">
                {editing.options.map((option, index) => (
                  <Input
                    key={index}
                    value={option}
                    placeholder={`${String.fromCharCode(65 + index)} 选项`}
                    onChange={(event) => {
                      const options = [...editing.options];
                      options[index] = event.target.value;
                      setEditing({ ...editing, options });
                    }}
                  />
                ))}
              </div>
            </Labeled>
            <div className="grid gap-4 md:grid-cols-2">
              <Labeled label="答案">
                <Input value={editing.answer.join(",")} onChange={(event) => setEditing({ ...editing, answer: event.target.value.split(",") })} placeholder="A 或 A,C" />
              </Labeled>
              <div className="flex items-end">
                <Button type="button" variant="outline" onClick={() => setEditing({ ...editing, options: [...editing.options, ""] })}>
                  <Plus className="mr-2 h-4 w-4" />
                  增加选项
                </Button>
              </div>
            </div>
            <Labeled label="解析">
              <Textarea value={editing.explanation} onChange={(event) => setEditing({ ...editing, explanation: event.target.value })} />
            </Labeled>
            <Button onClick={save} disabled={!editing.stem || !editing.knowledgePoint || !editing.explanation}>
              <Save className="mr-2 h-4 w-4" />
              保存题目
            </Button>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm">
          <CardHeader>
            <CardTitle>题库列表</CardTitle>
          </CardHeader>
          <CardContent className="max-h-[760px] space-y-3 overflow-auto">
            {allQuestions.map((question) => (
              <button
                key={question.id}
                className="w-full rounded-md border bg-white p-3 text-left transition hover:border-primary"
                onClick={() => setEditing(question)}
              >
                <div className="line-clamp-2 text-sm font-medium leading-6 text-slate-950">{question.stem}</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Badge variant="secondary">{question.knowledgePoint}</Badge>
                  <Badge variant="outline">{question.id.startsWith("custom") ? "自定义" : "JSON"}</Badge>
                </div>
              </button>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function Labeled({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="grid gap-2 text-sm font-medium text-slate-800">
      {label}
      {children}
    </label>
  );
}
