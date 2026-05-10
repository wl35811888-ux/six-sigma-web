import "server-only";
import { promises as fs } from "fs";
import path from "path";
import chapters from "../data/chapters.json";
import questions from "../data/questions.json";
import type { Chapter, Question } from "./types";

export interface QuestionRepository {
  list(): Promise<Question[]>;
  findById(id: string): Promise<Question | undefined>;
}

export interface ChapterRepository {
  list(): Promise<Chapter[]>;
  findBySlug(slug: string): Promise<Chapter | undefined>;
}

class JsonQuestionRepository implements QuestionRepository {
  async list() {
    return questions as Question[];
  }

  async findById(id: string) {
    return (questions as Question[]).find((question) => question.id === id);
  }
}

class JsonChapterRepository implements ChapterRepository {
  async list() {
    return chapters as Chapter[];
  }

  async findBySlug(slug: string) {
    return (chapters as Chapter[]).find((chapter) => chapter.slug === slug);
  }
}

const questionRepository = new JsonQuestionRepository();
const chapterRepository = new JsonChapterRepository();

export function getQuestions() {
  return questionRepository.list();
}

export function getQuestionById(id: string) {
  return questionRepository.findById(id);
}

export function getChapters() {
  return chapterRepository.list();
}

export function getChapterBySlug(slug: string) {
  return chapterRepository.findBySlug(slug);
}

export async function getMarkdownContent(contentPath: string) {
  const absolutePath = path.join(process.cwd(), contentPath);
  return fs.readFile(absolutePath, "utf8");
}
