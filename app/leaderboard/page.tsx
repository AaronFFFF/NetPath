import type { Metadata } from "next";
import { desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { progress, users } from "@/db/schema";

export const metadata: Metadata = { title: "Leaderboard" };
export const dynamic = "force-dynamic";

export default async function LeaderboardPage() {
  let profiles: (typeof users.$inferSelect)[] = [];
  let masteredProblems: (typeof progress.$inferSelect)[] = [];
  try {
    const db = getDb();
    [profiles, masteredProblems] = await Promise.all([
      db.select().from(users).orderBy(desc(users.xp)).limit(25),
      db.select().from(progress).where(eq(progress.status, "mastered")),
    ]);
  } catch {
    // Local development can render an honest empty state without D1.
  }

  const leaders = profiles.map((profile, index) => ({
    rank: index + 1,
    name: profile.displayName,
    handle: profile.email.split("@")[0],
    xp: profile.xp,
    solved: masteredProblems.filter(
      (item) =>
        item.userEmail === profile.email && item.itemType === "problem",
    ).length,
  }));

  return (
    <main className="page-shell leaderboard-page">
      <section className="page-hero compact">
        <div>
          <span className="kicker">MASTERY RANKING</span>
          <h1>Consistency earns the ranking.</h1>
          <p>
            XP is awarded once for each mastered problem or verified lab.
            Repeated guessing does not generate additional XP.
          </p>
        </div>
      </section>

      {leaders.length > 0 ? (
        <>
          <section className="podium">
            {leaders.slice(0, 3).map((leader, index) => (
              <article key={leader.handle} className={`place-${index + 1}`}>
                <span>{String(leader.rank).padStart(2, "0")}</span>
                <div className="avatar">{leader.name[0]?.toUpperCase()}</div>
                <h2>{leader.name}</h2>
                <small>@{leader.handle}</small>
                <strong>{leader.xp.toLocaleString()} XP</strong>
              </article>
            ))}
          </section>
          <section className="ranking-table">
            <header>
              <span>#</span><span>Learner</span><span>XP</span><span>Problems mastered</span>
            </header>
            {leaders.map((leader) => (
              <div key={leader.handle}>
                <span>{String(leader.rank).padStart(2, "0")}</span>
                <span>
                  <i>{leader.name[0]?.toUpperCase()}</i>
                  <b>{leader.name}<small>@{leader.handle}</small></b>
                </span>
                <strong>{leader.xp.toLocaleString()}</strong>
                <span>{leader.solved}</span>
              </div>
            ))}
          </section>
        </>
      ) : (
        <section className="empty-state leaderboard-empty">
          <strong>No ranked learners yet</strong>
          <p>Master a problem or verify a lab to establish the first ranking.</p>
        </section>
      )}
    </main>
  );
}
