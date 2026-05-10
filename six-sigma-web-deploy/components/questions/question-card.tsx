"use client";

import { Badge } from "../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import type { Question } from "../../lib/types";

export function QuestionCard({
  question,
  selected,
  onChange,
  disabled = false
}: {
  question: Question;
  selected: string[];
  onChange: (selected: string[]) => void;
  disabled?: boolean;
}) {
  const multi = question.type === "multiple";

  function update(value: string) {
    if (disabled) return;
    if (multi) {
      onChange(selected.includes(value) ? selected.filter((item) => item !== value) : [...selected, value]);
    } else {
      onChange([value]);
    }
  }

  return (
    <Card className="border-slate-200 shadow-sm">
      <CardHeader>
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline">{typeLabel(question.type)}</Badge>
          <Badge variant="secondary">{question.knowledgePoint}</Badge>
          <Badge variant="secondary">{difficultyLabel(question.difficulty)}</Badge>
        </div>
        <CardTitle className="pt-3 leading-7">{question.stem}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {question.options.map((option, index) => {
          const value = String.fromCharCode(65 + index);
          const active = selected.includes(value);
          return (
            <button
              key={value}
              type="button"
              disabled={disabled}
              onClick={() => update(value)}
              className={`grid w-full grid-cols-[32px_1fr] items-start gap-3 rounded-md border p-3 text-left transition ${
                active ? "border-primary bg-teal-50" : "bg-white hover:border-primary"
              } ${disabled ? "cursor-default" : ""}`}
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-100 text-sm font-semibold text-slate-700">
                {value}
              </span>
              <span className="pt-0.5 text-sm leading-6 text-slate-700">{option}</span>
            </button>
          );
        })}
      </CardContent>
    </Card>
  );
}

export function typeLabel(type: Question["type"]) {
  return {
    single: "单选",
    multiple: "多选",
    true_false: "判断",
    calculation: "计算"
  }[type];
}

export function difficultyLabel(difficulty: Question["difficulty"]) {
  return {
    easy: "基础",
    medium: "中等",
    hard: "挑战"
  }[difficulty];
}
