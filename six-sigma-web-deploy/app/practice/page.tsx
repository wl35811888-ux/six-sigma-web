import { QuestionPractice } from "../../components/questions/question-practice";
import { getQuestions } from "../../lib/repositories";

export default async function PracticePage() {
  const questions = await getQuestions();
  return <QuestionPractice questions={questions} />;
}
