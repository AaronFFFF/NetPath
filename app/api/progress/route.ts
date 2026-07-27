import { and, desc, eq } from "drizzle-orm";
import { getChatGPTUser } from "@/app/chatgpt-auth";
import { getDb } from "@/db";
import { progress, users } from "@/db/schema";

const validTypes = new Set(["guide", "problem", "lab", "exam"]);
const validStatuses = new Set(["started", "attempted", "mastered"]);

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
    return Response.json({ progress: [] });
  }
}

export async function POST(request: Request) {
  const user = await getChatGPTUser();
  if (!user) return Response.json({ error: "Sign in required" }, { status: 401 });

  const payload = (await request.json()) as {
    itemType?: string;
    itemSlug?: string;
    status?: string;
    score?: number;
  };
  const itemType = payload.itemType?.trim() ?? "";
  const itemSlug = payload.itemSlug?.trim() ?? "";
  const status = payload.status?.trim() ?? "started";
  const score = Math.max(0, Math.min(100, Math.round(payload.score ?? 0)));

  if (!validTypes.has(itemType) || !validStatuses.has(status) || !itemSlug) {
    return Response.json({ error: "Invalid progress payload" }, { status: 400 });
  }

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

    const existing = await db
      .select({ id: progress.id, score: progress.score })
      .from(progress)
      .where(
        and(
          eq(progress.userEmail, user.email),
          eq(progress.itemType, itemType),
          eq(progress.itemSlug, itemSlug),
        ),
      )
      .limit(1);

    if (existing[0]) {
      await db
        .update(progress)
        .set({
          status,
          score: Math.max(score, existing[0].score),
          completedAt: status === "mastered" ? new Date().toISOString() : null,
          updatedAt: new Date().toISOString(),
        })
        .where(eq(progress.id, existing[0].id));
    } else {
      await db.insert(progress).values({
        userEmail: user.email,
        itemType,
        itemSlug,
        status,
        score,
        completedAt: status === "mastered" ? new Date().toISOString() : null,
      });
    }

    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "Progress storage is unavailable" }, { status: 503 });
  }
}
