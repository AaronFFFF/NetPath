import { and, eq, sql } from "drizzle-orm";
import { getChatGPTUser } from "@/app/chatgpt-auth";
import { getDb } from "@/db";
import { examAttempts, progress, users } from "@/db/schema";
import { domains, exams, problems } from "@/lib/catalog";
import { scoreExam, selectExamProblems } from "@/lib/exam";

export async function POST(request: Request) {
  const user = await getChatGPTUser();
  if (!user) return Response.json({ error: "Sign in required" }, { status: 401 });

  const payload = (await request.json()) as {
    examSlug?: string;
    answers?: Record<string, number>;
    elapsedSeconds?: number;
  };
  const exam = exams.find((item) => item.slug === payload.examSlug);
  if (!exam || !payload.answers) {
    return Response.json({ error: "Invalid exam attempt" }, { status: 400 });
  }

  const selected = selectExamProblems(exam, domains, problems);
  const result = scoreExam(selected, payload.answers, domains);
  const elapsedSeconds = Math.max(
    0,
    Math.min(exam.minutes * 60, Math.round(payload.elapsedSeconds ?? 0)),
  );

  try {
    const db = getDb();
    await db
      .insert(users)
      .values({ email: user.email, displayName: user.displayName })
      .onConflictDoUpdate({
        target: users.email,
        set: {
          displayName: user.displayName,
          updatedAt: new Date().toISOString(),
        },
      });

    await db.insert(examAttempts).values({
      userEmail: user.email,
      examSlug: exam.slug,
      answersJson: JSON.stringify(payload.answers),
      domainScoresJson: JSON.stringify(result.domainResults),
      score: result.percent,
      elapsedSeconds,
    });

    const [existing] = await db
      .select({ id: progress.id, score: progress.score, status: progress.status })
      .from(progress)
      .where(
        and(
          eq(progress.userEmail, user.email),
          eq(progress.itemType, "exam"),
          eq(progress.itemSlug, exam.slug),
        ),
      )
      .limit(1);
    const mastered = result.percent >= 70;
    const status = mastered ? "mastered" : "attempted";
    const firstPass = mastered && existing?.status !== "mastered";

    if (existing) {
      const storedStatus = existing.status === "mastered" ? "mastered" : status;
      await db
        .update(progress)
        .set({
          status: storedStatus,
          score: Math.max(existing.score, result.percent),
          ...(mastered ? { completedAt: new Date().toISOString() } : {}),
          updatedAt: new Date().toISOString(),
        })
        .where(eq(progress.id, existing.id));
    } else {
      await db.insert(progress).values({
        userEmail: user.email,
        itemType: "exam",
        itemSlug: exam.slug,
        status,
        score: result.percent,
        completedAt: mastered ? new Date().toISOString() : null,
      });
    }

    if (firstPass) {
      await db
        .update(users)
        .set({ xp: sql`${users.xp} + 100`, updatedAt: new Date().toISOString() })
        .where(eq(users.email, user.email));
    }

    return Response.json({ ...result, elapsedSeconds });
  } catch {
    return Response.json({ error: "Exam storage is unavailable" }, { status: 503 });
  }
}
