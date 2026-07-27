import type { Metadata } from "next";
import Link from "next/link";
import { requireChatGPTUser } from "@/app/chatgpt-auth";
import { Bi } from "@/components/Bi";
import { domains, guides, problems } from "@/lib/catalog";

export const metadata: Metadata = { title: "Dashboard" };
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await requireChatGPTUser("/dashboard");
  return (
    <main className="page-shell dashboard-page">
      <section className="dashboard-welcome">
        <div>
          <span className="kicker"><Bi en="WELCOME BACK" zh="歡迎回來" /></span>
          <h1><Bi en={`Keep the path moving, ${user.displayName.split(" ")[0]}.`} zh={`繼續你的學習路線，${user.displayName.split(" ")[0]}。`} /></h1>
          <p><Bi en="Your next recommended step is a 20-minute routing-table lesson." zh="下一個建議步驟是 20 分鐘的路由表課堂。" /></p>
        </div>
        <Link href={`/learn/${guides[8].slug}`} className="button button-primary"><Bi en="Continue learning" zh="繼續學習" /> →</Link>
      </section>
      <section className="dashboard-stats">
        <article><span>◆</span><strong>0</strong><small><Bi en="Day streak" zh="連續日數" /></small></article>
        <article><span>◎</span><strong>0 XP</strong><small><Bi en="This week" zh="本週" /></small></article>
        <article><span>✓</span><strong>0 / 72</strong><small><Bi en="Problems solved" zh="已解答題目" /></small></article>
        <article><span>◇</span><strong>0 / 12</strong><small><Bi en="Labs verified" zh="已驗證實驗" /></small></article>
      </section>
      <section className="dashboard-grid">
        <article className="progress-card">
          <div className="section-heading"><div><span className="kicker"><Bi en="DOMAIN PROGRESS" zh="範疇進度" /></span><h2><Bi en="Your CCNA map" zh="你的 CCNA 地圖" /></h2></div></div>
          <div className="dashboard-domains">
            {domains.map((domain) => (
              <div key={domain.id}>
                <span><i style={{ background: domain.color }} /><Bi en={domain.title} zh={domain.titleZh} /></span>
                <b><i style={{ width: "0%" }} /></b>
                <strong>0%</strong>
              </div>
            ))}
          </div>
        </article>
        <article className="recommended-card">
          <span className="kicker"><Bi en="START HERE" zh="由這裡開始" /></span>
          <h2><Bi en={guides[0].title} zh={guides[0].titleZh} /></h2>
          <p><Bi en={guides[0].summary} zh={guides[0].summaryZh} /></p>
          <Link href={`/learn/${guides[0].slug}`} className="button button-outline"><Bi en="Open guide" zh="開啟指南" /> →</Link>
          <hr />
          <strong><Bi en="Then solve" zh="然後解答" /></strong>
          <Link href={`/problems/${problems[0].slug}`} className="mini-problem"><Bi en={problems[0].title} zh={problems[0].titleZh} /><span>+10 XP</span></Link>
        </article>
      </section>
    </main>
  );
}
