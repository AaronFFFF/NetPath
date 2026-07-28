import type { Metadata } from "next";
import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { requireChatGPTUser } from "@/app/chatgpt-auth";
import { getDb } from "@/db";
import { examAttempts, progress, users } from "@/db/schema";
import { domains, guides, labs, problems } from "@/lib/catalog";

export const metadata: Metadata = { title: "Dashboard" };
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await requireChatGPTUser("/dashboard");
  let xp = 0;
  let progressRows: (typeof progress.$inferSelect)[] = [];
  let latestExam: typeof examAttempts.$inferSelect | undefined;

  try {
    const db = getDb();
    const [[profile], savedProgress, recentExams] = await Promise.all([
      db.select().from(users).where(eq(users.email, user.email)).limit(1),
      db.select().from(progress).where(eq(progress.userEmail, user.email)),
      db
        .select()
        .from(examAttempts)
        .where(eq(examAttempts.userEmail, user.email))
        .orderBy(desc(examAttempts.createdAt))
        .limit(1),
    ]);
    xp = profile?.xp ?? 0;
    progressRows = savedProgress;
    latestExam = recentExams[0];
  } catch {
    // The dashboard remains usable if local development has no D1 binding.
  }

  const mastered = new Set(
    progressRows
      .filter((item) => item.status === "mastered")
      .map((item) => `${item.itemType}:${item.itemSlug}`),
  );
  const solvedProblems = problems.filter((problem) =>
    mastered.has(`problem:${problem.slug}`),
  ).length;
  const verifiedLabs = labs.filter((lab) =>
    mastered.has(`lab:${lab.slug}`),
  ).length;
  const domainProgress = domains.map((domain) => {
    const domainProblems = problems.filter((problem) => problem.domain === domain.id);
    const solved = domainProblems.filter((problem) =>
      mastered.has(`problem:${problem.slug}`),
    ).length;
    return {
      ...domain,
      percent: Math.round((solved / domainProblems.length) * 100),
    };
  });
  const weakestDomain = [...domainProgress].sort(
    (a, b) => a.percent - b.percent,
  )[0];
  const recommendedGuide =
    guides.find((guide) => guide.domain === weakestDomain.id) ?? guides[0];

  return (
    <main className="page-shell dashboard-page">
      <section className="dashboard-welcome">
        <div>
          <span className="kicker">WELCOME BACK</span>
          <h1>Keep the path moving, {user.displayName.split(" ")[0]}.</h1>
          <p>
            Your next recommendation is based on the domain with the least
            completed problem practice.
          </p>
        </div>
        <Link href={`/learn/${recommendedGuide.slug}`} className="button button-primary">
          Continue learning →
        </Link>
      </section>
      <section className="dashboard-stats">
        <article><span>◆</span><strong>{progressRows.length}</strong><small>Saved activities</small></article>
        <article><span>↑</span><strong>{xp} XP</strong><small>Total earned</small></article>
        <article><span>✓</span><strong>{solvedProblems} / {problems.length}</strong><small>Problems mastered</small></article>
        <article><span>◇</span><strong>{verifiedLabs} / {labs.length}</strong><small>Labs verified</small></article>
      </section>
      <section className="dashboard-grid">
        <article className="progress-card">
          <div className="section-heading">
            <div><span className="kicker">DOMAIN PROGRESS</span><h2>Your CCNA map</h2></div>
          </div>
          <div className="dashboard-domains">
            {domainProgress.map((domain) => (
              <div key={domain.id}>
                <span><i style={{ background: domain.color }} />{domain.title}</span>
                <b><i style={{ width: `${domain.percent}%` }} /></b>
                <strong>{domain.percent}%</strong>
              </div>
            ))}
          </div>
        </article>
        <article className="recommended-card">
          <span className="kicker">RECOMMENDED NEXT</span>
          <h2>{recommendedGuide.title}</h2>
          <p>{recommendedGuide.summary}</p>
          <Link href={`/learn/${recommendedGuide.slug}`} className="button button-outline">
            Open guide →
          </Link>
          <hr />
          <strong>Latest exam</strong>
          <p>
            {latestExam
              ? `${latestExam.score}% on ${latestExam.examSlug.replaceAll("-", " ")}`
              : "No saved exam attempt yet."}
          </p>
        </article>
      </section>
    </main>
  );
}
