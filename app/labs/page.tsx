import type { Metadata } from "next";
import Link from "next/link";
import { Bi } from "@/components/Bi";
import { getDomain, labs } from "@/lib/catalog";
import { loadPublishedCatalog } from "@/lib/public-content";

export const metadata: Metadata = {
  title: "Hands-on labs",
  description:
    "Guided Packet Tracer and real-device networking labs with pasted-output verification.",
};

export const dynamic = "force-dynamic";

export default async function LabsPage() {
  const visibleLabs = await loadPublishedCatalog("lab", labs);
  return (
    <main className="page-shell labs-page">
      <section className="page-hero compact">
        <div>
          <span className="kicker"><Bi en="CONFIGURE. VERIFY. EXPLAIN." zh="設定、驗證、解釋。" /></span>
          <h1><Bi en="Hands-on labs on your own tools." zh="使用你自己的工具進行實驗。" /></h1>
          <p>
            <Bi
              en="Build each topology in Packet Tracer, CML, or on real devices. NetPath supplies the plan and checks your evidence."
              zh="在 Packet Tracer、CML 或真實設備建立拓撲。NetPath 提供計劃並檢查你的證據。"
            />
          </p>
        </div>
        <div className="lab-mode-card">
          <span>◎</span>
          <div>
            <strong><Bi en="No browser simulator required" zh="毋須瀏覽器模擬器" /></strong>
            <p><Bi en="Your configurations stay on your lab platform." zh="你的設定保留在自己的實驗平台。" /></p>
          </div>
        </div>
      </section>

      <div className="lab-grid">
        {visibleLabs.map((lab, index) => {
          const domain = getDomain(lab.domain);
          return (
            <Link href={`/labs/${lab.slug}`} className="lab-card" key={lab.slug}>
              <div className="lab-card-top">
                <span>{lab.number}</span>
                <span className={`pill pill-${lab.difficulty.toLowerCase()}`}>{lab.difficulty}</span>
              </div>
              <div className="lab-icon" aria-hidden="true">
                <i /><i /><i />
                <b>{String(index + 1).padStart(2, "0")}</b>
              </div>
              <h2><Bi en={lab.title} zh={lab.titleZh} /></h2>
              <p><Bi en={lab.summary} zh={lab.summaryZh} /></p>
              <div className="lab-tags">
                <span style={{ color: domain?.color }}>{lab.topicCode}</span>
                <span>{lab.duration} min</span>
                <span>{lab.devices.length} groups</span>
              </div>
              <footer>
                <strong>+{lab.xp} XP</strong>
                <span><Bi en="Open lab" zh="開啟實驗" /> →</span>
              </footer>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
