import { MistakeBook } from "../../components/questions/mistake-book";
import { getQuestions } from "../../lib/repositories";

export default async function MistakesPage() {
  const questions = await getQuestions();
  return <MistakeBook questions={questions} />;
}
