import { DashboardClient } from "../../components/learning/dashboard-client";
import { getChapters, getQuestions } from "../../lib/repositories";

export default async function DashboardPage() {
  const [chapters, questions] = await Promise.all([getChapters(), getQuestions()]);
  return <DashboardClient chapters={chapters} questions={questions} />;
}
