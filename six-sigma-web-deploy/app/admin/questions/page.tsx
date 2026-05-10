import { QuestionAdmin } from "../../../components/questions/question-admin";
import { getQuestions } from "../../../lib/repositories";

export default async function QuestionAdminPage() {
  const questions = await getQuestions();
  return <QuestionAdmin questions={questions} />;
}
