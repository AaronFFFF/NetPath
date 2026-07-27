import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bi } from "@/components/Bi";
import { ProblemSolver } from "@/components/ProblemSolver";
import { getProblem, problems } from "@/lib/catalog";
import { guides } from "@/lib/catalog";
import { loadPublishedItem } from "@/lib/public-content";

export function generateStaticParams() {
  return problems.map((problem) => ({ slug: problem.slug }));
}

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return { title: getProblem(slug)?.title ?? "Problem" };
}

export default async function ProblemPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const problem = await loadPublishedItem("problem", slug, problems);
  if (!problem) notFound();
  const guide = await loadPublishedItem("guide", problem.guideSlug, guides);
  if (!guide) notFound();

  return (
    <main className="problem-workspace page-shell">
      <div className="workspace-bar">
        <Link href="/problems">← <Bi en="Problem set" zh="題目集" /></Link>
        <span>#{String(problem.number).padStart(2, "0")}</span>
        <Link href={`/learn/${guide.slug}`}><Bi en="Open guide" zh="開啟指南" /> ↗</Link>
      </div>
      <ProblemSolver problem={problem} guide={guide} />
    </main>
  );
}
