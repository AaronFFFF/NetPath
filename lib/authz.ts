import { count, eq } from "drizzle-orm";
import type { ChatGPTUser } from "@/app/chatgpt-auth";
import { getDb } from "@/db";
import { users } from "@/db/schema";

type EditorialRole = "owner" | "editor" | "reviewer";

export async function ensureEditorAccess(
  user: ChatGPTUser,
): Promise<{ allowed: boolean; role: EditorialRole | "learner" }> {
  try {
    const db = getDb();
    const existing = await db
      .select({ role: users.role })
      .from(users)
      .where(eq(users.email, user.email))
      .limit(1);

    if (existing[0]) {
      const role = existing[0].role;
      return {
        allowed: role === "owner" || role === "editor" || role === "reviewer",
        role,
      };
    }

    const [ownerCount] = await db
      .select({ value: count() })
      .from(users)
      .where(eq(users.role, "owner"));
    const role = ownerCount.value === 0 ? "owner" : "learner";

    await db.insert(users).values({
      email: user.email,
      displayName: user.displayName,
      role,
    });

    return { allowed: role === "owner", role };
  } catch {
    return { allowed: false, role: "learner" };
  }
}
