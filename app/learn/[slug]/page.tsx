import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bi } from "@/components/Bi";
import { getDomain, getGuide, guides, labs, problems } from "@/lib/catalog";
import { getGuideExample } from "@/lib/guide-examples";
import { loadPublishedCatalog, loadPublishedItem } from "@/lib/public-content";

type GuideSource = {
  label: string;
  labelZh: string;
  href: string;
};

const blueprintSource: GuideSource = {
  label: "Cisco CCNA 200-301 v1.1 exam topics",
  labelZh: "Cisco CCNA 200-301 v1.1 考試主題",
  href: "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf",
};

const domainSources: Record<string, GuideSource[]> = {
  fundamentals: [
    blueprintSource,
    {
      label: "RFC 8200 — Internet Protocol, Version 6",
      labelZh: "RFC 8200 — 網際網路協定第六版",
      href: "https://www.rfc-editor.org/info/rfc8200/",
    },
  ],
  access: [
    blueprintSource,
    {
      label: "Cisco Spanning Tree Protocol documentation",
      labelZh: "Cisco 生成樹協定技術文件",
      href: "https://www.cisco.com/c/en/us/tech/lan-switching/spanning-tree-protocol/index.html",
    },
  ],
  connectivity: [
    blueprintSource,
    {
      label: "Cisco OSPF design and configuration guide",
      labelZh: "Cisco OSPF 設計及設定指南",
      href: "https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/13703-8.html",
    },
  ],
  services: [
    blueprintSource,
    {
      label: "RFC 2131 — Dynamic Host Configuration Protocol",
      labelZh: "RFC 2131 — 動態主機設定協定",
      href: "https://www.rfc-editor.org/info/rfc2131/",
    },
  ],
  security: [
    blueprintSource,
    {
      label: "Cisco IP access-list configuration guide",
      labelZh: "Cisco IP 存取控制清單設定指南",
      href: "https://www.cisco.com/c/en/us/support/docs/security/ios-firewall/23602-confaccesslists.html",
    },
  ],
  automation: [
    blueprintSource,
    {
      label: "Cisco DevNet networking and automation",
      labelZh: "Cisco DevNet 網絡及自動化",
      href: "https://developer.cisco.com/site/networking/",
    },
  ],
};

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  return { title: guide?.title ?? "Guide" };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [guide, visibleGuides, visibleProblems, visibleLabs] = await Promise.all([
    loadPublishedItem("guide", slug, guides),
    loadPublishedCatalog("guide", guides),
    loadPublishedCatalog("problem", problems),
    loadPublishedCatalog("lab", labs),
  ]);
  if (!guide) notFound();
  const domain = getDomain(guide.domain);
  const linkedProblems = visibleProblems.filter((problem) => problem.guideSlug === guide.slug);
  const linkedLabs = visibleLabs.filter((lab) => lab.guideSlug === guide.slug);
  const guideIndex = visibleGuides.findIndex((item) => item.slug === guide.slug);
  const prerequisite = guideIndex > 0 ? visibleGuides[Math.max(0, guideIndex - 1)] : null;
  const nextGuide = visibleGuides[guideIndex + 1];
  const sources = domainSources[guide.domain] ?? [blueprintSource];
  const example = getGuideExample(guide.slug);

  return (
    <main className="guide-page">
      <header className="guide-hero section-shell">
        <div className="breadcrumb">
          <Link href="/learn"><Bi en="Learn" zh="學習" /></Link>
          <span>/</span>
          <span><Bi en={domain?.title ?? "CCNA"} zh={domain?.titleZh ?? "CCNA"} /></span>
          <span>/</span>
          <span>{guide.topicCode}</span>
        </div>
        <div className="guide-title-row">
          <div>
            <div className="solver-meta">
              <span>{guide.level}</span>
              <span>{guide.minutes} min</span>
              <span>{linkedProblems.length} problems</span>
            </div>
            <h1><Bi en={guide.title} zh={guide.titleZh} /></h1>
            <p><Bi en={guide.summary} zh={guide.summaryZh} /></p>
          </div>
          <aside className="lesson-progress">
            <span>CCNA {domain?.code}</span>
            <strong>{String((guideIndex % 4) + 1).padStart(2, "0")} / 04</strong>
            <i><b style={{ width: `${(((guideIndex % 4) + 1) / 4) * 100}%` }} /></i>
          </aside>
        </div>
      </header>

      <div className="guide-layout section-shell">
        <aside className="guide-toc">
          <span className="kicker"><Bi en="IN THIS GUIDE" zh="本指南內容" /></span>
          <a href="#why"><Bi en="Why this matters" zh="為何重要" /></a>
          <a href="#mental-model"><Bi en="Mental model" zh="知識模型" /></a>
          <a href="#worked-example"><Bi en="Worked example" zh="逐步例子" /></a>
          <a href="#mistakes"><Bi en="Common mistakes" zh="常見錯誤" /></a>
          <a href="#checkpoint"><Bi en="Quick checkpoint" zh="快速檢查" /></a>
          <a href="#sources"><Bi en="Sources & review" zh="資料來源及審核" /></a>
          <div className="prerequisite-box">
            <strong><Bi en="Prerequisite" zh="先備知識" /></strong>
            {prerequisite ? (
              <Link href={`/learn/${prerequisite.slug}`}>
                <Bi en={prerequisite.title} zh={prerequisite.titleZh} /> ↗
              </Link>
            ) : (
              <span><Bi en="No prior networking knowledge required" zh="毋須預先具備網絡知識" /></span>
            )}
          </div>
        </aside>

        <article className="guide-article">
          <section id="why">
            <span className="article-number">01</span>
            <div>
              <span className="kicker"><Bi en="WHY THIS MATTERS" zh="為何重要" /></span>
              <h2><Bi en="Start with the job the network must do." zh="先理解網絡需要完成的工作。" /></h2>
              <p className="lead"><Bi en={guide.summary} zh={guide.summaryZh} /></p>
              <div className="beginner-note">
                <span>◎</span>
                <div>
                  <strong><Bi en="New learner note" zh="初學者提示" /></strong>
                  <p>
                    <Bi
                      en="Do not memorize commands first. Build the packet path in your head, name the decision each device makes, and then attach the command to that decision."
                      zh="不要先死記指令。先在腦中建立封包路徑，說出每台設備作出的決策，再把指令連接到該決策。"
                    />
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section id="mental-model">
            <span className="article-number">02</span>
            <div>
              <span className="kicker"><Bi en="MENTAL MODEL" zh="知識模型" /></span>
              <h2><Bi en="Three rules to anchor the topic" zh="掌握主題的三條規則" /></h2>
              <div className="fact-cards">
                {guide.facts.map((fact, index) => (
                  <article key={fact.heading}>
                    <span>0{index + 1}</span>
                    <h3><Bi en={fact.heading} zh={fact.headingZh} /></h3>
                    <p><Bi en={fact.body} zh={fact.bodyZh} /></p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="worked-example">
            <span className="article-number">03</span>
            <div>
              <span className="kicker"><Bi en="WORKED EXAMPLE" zh="逐步例子" /></span>
              <h2>{example.title}</h2>
              <div className="worked-example">
                <p className="example-context">{example.context}</p>
                <div className="example-topology">
                  {example.path.map((node, index) => (
                    <span className="example-path-node" key={node}>
                      <b>{node}</b>
                      {index < example.path.length - 1 && <i>→</i>}
                    </span>
                  ))}
                </div>
                <pre aria-label="Illustrative verification evidence">
                  <code>{example.evidence}</code>
                </pre>
                <div className="example-takeaway">
                  <strong>What the evidence proves</strong>
                  <p>{example.takeaway}</p>
                </div>
              </div>
            </div>
          </section>

          <section id="mistakes">
            <span className="article-number">04</span>
            <div>
              <span className="kicker"><Bi en="COMMON MISTAKES" zh="常見錯誤" /></span>
              <h2><Bi en="Tempting shortcuts that break the model" zh="會破壞知識模型的常見捷徑" /></h2>
              <div className="mistake-list">
                <div><span>×</span><p><Bi en="Memorizing one keyword without checking the operational state it should create." zh="只背一個關鍵字，卻沒有檢查它應產生的運作狀態。" /></p></div>
                <div><span>×</span><p><Bi en="Treating a true statement from a related topic as the answer to a different decision." zh="把相關主題中的正確陳述，錯當成另一個決策的答案。" /></p></div>
                <div><span>×</span><p><Bi en="Changing configuration before collecting evidence from both ends of the path." zh="在收集路徑兩端的證據前便更改設定。" /></p></div>
              </div>
            </div>
          </section>

          <section id="checkpoint">
            <span className="article-number">05</span>
            <div>
              <span className="kicker"><Bi en="QUICK CHECKPOINT" zh="快速檢查" /></span>
              <h2><Bi en="Can you explain it without the notes?" zh="你能不看筆記解釋嗎？" /></h2>
              <div className="checkpoint-list">
                {guide.facts.map((fact, index) => (
                  <div key={fact.heading}>
                    <span>0{index + 1}</span>
                    <p>
                      <Bi
                        en={`In your own words, explain “${fact.heading}” and name one command or observation that would verify it.`}
                        zh={`用自己的說話解釋「${fact.headingZh}」，並說出一個可驗證它的指令或觀察。`}
                      />
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="sources" className="guide-sources">
            <span className="article-number">06</span>
            <div>
              <span className="kicker">
                <Bi en="SOURCES & TECHNICAL REVIEW" zh="資料來源及技術審核" />
              </span>
              <h2>
                <Bi en="Learn from verifiable primary sources." zh="以可核實的一手資料學習。" />
              </h2>
              <p className="lead">
                <Bi
                  en="This guide is aligned to Cisco's published exam blueprint and checked against standards or official technical documentation."
                  zh="本指南依照 Cisco 公開考試藍圖編寫，並以標準文件或官方技術文件核對。"
                />
              </p>
              <div className="source-list">
                {sources.map((source) => (
                  <a
                    href={source.href}
                    key={source.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>↗</span>
                    <strong><Bi en={source.label} zh={source.labelZh} /></strong>
                  </a>
                ))}
              </div>
              <div className="review-note">
                <span><Bi en="Reviewed" zh="審核日期" /></span>
                <strong><Bi en="28 July 2026" zh="2026 年 7 月 28 日" /></strong>
                <p>
                  <Bi
                    en="Command behavior can vary by Cisco IOS or IOS XE release and platform. Verify release-specific details on the device documentation before production use."
                    zh="指令行為可能因 Cisco IOS、IOS XE 版本及平台而異。用於正式環境前，請查閱該設備版本的技術文件。"
                  />
                </p>
              </div>
            </div>
          </section>

          <section className="practice-next">
            <div>
              <span className="kicker"><Bi en="PROVE THE CONCEPT" zh="證明你已掌握" /></span>
              <h2><Bi en="Continue with practice" zh="繼續練習" /></h2>
              <div className="linked-practice">
                {linkedProblems.map((problem) => (
                  <Link href={`/problems/${problem.slug}`} key={problem.slug}>
                    <span className={`pill pill-${problem.difficulty.toLowerCase()}`}>{problem.difficulty}</span>
                    <strong><Bi en={problem.title} zh={problem.titleZh} /></strong>
                    <b>+{problem.xp} XP →</b>
                  </Link>
                ))}
                {linkedLabs.map((lab) => (
                  <Link href={`/labs/${lab.slug}`} key={lab.slug}>
                    <span className="pill pill-lab">LAB</span>
                    <strong><Bi en={lab.title} zh={lab.titleZh} /></strong>
                    <b>+{lab.xp} XP →</b>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </article>
      </div>

      {nextGuide && (
        <Link className="next-guide section-shell" href={`/learn/${nextGuide.slug}`}>
          <span><Bi en="NEXT GUIDE" zh="下一份指南" /></span>
          <strong><Bi en={nextGuide.title} zh={nextGuide.titleZh} /></strong>
          <b>→</b>
        </Link>
      )}
    </main>
  );
}
