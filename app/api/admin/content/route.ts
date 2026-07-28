import { desc, eq, max } from "drizzle-orm";
import { getChatGPTUser } from "@/app/chatgpt-auth";
import { getDb } from "@/db";
import { contentItems, contentRevisions } from "@/db/schema";
import { ensureEditorAccess } from "@/lib/authz";
import { exams, guides, labs, problems } from "@/lib/catalog";

export const dynamic = "force-dynamic";

const noStoreHeaders = {
  "Cache-Control": "private, no-store, max-age=0",
};

async function requireEditor() {
  const user = await getChatGPTUser();
  if (!user) return null;
  const access = await ensureEditorAccess(user);
  if (!access.allowed) return null;
  return { user, role: access.role };
}

function starterItems(email: string) {
  return [
    ...guides.map((item) => ({
      id: `starter:guide:${item.slug}`,
      kind: "guide" as const,
      track: "ccna",
      slug: item.slug,
      status: "published" as const,
      domain: item.domain,
      difficulty: item.level,
      titleEn: item.title,
      titleZh: item.titleZh,
      summaryEn: item.summary,
      summaryZh: item.summaryZh,
      payloadJson: JSON.stringify(item),
      createdBy: email,
      updatedBy: email,
      publishedAt: new Date().toISOString(),
    })),
    ...problems.map((item) => ({
      id: `starter:problem:${item.slug}`,
      kind: "problem" as const,
      track: "ccna",
      slug: item.slug,
      status: "published" as const,
      domain: item.domain,
      difficulty: item.difficulty,
      titleEn: item.title,
      titleZh: item.titleZh,
      summaryEn: item.prompt,
      summaryZh: item.promptZh,
      payloadJson: JSON.stringify(item),
      createdBy: email,
      updatedBy: email,
      publishedAt: new Date().toISOString(),
    })),
    ...labs.map((item) => ({
      id: `starter:lab:${item.slug}`,
      kind: "lab" as const,
      track: "ccna",
      slug: item.slug,
      status: "published" as const,
      domain: item.domain,
      difficulty: item.difficulty,
      titleEn: item.title,
      titleZh: item.titleZh,
      summaryEn: item.summary,
      summaryZh: item.summaryZh,
      payloadJson: JSON.stringify(item),
      createdBy: email,
      updatedBy: email,
      publishedAt: new Date().toISOString(),
    })),
    ...exams.map((item) => ({
      id: `starter:exam:${item.slug}`,
      kind: "exam" as const,
      track: "ccna",
      slug: item.slug,
      status: "published" as const,
      domain: "all",
      difficulty: item.level,
      titleEn: item.title,
      titleZh: item.titleZh,
      summaryEn: item.description,
      summaryZh: item.descriptionZh,
      payloadJson: JSON.stringify(item),
      createdBy: email,
      updatedBy: email,
      publishedAt: new Date().toISOString(),
    })),
  ];
}

async function addRevision(id: string, email: string) {
  const db = getDb();
  const [item] = await db
    .select()
    .from(contentItems)
    .where(eq(contentItems.id, id))
    .limit(1);
  if (!item) return;
  const [current] = await db
    .select({ revision: max(contentRevisions.revision) })
    .from(contentRevisions)
    .where(eq(contentRevisions.contentId, id));
  await db.insert(contentRevisions).values({
    contentId: id,
    revision: (current.revision ?? 0) + 1,
    snapshotJson: JSON.stringify(item),
    authorEmail: email,
  });
}

export async function GET() {
  const editor = await requireEditor();
  if (!editor) {
    return Response.json(
      { error: "Editor access required" },
      { status: 403, headers: noStoreHeaders },
    );
  }
  try {
    const items = await getDb()
      .select()
      .from(contentItems)
      .orderBy(desc(contentItems.updatedAt))
      .limit(250);
    return Response.json({ items }, { headers: noStoreHeaders });
  } catch {
    return Response.json(
      { error: "Content storage is unavailable" },
      { status: 503, headers: noStoreHeaders },
    );
  }
}

export async function POST(request: Request) {
  const editor = await requireEditor();
  if (!editor) return Response.json({ error: "Editor access required" }, { status: 403 });
  const payload = (await request.json()) as Record<string, unknown>;

  try {
    const db = getDb();
    if (payload.action === "import-starter") {
      const items = starterItems(editor.user.email);
      for (let index = 0; index < items.length; index += 6) {
        await db
          .insert(contentItems)
          .values(items.slice(index, index + 6))
          .onConflictDoNothing();
      }
      return Response.json({ imported: items.length });
    }

    if (payload.action === "save") {
      const kind = String(payload.kind ?? "");
      const slug = String(payload.slug ?? "").trim();
      const titleEn = String(payload.titleEn ?? "").trim();
      const summaryEn = String(payload.summaryEn ?? "").trim();
      if (!["guide", "problem", "lab", "exam"].includes(kind) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || !titleEn || !summaryEn) {
        return Response.json({ error: "Complete the English fields and use a valid slug." }, { status: 400 });
      }
      const id = `custom:${kind}:${slug}`;
      await db
        .insert(contentItems)
        .values({
          id,
          kind: kind as "guide" | "problem" | "lab" | "exam",
          slug,
          titleEn,
          titleZh: "",
          summaryEn,
          summaryZh: "",
          status: "draft",
          payloadJson: JSON.stringify({ title: titleEn, summary: summaryEn }),
          createdBy: editor.user.email,
          updatedBy: editor.user.email,
        })
        .onConflictDoUpdate({
          target: contentItems.id,
          set: {
            titleEn,
            summaryEn,
            updatedBy: editor.user.email,
            updatedAt: new Date().toISOString(),
          },
        });
      await addRevision(id, editor.user.email);
      return Response.json({ id }, { status: 201 });
    }

    return Response.json({ error: "Unknown action" }, { status: 400 });
  } catch {
    return Response.json({ error: "Content storage is unavailable" }, { status: 503 });
  }
}

export async function PATCH(request: Request) {
  const editor = await requireEditor();
  if (!editor) return Response.json({ error: "Editor access required" }, { status: 403 });
  const payload = (await request.json()) as { id?: string; status?: string };
  const id = payload.id?.trim() ?? "";
  const status = payload.status?.trim() ?? "";
  if (!id || !["draft", "review", "published", "archived"].includes(status)) {
    return Response.json({ error: "Invalid status change" }, { status: 400 });
  }
  if (status === "published" && editor.role === "editor") {
    return Response.json({ error: "Reviewer or owner approval required" }, { status: 403 });
  }
  if (status === "published" && id.startsWith("custom:")) {
    return Response.json(
      { error: "Custom drafts need complete structured lesson content before publishing." },
      { status: 400 },
    );
  }
  try {
    await getDb()
      .update(contentItems)
      .set({
        status: status as "draft" | "review" | "published" | "archived",
        updatedBy: editor.user.email,
        updatedAt: new Date().toISOString(),
        publishedAt: status === "published" ? new Date().toISOString() : null,
      })
      .where(eq(contentItems.id, id));
    await addRevision(id, editor.user.email);
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "Status update failed" }, { status: 503 });
  }
}
