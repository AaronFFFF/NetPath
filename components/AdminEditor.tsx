"use client";

import { useEffect, useState } from "react";

type ContentItem = {
  id: string;
  kind: string;
  slug: string;
  status: string;
  titleEn: string;
  updatedAt: string;
};

export function AdminEditor() {
  const [items, setItems] = useState<ContentItem[]>([]);
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({
    kind: "guide",
    slug: "",
    titleEn: "",
    summaryEn: "",
  });

  async function refresh() {
    const response = await fetch("/api/admin/content", { cache: "no-store" });
    const data = (await response.json()) as {
      items?: ContentItem[];
      error?: string;
    };
    if (!response.ok) throw new Error(data.error ?? "Unable to load content.");
    setItems(data.items ?? []);
  }

  useEffect(() => {
    let cancelled = false;
    void fetch("/api/admin/content", { cache: "no-store" })
      .then(async (response) => {
        const data = (await response.json()) as {
          items?: ContentItem[];
          error?: string;
        };
        if (!response.ok) throw new Error(data.error ?? "Unable to load content.");
        if (!cancelled) setItems(data.items ?? []);
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setMessage(error instanceof Error ? error.message : "Unable to load content.");
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function importStarter() {
    setMessage("Importing...");
    const response = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action: "import-starter" }),
    });
    const data = (await response.json()) as { imported?: number; error?: string };
    setMessage(
      response.ok
        ? `${data.imported} starter records are available in the library.`
        : data.error ?? "Import failed.",
    );
    if (response.ok) await refresh();
  }

  async function saveDraft(event: React.FormEvent) {
    event.preventDefault();
    const response = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action: "save", ...form }),
    });
    const data = (await response.json()) as { error?: string };
    setMessage(response.ok ? "Draft saved." : data.error ?? "Save failed.");
    if (response.ok) {
      setForm({ kind: "guide", slug: "", titleEn: "", summaryEn: "" });
      await refresh();
    }
  }

  async function changeStatus(id: string, status: string) {
    const response = await fetch("/api/admin/content", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    const data = (await response.json()) as { error?: string };
    setMessage(
      response.ok
        ? `Content moved to ${status}.`
        : data.error ?? "Status update failed.",
    );
    if (response.ok) await refresh();
  }

  return (
    <div className="admin-grid">
      <section className="admin-list">
        <div className="admin-toolbar">
          <div>
            <span className="kicker">CONTENT LIBRARY</span>
            <h2>Draft, review, publish</h2>
          </div>
          <button
            type="button"
            className="button button-outline"
            onClick={importStarter}
          >
            Import starter library
          </button>
        </div>
        <div className="editor-steps">
          {["draft", "review", "published", "archived"].map((status, index) => (
            <div key={status}>
              <span>0{index + 1}</span>
              <strong>{status}</strong>
              <small>{items.filter((item) => item.status === status).length} items</small>
            </div>
          ))}
        </div>
        <div className="content-list">
          {items.map((item) => (
            <div key={item.id}>
              <span className="content-kind">{item.kind}</span>
              <div>
                <strong>{item.titleEn}</strong>
                <small>{item.slug}</small>
              </div>
              <span className={`content-status ${item.status}`}>{item.status}</span>
              <select
                aria-label={`Publishing state for ${item.titleEn}`}
                value={item.status}
                onChange={(event) => void changeStatus(item.id, event.target.value)}
              >
                <option value="draft">Draft</option>
                <option value="review">In review</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </select>
            </div>
          ))}
          {items.length === 0 && (
            <div className="empty-state">
              <strong>The editorial library is empty</strong>
              <p>
                Import the starter library, then review and publish its items here.
              </p>
            </div>
          )}
        </div>
      </section>

      <form className="admin-form" onSubmit={saveDraft}>
        <span className="kicker">NEW CONTENT</span>
        <h2>Create an English draft</h2>
        <label>
          <span>Content type</span>
          <select
            value={form.kind}
            onChange={(event) => setForm({ ...form, kind: event.target.value })}
          >
            <option value="guide">Guide</option>
            <option value="problem">Problem</option>
            <option value="lab">Lab</option>
            <option value="exam">Exam</option>
          </select>
        </label>
        <label>
          <span>Slug</span>
          <input
            required
            value={form.slug}
            onChange={(event) =>
              setForm({
                ...form,
                slug: event.target.value
                  .toLowerCase()
                  .replace(/[^a-z0-9-]/g, "-"),
              })
            }
            placeholder="ospf-neighbor-states"
          />
        </label>
        <label>
          <span>English title</span>
          <input
            required
            value={form.titleEn}
            onChange={(event) => setForm({ ...form, titleEn: event.target.value })}
          />
        </label>
        <label>
          <span>English summary</span>
          <textarea
            required
            value={form.summaryEn}
            onChange={(event) =>
              setForm({ ...form, summaryEn: event.target.value })
            }
          />
        </label>
        <button className="button button-primary" type="submit">
          Save draft →
        </button>
        {message && <p className="form-message">{message}</p>}
      </form>
    </div>
  );
}
