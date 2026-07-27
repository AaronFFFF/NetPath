import type { Metadata } from "next";
import { requireChatGPTUser } from "@/app/chatgpt-auth";
import { AdminEditor } from "@/components/AdminEditor";
import { Bi } from "@/components/Bi";
import { ensureEditorAccess } from "@/lib/authz";

export const metadata: Metadata = { title: "Content editor" };
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const user = await requireChatGPTUser("/admin");
  const access = await ensureEditorAccess(user);

  if (!access.allowed) {
    return (
      <main className="page-shell access-denied">
        <span>◇</span>
        <h1><Bi en="Editor access required" zh="需要編輯權限" /></h1>
        <p><Bi en="Ask a NetPath owner to add your signed-in account as an editor or reviewer." zh="請要求 NetPath 擁有者把你的登入帳戶加入為編輯者或審核者。" /></p>
      </main>
    );
  }

  return (
    <main className="page-shell admin-page">
      <section className="page-hero compact">
        <div>
          <span className="kicker"><Bi en="NETPATH STUDIO" zh="NETPATH 工作室" /></span>
          <h1><Bi en="Publish knowledge with care." zh="謹慎發布知識。" /></h1>
          <p><Bi en="Every item requires bilingual parity, technical review, and an explicit publishing state." zh="每個項目都需要雙語一致、技術審核及明確發布狀態。" /></p>
        </div>
        <div className="editor-role"><span>{access.role}</span><strong>{user.displayName}</strong><small>{user.email}</small></div>
      </section>
      <AdminEditor />
    </main>
  );
}
