import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { contentItems } from "@/db/schema";

type ContentKind = "guide" | "problem" | "lab" | "exam";
type CatalogItem = { slug: string; title: string; summary?: string; prompt?: string };

export async function loadPublishedCatalog<T extends CatalogItem>(
  kind: ContentKind,
  fallback: T[],
): Promise<T[]> {
  try {
    const rows = await getDb()
      .select()
      .from(contentItems)
      .where(eq(contentItems.kind, kind));
    if (rows.length === 0) return fallback;

    const rowsBySlug = new Map(rows.map((row) => [row.slug, row]));
    const merged = fallback.flatMap((item) => {
      const row = rowsBySlug.get(item.slug);
      if (!row) return [item];
      if (row.status !== "published") return [];
      try {
        const payload = JSON.parse(row.payloadJson) as T;
        return [{
          ...item,
          ...payload,
          slug: row.slug,
          title: row.titleEn,
          ...(kind === "problem"
            ? { prompt: row.summaryEn }
            : { summary: row.summaryEn }),
        }];
      } catch {
        return [item];
      }
    });

    for (const row of rows) {
      if (
        row.status !== "published" ||
        fallback.some((item) => item.slug === row.slug)
      ) continue;
      try {
        const payload = JSON.parse(row.payloadJson) as T;
        if (payload.slug === row.slug && payload.title) merged.push(payload);
      } catch {
        // Incomplete custom drafts never enter the learner-facing catalog.
      }
    }
    return merged;
  } catch {
    return fallback;
  }
}

export async function loadPublishedItem<T extends CatalogItem>(
  kind: ContentKind,
  slug: string,
  fallback: T[],
) {
  return (await loadPublishedCatalog(kind, fallback)).find(
    (item) => item.slug === slug,
  );
}
