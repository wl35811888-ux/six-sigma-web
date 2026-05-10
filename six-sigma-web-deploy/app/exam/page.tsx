import { ExamRunner } from "../../components/questions/exam-runner";
import { getQuestions } from "../../lib/repositories";

export default async function ExamPage() {
  const questions = await getQuestions();
  return <ExamRunner questions={questions} />;
}
