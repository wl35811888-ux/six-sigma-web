import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Badge } from "../../../components/ui/badge";
import { Card, CardContent } from "../../../components/ui/card";
import { ChapterCompleteButton } from "../../../components/learning/chapter-complete-button";
import { getChapterBySlug, getChapters, getMarkdownContent } from "../../../lib/repositories";
import { markdownToHtml } from "../../../lib/markdown";

export async function generateStaticParams() {
  const chapters = await getChapters();
  return chapters.map((chapter) => ({ slug: chapter.slug }));
}

export default async function ChapterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const chapter = await getChapterBySlug(slug);
  if (!chapter) notFound();

  const markdown = await getMarkdownContent(chapter.contentPath);
  const html = markdownToHtml(markdown);

  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 lg:grid-cols-[1fr_320px] lg:px-8">
      <article className="rounded-md border bg-white p-5 shadow-sm sm:p-8">
        <Button asChild variant="ghost" className="mb-5 px-0">
          <Link href="/outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回学习大纲
          </Link>
        </Button>
        <Badge className="mb-4 bg-teal-50 text-teal-800 hover:bg-teal-50">{chapter.stage}</Badge>
        <div className="prose-quality" dangerouslySetInnerHTML={{ __html: html }} />
      </article>
      <aside className="space-y-4">
        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 font-semibold text-slate-950">
              <CheckCircle2 className="h-5 w-5 text-accent" />
              章节进度
            </div>
            <p className="mt-2 text-sm leading-6 text-slate-600">完成后会计入学习仪表盘，用于计算章节完成率。</p>
            <ChapterCompleteButton chapterSlug={chapter.slug} />
          </CardContent>
        </Card>
        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-5">
            <div className="font-semibold text-slate-950">知识点</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {chapter.knowledgePoints.map((point) => (
                <Badge key={point} variant="secondary">{point}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}
