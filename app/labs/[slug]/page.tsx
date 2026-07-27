import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bi } from "@/components/Bi";
import { LabTopology } from "@/components/LabTopology";
import { LabVerifier } from "@/components/LabVerifier";
import { getLab, labs } from "@/lib/catalog";
import { guides } from "@/lib/catalog";
import { loadPublishedItem } from "@/lib/public-content";

export function generateStaticParams() {
  return labs.map((lab) => ({ slug: lab.slug }));
}

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return { title: getLab(slug)?.title ?? "Lab" };
}

export default async function LabPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lab = await loadPublishedItem("lab", slug, labs);
  if (!lab) notFound();
  const guide = await loadPublishedItem("guide", lab.guideSlug, guides);

  return (
    <main className="lab-workspace">
      <header className="lab-hero section-shell">
        <div className="breadcrumb">
          <Link href="/labs"><Bi en="Labs" zh="實驗" /></Link><span>/</span><span>{lab.number}</span>
        </div>
        <div className="lab-title-row">
          <div>
            <div className="solver-meta">
              <span className={`pill pill-${lab.difficulty.toLowerCase()}`}>{lab.difficulty}</span>
              <span>{lab.topicCode}</span>
              <span>{lab.duration} min</span>
            </div>
            <h1><Bi en={lab.title} zh={lab.titleZh} /></h1>
            <p><Bi en={lab.summary} zh={lab.summaryZh} /></p>
          </div>
          <div className="lab-reward">
            <span><Bi en="Completion reward" zh="完成獎勵" /></span>
            <strong>+{lab.xp} XP</strong>
          </div>
        </div>
      </header>

      <div className="lab-detail-grid section-shell">
        <aside className="lab-sidebar">
          <div>
            <span className="kicker"><Bi en="DEVICE INVENTORY" zh="設備清單" /></span>
            {lab.devices.map((device) => <p key={device}><span>◇</span>{device}</p>)}
          </div>
          <div>
            <span className="kicker"><Bi en="PREREQUISITE GUIDE" zh="先備指南" /></span>
            {guide && <Link href={`/learn/${guide.slug}`}><Bi en={guide.title} zh={guide.titleZh} /> ↗</Link>}
          </div>
          <div className="safety-note">
            <strong><Bi en="Safe lab rule" zh="安全實驗規則" /></strong>
            <p><Bi en="Use a dedicated lab. Never test disruptive commands on a production network." zh="請使用專用實驗環境，切勿在生產網絡測試破壞性指令。" /></p>
          </div>
        </aside>

        <article className="lab-instructions">
          <section className="lab-brief">
            <span className="kicker">LAB QUESTION</span>
            <h2>What must you build and prove?</h2>
            <div className="lab-scenario">
              <strong>Scenario</strong>
              <p>{lab.scenario}</p>
            </div>
            <div className="lab-challenge">
              <strong>Your challenge</strong>
              <p>{lab.challenge}</p>
            </div>
            <h3>Technical requirements</h3>
            <ul className="lab-requirements">
              {lab.requirements.map((requirement) => (
                <li key={requirement}>{requirement}</li>
              ))}
            </ul>
          </section>

          <section>
            <span className="kicker"><Bi en="OBJECTIVES" zh="目標" /></span>
            <h2><Bi en="What you will prove" zh="你將證明甚麼" /></h2>
            <div className="objective-list">
              {lab.objectives.map((objective, index) => (
                <div key={objective}><span>0{index + 1}</span><p><Bi en={objective} zh={lab.objectivesZh[index]} /></p></div>
              ))}
            </div>
          </section>

          <section>
            <span className="kicker"><Bi en="TOPOLOGY" zh="拓撲" /></span>
            <h2><Bi en="Build the path before the configuration" zh="設定前先建立路徑" /></h2>
            <LabTopology slug={lab.slug} title={lab.title} />
          </section>

          <section>
            <span className="kicker"><Bi en="IMPLEMENTATION" zh="實作步驟" /></span>
            <h2><Bi en="Work from evidence, not guesses" zh="根據證據，而非猜測" /></h2>
            <div className="implementation-steps">
              {lab.steps.map((step, index) => (
                <div key={step}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <strong><Bi en={`Checkpoint ${index + 1}`} zh={`檢查點 ${index + 1}`} /></strong>
                    <p><Bi en={step} zh={lab.stepsZh[index]} /></p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <LabVerifier lab={lab} />

          <section>
            <span className="kicker">REFLECT AND EXPLAIN</span>
            <h2>Show that you understand the result</h2>
            <div className="checkpoint-list">
              {lab.reflectionQuestions.map((question, index) => (
                <div key={question}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{question}</p>
                </div>
              ))}
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
