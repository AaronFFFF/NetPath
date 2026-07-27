import type { Metadata } from "next";
import { requireChatGPTUser } from "@/app/chatgpt-auth";
import { AdminEditor } from "@/components/AdminEditor";
import { ensureEditorAccess } from "@/lib/authz";

export const metadata: Metadata = { title: "Content editor" };
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const user = await requireChatGPTUser("/admin");
  const access = await ensureEditorAccess(user);

  if (!access.allowed) {
    return (
      <main className="page-shell access-denied">
        <span aria-hidden="true">🔒</span>
        <h1>Editor access required</h1>
        <p>
          Ask a NetPath owner to add your signed-in account as an editor or
          reviewer.
        </p>
      </main>
    );
  }

  return (
    <main className="page-shell admin-page">
      <section className="page-hero compact">
        <div>
          <span className="kicker">NETPATH STUDIO</span>
          <h1>Publish knowledge with care.</h1>
          <p>
            Every item requires technical review and an explicit publishing
            state before it can appear in the learning library.
          </p>
        </div>
        <div className="editor-role">
          <span>{access.role}</span>
          <strong>{user.displayName}</strong>
          <small>{user.email}</small>
        </div>
      </section>
      <AdminEditor />
    </main>
  );
}
