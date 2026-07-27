import { notFound } from "next/navigation";
import { ExamRunner } from "@/components/ExamRunner";
import { exams, problems } from "@/lib/catalog";

export function generateStaticParams() {
  return exams.map((exam) => ({ slug: exam.slug }));
}

export default async function ExamRunPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exam = exams.find((item) => item.slug === slug);
  if (!exam) notFound();
  return (
    <main className="exam-workspace page-shell">
      <ExamRunner
        title={exam.title}
        titleZh={exam.titleZh}
        minutes={exam.minutes}
        problems={problems.slice(0, exam.questions)}
      />
    </main>
  );
}
