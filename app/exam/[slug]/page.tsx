import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExamRunner } from "@/components/ExamRunner";
import { domains, exams, problems } from "@/lib/catalog";
import { selectExamProblems } from "@/lib/exam";
import { loadPublishedCatalog, loadPublishedItem } from "@/lib/public-content";

export function generateStaticParams() {
  return exams.map((exam) => ({ slug: exam.slug }));
}

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const exam = exams.find((item) => item.slug === slug);
  return {
    title: exam?.title ?? "Mock exam",
    description: exam?.description,
  };
}

export default async function ExamRunPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [exam, visibleProblems] = await Promise.all([
    loadPublishedItem("exam", slug, exams),
    loadPublishedCatalog("problem", problems),
  ]);
  if (!exam) notFound();
  const selectedProblems = selectExamProblems(exam, domains, visibleProblems);
  return (
    <main className="exam-workspace page-shell">
      <ExamRunner
        examSlug={exam.slug}
        title={exam.title}
        minutes={exam.minutes}
        problems={selectedProblems}
        domains={domains}
      />
    </main>
  );
}
