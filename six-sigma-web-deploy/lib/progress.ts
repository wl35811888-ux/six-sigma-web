import type { Chapter, Question, QuestionAttempt } from "./types";

export const ATTEMPTS_KEY = "caq-gb-attempts";
export const COMPLETED_CHAPTERS_KEY = "caq-gb-completed-chapters";
export const CUSTOM_QUESTIONS_KEY = "caq-gb-custom-questions";

export function isAnswerCorrect(question: Question, selected: string[]) {
  const expected = [...question.answer].sort();
  const actual = [...selected].sort();
  return expected.length === actual.length && expected.every((value, index) => value === actual[index]);
}

export function shuffle<T>(items: T[]) {
  return [...items].sort(() => Math.random() - 0.5);
}

export function getWeakPoints(questions: Question[], attempts: QuestionAttempt[]) {
  const stats = new Map<string, { total: number; wrong: number }>();
  attempts.forEach((attempt) => {
    const question = questions.find((item) => item.id === attempt.questionId);
    if (!question) return;
    const current = stats.get(question.knowledgePoint) ?? { total: 0, wrong: 0 };
    current.total += 1;
    if (!attempt.correct) current.wrong += 1;
    stats.set(question.knowledgePoint, current);
  });

  return Array.from(stats.entries())
    .map(([point, stat]) => ({ point, wrongRate: stat.total ? stat.wrong / stat.total : 0, ...stat }))
    .filter((item) => item.total > 0)
    .sort((a, b) => b.wrongRate - a.wrongRate)
    .slice(0, 5);
}

export function getDashboardStats(chapters: Chapter[], questions: Question[], attempts: QuestionAttempt[], completed: string[]) {
  const uniqueAttempted = new Set(attempts.map((attempt) => attempt.questionId));
  const correct = attempts.filter((attempt) => attempt.correct).length;
  return {
    chapterRate: chapters.length ? completed.length / chapters.length : 0,
    questionCoverage: questions.length ? uniqueAttempted.size / questions.length : 0,
    accuracy: attempts.length ? correct / attempts.length : 0,
    weakPoints: getWeakPoints(questions, attempts)
  };
}
