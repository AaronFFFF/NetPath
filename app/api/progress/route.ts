import { and, desc, eq, sql } from "drizzle-orm";
import { getChatGPTUser } from "@/app/chatgpt-auth";
import { getDb } from "@/db";
import { progress, submissions, users } from "@/db/schema";
import { getLab, getProblem } from "@/lib/catalog";

const validTypes = new Set(["guide", "problem", "lab"]);

export async function GET() {
  const user = await getChatGPTUser();
  if (!user) return Response.json({ error: "Sign in required" }, { status: 401 });

  try {
    const rows = await getDb()
      .select()
      .from(progress)
      .where(eq(progress.userEmail, user.email))
      .orderBy(desc(progress.updatedAt));
    return Response.json({ progress: rows });
  } catch {
    return Response.json({ error: "Progress storage is unavailable" }, { status: 503 });
  }
}

export async function POST(request: Request) {
  const user = await getChatGPTUser();
  if (!user) return Response.json({ error: "Sign in required" }, { status: 401 });

  const payload = (await request.json()) as {
    itemType?: string;
    itemSlug?: string;
    answerIndex?: number;
    evidence?: string;
  };
  const itemType = payload.itemType?.trim() ?? "";
  const itemSlug = payload.itemSlug?.trim() ?? "";
  if (!validTypes.has(itemType) || !itemSlug) {
    return Response.json({ error: "Invalid progress payload" }, { status: 400 });
  }

  let correct = itemType === "guide";
  let score = correct ? 100 : 0;
  let answer: unknown = {};
  let xp = 0;

  if (itemType === "problem") {
    const problem = getProblem(itemSlug);
    if (!problem || !Number.isInteger(payload.answerIndex)) {
      return Response.json({ error: "Invalid problem submission" }, { status: 400 });
    }
    correct = payload.answerIndex === problem.answerIndex;
    score = correct ? 100 : 0;
    answer = { answerIndex: payload.answerIndex };
    xp = problem.xp;
  }

  if (itemType === "lab") {
    const lab = getLab(itemSlug);
    const evidence = payload.evidence?.trim() ?? "";
    if (!lab || !evidence) {
      return Response.json({ error: "Invalid lab evidence" }, { status: 400 });
    }
    const checks = lab.rules.map((rule) => {
      try {
        return new RegExp(rule.pattern, "im").test(evidence);
      } catch {
        return false;
      }
    });
    correct = checks.every(Boolean);
    score = Math.round((checks.filter(Boolean).length / checks.length) * 100);
    answer = { checks };
    xp = lab.xp;
  }

  const status = correct ? "mastered" : "attempted";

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

    const [existing] = await db
      .select({ id: progress.id, score: progress.score, status: progress.status })
      .from(progress)
      .where(
        and(
          eq(progress.userEmail, user.email),
          eq(progress.itemType, itemType),
          eq(progress.itemSlug, itemSlug),
        ),
      )
      .limit(1);
    const firstMastery = correct && existing?.status !== "mastered";

    if (existing) {
      const storedStatus = existing.status === "mastered" ? "mastered" : status;
      await db
        .update(progress)
        .set({
          status: storedStatus,
          score: Math.max(score, existing.score),
          ...(correct ? { completedAt: new Date().toISOString() } : {}),
          updatedAt: new Date().toISOString(),
        })
        .where(eq(progress.id, existing.id));
    } else {
      await db.insert(progress).values({
        userEmail: user.email,
        itemType,
        itemSlug,
        status,
        score,
        completedAt: correct ? new Date().toISOString() : null,
      });
    }

    if (itemType !== "guide") {
      await db.insert(submissions).values({
        userEmail: user.email,
        itemType,
        itemSlug,
        answerJson: JSON.stringify(answer),
        correct,
        score,
      });
    }

    if (firstMastery && xp > 0) {
      await db
        .update(users)
        .set({ xp: sql`${users.xp} + ${xp}`, updatedAt: new Date().toISOString() })
        .where(eq(users.email, user.email));
    }

    return Response.json({
      ok: true,
      correct,
      score,
      status: existing?.status === "mastered" ? "mastered" : status,
      xpAwarded: firstMastery ? xp : 0,
    });
  } catch {
    return Response.json({ error: "Progress storage is unavailable" }, { status: 503 });
  }
}
