"use client";

import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "../ui/button";
import { COMPLETED_CHAPTERS_KEY } from "../../lib/progress";

export function ChapterCompleteButton({ chapterSlug }: { chapterSlug: string }) {
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem(COMPLETED_CHAPTERS_KEY) ?? "[]") as string[];
    setCompleted(stored.includes(chapterSlug));
  }, [chapterSlug]);

  function toggleCompleted() {
    const stored = JSON.parse(localStorage.getItem(COMPLETED_CHAPTERS_KEY) ?? "[]") as string[];
    const next = stored.includes(chapterSlug)
      ? stored.filter((slug) => slug !== chapterSlug)
      : [...stored, chapterSlug];
    localStorage.setItem(COMPLETED_CHAPTERS_KEY, JSON.stringify(next));
    setCompleted(next.includes(chapterSlug));
  }

  return (
    <Button className="mt-4 w-full" variant={completed ? "secondary" : "default"} onClick={toggleCompleted}>
      <CheckCircle2 className="mr-2 h-4 w-4" />
      {completed ? "已完成，可取消" : "标记为已完成"}
    </Button>
  );
}
