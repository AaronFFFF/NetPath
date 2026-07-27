import { sql } from "drizzle-orm";
import {
  index,
  integer,
  primaryKey,
  sqliteTable,
  text,
  uniqueIndex,
} from "drizzle-orm/sqlite-core";

export const users = sqliteTable("users", {
  email: text("email").primaryKey(),
  displayName: text("display_name").notNull(),
  role: text("role", { enum: ["learner", "editor", "reviewer", "owner"] })
    .notNull()
    .default("learner"),
  xp: integer("xp").notNull().default(0),
  streak: integer("streak").notNull().default(0),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const progress = sqliteTable(
  "progress",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    userEmail: text("user_email")
      .notNull()
      .references(() => users.email, { onDelete: "cascade" }),
    itemType: text("item_type").notNull(),
    itemSlug: text("item_slug").notNull(),
    status: text("status").notNull().default("started"),
    score: integer("score").notNull().default(0),
    completedAt: text("completed_at"),
    updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => [
    uniqueIndex("progress_user_item_unique").on(
      table.userEmail,
      table.itemType,
      table.itemSlug,
    ),
    index("progress_user_idx").on(table.userEmail),
  ],
);

export const submissions = sqliteTable(
  "submissions",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    userEmail: text("user_email")
      .notNull()
      .references(() => users.email, { onDelete: "cascade" }),
    itemType: text("item_type").notNull(),
    itemSlug: text("item_slug").notNull(),
    answerJson: text("answer_json").notNull().default("{}"),
    correct: integer("correct", { mode: "boolean" }).notNull().default(false),
    score: integer("score").notNull().default(0),
    createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => [index("submissions_user_idx").on(table.userEmail)],
);

export const examAttempts = sqliteTable(
  "exam_attempts",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    userEmail: text("user_email")
      .notNull()
      .references(() => users.email, { onDelete: "cascade" }),
    examSlug: text("exam_slug").notNull(),
    answersJson: text("answers_json").notNull().default("{}"),
    domainScoresJson: text("domain_scores_json").notNull().default("{}"),
    score: integer("score").notNull(),
    elapsedSeconds: integer("elapsed_seconds").notNull(),
    createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => [index("exam_attempts_user_idx").on(table.userEmail)],
);

export const contentItems = sqliteTable(
  "content_items",
  {
    id: text("id").primaryKey(),
    kind: text("kind", { enum: ["guide", "problem", "lab", "exam"] }).notNull(),
    track: text("track").notNull().default("ccna"),
    slug: text("slug").notNull(),
    status: text("status", {
      enum: ["draft", "review", "published", "archived"],
    })
      .notNull()
      .default("draft"),
    domain: text("domain").notNull().default(""),
    difficulty: text("difficulty").notNull().default(""),
    titleEn: text("title_en").notNull(),
    titleZh: text("title_zh").notNull(),
    summaryEn: text("summary_en").notNull().default(""),
    summaryZh: text("summary_zh").notNull().default(""),
    payloadJson: text("payload_json").notNull().default("{}"),
    createdBy: text("created_by").notNull(),
    updatedBy: text("updated_by").notNull(),
    createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
    updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
    publishedAt: text("published_at"),
  },
  (table) => [
    uniqueIndex("content_kind_slug_unique").on(table.kind, table.slug),
    index("content_status_idx").on(table.status),
  ],
);

export const contentRevisions = sqliteTable(
  "content_revisions",
  {
    contentId: text("content_id")
      .notNull()
      .references(() => contentItems.id, { onDelete: "cascade" }),
    revision: integer("revision").notNull(),
    snapshotJson: text("snapshot_json").notNull(),
    authorEmail: text("author_email").notNull(),
    createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => [
    primaryKey({ columns: [table.contentId, table.revision] }),
    index("content_revisions_content_idx").on(table.contentId),
  ],
);
