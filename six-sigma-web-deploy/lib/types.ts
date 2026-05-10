export type DmaicStage = "Define" | "Measure" | "Analyze" | "Improve" | "Control";

export type QuestionType = "single" | "multiple" | "true_false" | "calculation";

export type Difficulty = "easy" | "medium" | "hard";

export type Chapter = {
  slug: string;
  title: string;
  stage: DmaicStage;
  summary: string;
  contentPath: string;
  estimatedMinutes: number;
  knowledgePoints: string[];
};

export type Question = {
  id: string;
  type: QuestionType;
  stem: string;
  options: string[];
  answer: string[];
  explanation: string;
  knowledgePoint: string;
  difficulty: Difficulty;
  stage: DmaicStage;
};

export type QuestionAttempt = {
  questionId: string;
  selected: string[];
  correct: boolean;
  answeredAt: string;
};
