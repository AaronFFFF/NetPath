"use client";

import { useEffect, useState } from "react";
import { Bi } from "./Bi";

type ContentItem = {
  id: string;
  kind: string;
  slug: string;
  status: string;
  titleEn: string;
  titleZh: string;
  updatedAt: string;
};

export function AdminEditor() {
  const [items, setItems] = useState<ContentItem[]>([]);
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({
    kind: "guide",
    slug: "",
    titleEn: "",
    titleZh: "",
    summaryEn: "",
    summaryZh: "",
  });

  async function refresh() {
    const response = await fetch("/api/admin/content");
    if (response.ok) {
      const data = (await response.json()) as { items: ContentItem[] };
      setItems(data.items);
    }
  }

  useEffect(() => {
    void refresh();
  }, []);

  async function importStarter() {
    setMessage("Importing...");
    const response = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action: "import-starter" }),
    });
    const data = (await response.json()) as { imported?: number; error?: string };
    setMessage(response.ok ? `${data.imported} starter items ready for editing.` : data.error ?? "Import failed.");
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
      setForm({ kind: "guide", slug: "", titleEn: "", titleZh: "", summaryEn: "", summaryZh: "" });
      await refresh();
    }
  }

  async function changeStatus(id: string, status: string) {
    const response = await fetch("/api/admin/content", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    setMessage(response.ok ? `Content moved to ${status}.` : "Status update failed.");
    if (response.ok) await refresh();
  }

  return (
    <div className="admin-grid">
      <section className="admin-list">
        <div className="admin-toolbar">
          <div>
            <span className="kicker"><Bi en="CONTENT LIBRARY" zh="內容庫" /></span>
            <h2><Bi en="Draft, review, publish" zh="草稿、審核、發布" /></h2>
          </div>
          <button type="button" className="button button-outline" onClick={importStarter}>
            <Bi en="Import starter library" zh="匯入初始內容庫" />
          </button>
        </div>
        <div className="editor-steps">
          {["draft", "review", "published"].map((status, index) => (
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
                <small>{item.titleZh} · {item.slug}</small>
              </div>
              <span className={`content-status ${item.status}`}>{item.status}</span>
              <select value={item.status} onChange={(event) => void changeStatus(item.id, event.target.value)}>
                <option value="draft">Draft</option>
                <option value="review">In review</option>
                <option value="published">Published</option>
              </select>
            </div>
          ))}
          {items.length === 0 && (
            <div className="empty-state">
              <strong><Bi en="The editorial library is empty" zh="編輯內容庫目前為空" /></strong>
              <p><Bi en="Import the 111 starter items, then edit and review them here." zh="匯入 111 個初始項目，再於這裡編輯及審核。" /></p>
            </div>
          )}
        </div>
      </section>
      <form className="admin-form" onSubmit={saveDraft}>
        <span className="kicker"><Bi en="NEW CONTENT" zh="新增內容" /></span>
        <h2><Bi en="Create a bilingual draft" zh="建立雙語草稿" /></h2>
        <label>
          <span><Bi en="Content type" zh="內容類型" /></span>
          <select value={form.kind} onChange={(event) => setForm({ ...form, kind: event.target.value })}>
            <option value="guide">Guide</option>
            <option value="problem">Problem</option>
            <option value="lab">Lab</option>
            <option value="exam">Exam</option>
          </select>
        </label>
        <label>
          <span>Slug</span>
          <input required value={form.slug} onChange={(event) => setForm({ ...form, slug: event.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-") })} placeholder="ospf-neighbor-states" />
        </label>
        <label>
          <span>English title</span>
          <input required value={form.titleEn} onChange={(event) => setForm({ ...form, titleEn: event.target.value })} />
        </label>
        <label>
          <span>繁體中文標題</span>
          <input required value={form.titleZh} onChange={(event) => setForm({ ...form, titleZh: event.target.value })} />
        </label>
        <label>
          <span>English summary</span>
          <textarea required value={form.summaryEn} onChange={(event) => setForm({ ...form, summaryEn: event.target.value })} />
        </label>
        <label>
          <span>繁體中文摘要</span>
          <textarea required value={form.summaryZh} onChange={(event) => setForm({ ...form, summaryZh: event.target.value })} />
        </label>
        <button className="button button-primary" type="submit">
          <Bi en="Save draft" zh="儲存草稿" /> →
        </button>
        {message && <p className="form-message">{message}</p>}
      </form>
    </div>
  );
}
