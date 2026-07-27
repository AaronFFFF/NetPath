import type { Metadata } from "next";
import Link from "next/link";
import { Bi } from "@/components/Bi";
import {
  certificationTracks,
  domains,
  guides,
  problems,
} from "@/lib/catalog";
import { loadPublishedCatalog } from "@/lib/public-content";

export const metadata: Metadata = {
  title: "Learn networking",
  description:
    "Follow a beginner-friendly networking path from CCNA foundations toward professional and expert study.",
};

export const dynamic = "force-dynamic";

export default async function LearnPage() {
  const [visibleGuides, visibleProblems] = await Promise.all([
    loadPublishedCatalog("guide", guides),
    loadPublishedCatalog("problem", problems),
  ]);
  return (
    <main className="page-shell learn-page">
      <section className="page-hero compact">
        <div>
          <span className="kicker"><Bi en="STRUCTURED LEARNING" zh="結構化學習" /></span>
          <h1><Bi en="Build knowledge that connects." zh="建立互相連繫的知識。" /></h1>
          <p>
            <Bi
              en="Start from first principles, see a worked example, check common mistakes, then prove the concept with a linked problem or lab."
              zh="由基本原理開始，查看逐步例子與常見錯誤，再以連結題目或實驗證明你已掌握概念。"
            />
          </p>
        </div>
        <div className="learning-loop">
          {[
            ["01", "Understand", "理解"],
            ["02", "See it", "看例子"],
            ["03", "Practise", "練習"],
            ["04", "Verify", "驗證"],
          ].map(([number, en, zh]) => (
            <div key={number}><span>{number}</span><strong><Bi en={en} zh={zh} /></strong></div>
          ))}
        </div>
      </section>

      <section className="beginner-launchpad" aria-labelledby="beginner-start">
        <div>
          <span className="kicker">START HERE — NO EXPERIENCE REQUIRED</span>
          <h2 id="beginner-start">Your zero-to-hero learning order</h2>
          <p>
            Begin with vocabulary and packet movement. Then add addressing,
            switching, routing, services, security, and automation in that
            order. Each stage depends on the mental model built before it.
          </p>
          <Link href="/learn/glossary" className="button button-primary">
            Open networking vocabulary →
          </Link>
        </div>
        <ol>
          <li><span>01</span><strong>Words and packet flow</strong><small>Learn device, frame, packet, address, subnet, and gateway.</small></li>
          <li><span>02</span><strong>Local networks</strong><small>Understand Ethernet, switching, VLANs, and wireless access.</small></li>
          <li><span>03</span><strong>Networks talking to networks</strong><small>Build IPv4/IPv6 addressing, routing tables, static routes, and OSPF.</small></li>
          <li><span>04</span><strong>Operate and protect</strong><small>Add DHCP, DNS, NAT, monitoring, secure access, ACLs, and automation.</small></li>
        </ol>
      </section>

      <section className="track-picker">
        {certificationTracks.map((track) => (
          <article className={track.status} key={track.id}>
            <div>
              <small><Bi en={track.subtitle} zh={track.subtitleZh} /></small>
              <h2>{track.title}</h2>
              <p><Bi en={track.description} zh={track.descriptionZh} /></p>
            </div>
            {track.status === "active" ? (
              <span className="status-live"><Bi en="Learning path live" zh="學習路線已上線" /></span>
            ) : (
              <span className="status-planned"><Bi en="Planned expansion" zh="計劃擴展" /></span>
            )}
          </article>
        ))}
      </section>

      <section className="curriculum">
        <div className="section-heading">
          <div>
            <span className="kicker">CCNA 200-301 v1.1</span>
            <h2><Bi en="Complete curriculum" zh="完整課程" /></h2>
          </div>
          <p>
            <Bi
              en={`${visibleGuides.length} guides mapped to the six current exam domains. Each guide links to classified recall, analysis, configuration, verification, or troubleshooting problems.`}
              zh="24 份指南對應六個目前考試範疇。每份指南連結三道分類題目。"
            />
          </p>
        </div>

        <div className="curriculum-domains">
          {domains.map((domain) => {
            const domainGuides = visibleGuides.filter((guide) => guide.domain === domain.id);
            return (
              <article className="domain-block" key={domain.id}>
                <header>
                  <span className="domain-code" style={{ color: domain.color }}>{domain.code}</span>
                  <div>
                    <h3><Bi en={domain.title} zh={domain.titleZh} /></h3>
                    <p><Bi en={domain.description} zh={domain.descriptionZh} /></p>
                  </div>
                  <span className="weight">{domain.weight}%</span>
                </header>
                <div className="guide-list">
                  {domainGuides.map((guide, index) => {
                    const linkedProblems = visibleProblems.filter((problem) => problem.guideSlug === guide.slug);
                    return (
                      <Link href={`/learn/${guide.slug}`} key={guide.slug}>
                        <span className="guide-order">{String(index + 1).padStart(2, "0")}</span>
                        <div>
                          <strong><Bi en={guide.title} zh={guide.titleZh} /></strong>
                          <small>{guide.topicCode} · {guide.minutes} min · {linkedProblems.length} problems</small>
                        </div>
                        <span className="guide-level">{guide.level}</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
