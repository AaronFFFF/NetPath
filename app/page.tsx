import Link from "next/link";
import { Bi } from "@/components/Bi";
import { DomainRing } from "@/components/DomainRing";
import {
  certificationTracks,
  domains,
  labs,
  problems,
} from "@/lib/catalog";

export default function Home() {
  const featuredSlugs = [
    "tcp-udp-ipv4-subnetting-concept",
    "vlans-trunks-intervlan-troubleshoot",
    "ospfv2-single-area-apply",
  ];
  const featuredProblems = featuredSlugs
    .map((slug) => problems.find((problem) => problem.slug === slug))
    .filter((problem) => problem !== undefined);

  return (
    <main>
      <section className="hero section-shell">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="live-dot" />
            <Bi
              en="CCNA live · CCNP & CCIE next"
              zh="CCNA 已上線 · CCNP 與 CCIE 即將推出"
            />
          </div>
          <h1>
            <Bi
              en="Master networks. One challenge at a time."
              zh="逐個挑戰，掌握網絡技術。"
            />
          </h1>
          <p className="hero-lede">
            <Bi
              en="A practical path from first packet to expert-level thinking—clear bilingual guides, classified problems, real-device labs, and readiness tracking in one focused workspace."
              zh="從第一個封包走向專家級思維：清晰雙語指南、分類題目、真實設備實驗與備考進度，全都集中在一個專注空間。"
            />
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/learn">
              <Bi en="Start the CCNA path" zh="開始 CCNA 路線" />
              <span aria-hidden="true">→</span>
            </Link>
            <Link className="button button-ghost" href="/problems">
              <Bi en="Browse problems" zh="瀏覽題目" />
            </Link>
          </div>
          <div className="trust-row" aria-label="Platform summary">
            <div>
              <strong>24</strong>
              <span><Bi en="Guides" zh="指南" /></span>
            </div>
            <div>
              <strong>72</strong>
              <span><Bi en="Problems" zh="題目" /></span>
            </div>
            <div>
              <strong>12</strong>
              <span><Bi en="Labs" zh="實驗" /></span>
            </div>
            <div>
              <strong>3</strong>
              <span><Bi en="Mock exams" zh="模擬考試" /></span>
            </div>
          </div>
        </div>

        <div className="hero-console" aria-label="Network challenge preview">
          <div className="console-topbar">
            <div className="traffic-lights"><i /><i /><i /></div>
            <span>lab-06 / branch-router</span>
            <span className="console-status">● LIVE</span>
          </div>
          <div className="network-map" aria-hidden="true">
            <div className="map-grid" />
            <div className="map-line line-a" />
            <div className="map-line line-b" />
            <div className="map-line line-c" />
            <div className="map-node node-router"><span>R1</span><small>10.10.0.1</small></div>
            <div className="map-node node-switch"><span>SW1</span><small>VLAN 10,20</small></div>
            <div className="map-node node-client"><span>PC-A</span><small>10.10.10.20</small></div>
            <div className="packet packet-one" />
            <div className="packet packet-two" />
          </div>
          <div className="terminal-lines">
            <p><span>R1#</span> show ip route ospf</p>
            <p><b>O</b> 10.20.0.0/24 [110/2] via 10.10.0.2</p>
            <p><span>R1#</span> ping 10.20.0.10</p>
            <p>Success rate is <em>100 percent</em> (5/5)</p>
          </div>
          <div className="console-challenge">
            <div>
              <span className="pill pill-medium">MEDIUM</span>
              <strong><Bi en="Verify OSPF adjacency" zh="驗證 OSPF 鄰接關係" /></strong>
            </div>
            <span className="score-chip">+20 XP</span>
          </div>
        </div>
      </section>

      <section className="section-shell pathway-section">
        <div className="section-heading">
          <div>
            <span className="kicker"><Bi en="YOUR PATH" zh="你的路線" /></span>
            <h2><Bi en="Learn it. Prove it. Retain it." zh="學懂、證明、牢記。" /></h2>
          </div>
          <p>
            <Bi
              en="Every challenge links back to the exact concept you need, so a wrong answer becomes a useful next step."
              zh="每個挑戰都連接到你需要的概念，讓每次答錯都變成有效的下一步。"
            />
          </p>
        </div>
        <div className="pathway-grid">
          {[
            ["01", "Learn", "學習", "Build a clear model with beginner-friendly bilingual guides.", "以適合初學者的雙語指南建立清晰知識框架。", "/learn"],
            ["02", "Practice", "練習", "Solve classified problems with hints and instant explanations.", "解答分類題目，獲得提示及即時講解。", "/problems"],
            ["03", "Lab", "實驗", "Configure Packet Tracer or real gear, then verify output.", "使用 Packet Tracer 或真實設備設定，再驗證輸出。", "/labs"],
            ["04", "Exam", "考試", "Measure readiness with blueprint-weighted mock exams.", "透過按考綱比重設計的模擬試評估準備度。", "/exam"],
          ].map(([number, title, titleZh, body, bodyZh, href]) => (
            <Link className="path-card" href={href} key={number}>
              <span className="path-number">{number}</span>
              <h3><Bi en={title} zh={titleZh} /></h3>
              <p><Bi en={body} zh={bodyZh} /></p>
              <span className="text-link"><Bi en="Explore" zh="探索" /> ↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-shell track-section">
        <div className="section-heading">
          <div>
            <span className="kicker"><Bi en="GROW WITH NETPATH" zh="與 NETPATH 一起成長" /></span>
            <h2><Bi en="One foundation. Three certification levels." zh="一個基礎，三個認證級別。" /></h2>
          </div>
          <p>
            <Bi
              en="The platform starts with CCNA, while its track, objective, and difficulty model is ready to expand into CCNP and CCIE."
              zh="平台由 CCNA 開始，其路線、目標及難度模型已準備擴展至 CCNP 與 CCIE。"
            />
          </p>
        </div>
        <div className="track-grid">
          {certificationTracks.map((track, index) => (
            <article className={`track-card ${track.status}`} key={track.id}>
              <span className="track-index">0{index + 1}</span>
              <div>
                <small><Bi en={track.subtitle} zh={track.subtitleZh} /></small>
                <h3>{track.title}</h3>
                <p><Bi en={track.description} zh={track.descriptionZh} /></p>
              </div>
              <span className="track-status">
                {track.status === "active" ? <Bi en="Available now" zh="現已推出" /> : <Bi en="Roadmap" zh="發展路線" />}
              </span>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell blueprint-section">
        <div className="blueprint-card">
          <div className="blueprint-copy">
            <span className="kicker"><Bi en="BLUEPRINT COVERAGE" zh="考綱覆蓋" /></span>
            <h2><Bi en="Six domains. One connected system." zh="六大範疇，一個互相連繫的系統。" /></h2>
            <p>
              <Bi
                en="The CCNA path follows the current v1.1 weighting while showing how fundamentals, routing, security, services, and automation connect."
                zh="CCNA 路線依照目前 v1.1 比重編排，同時呈現基礎、路由、安全、服務與自動化之間的連繫。"
              />
            </p>
            <Link href="/learn" className="text-link"><Bi en="View full curriculum" zh="查看完整課程" /> →</Link>
          </div>
          <DomainRing />
          <div className="domain-legend">
            {domains.map((domain) => (
              <div key={domain.id}>
                <i style={{ background: domain.color }} />
                <span><Bi en={domain.title} zh={domain.titleZh} /></span>
                <strong>{domain.weight}%</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell challenge-section">
        <div className="section-heading">
          <div>
            <span className="kicker"><Bi en="TODAY'S SET" zh="今日題組" /></span>
            <h2><Bi en="Three problems. Real progress." zh="三道題目，實在進步。" /></h2>
          </div>
          <Link href="/problems" className="button button-ghost"><Bi en="All 72 problems" zh="全部 72 道題目" /></Link>
        </div>
        <div className="problem-preview-list">
          {featuredProblems.map((problem, index) => (
            <Link href={`/problems/${problem.slug}`} className="problem-row" key={problem.slug}>
              <span className="problem-index">0{index + 1}</span>
              <div className="problem-main">
                <strong><Bi en={problem.title} zh={problem.titleZh} /></strong>
                <span>{problem.topicCode} · <Bi en={problem.skill} zh={problem.skillZh} /></span>
              </div>
              <span className={`pill pill-${problem.difficulty.toLowerCase()}`}>{problem.difficulty}</span>
              <span className="problem-xp">+{problem.xp} XP</span>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-shell lab-callout">
        <div className="lab-copy">
          <span className="kicker"><Bi en="HANDS-ON, YOUR WAY" zh="按你的方式動手做" /></span>
          <h2><Bi en="Use Packet Tracer or real devices." zh="使用 Packet Tracer 或真實設備。" /></h2>
          <p>
            <Bi
              en="NetPath gives you the topology, objectives, checkpoints, and show commands. Paste output into the verifier for instant rule-based feedback."
              zh="NetPath 提供拓撲、目標、檢查點及 show 指令。把輸出貼入驗證器，即時獲得規則式回饋。"
            />
          </p>
          <Link href="/labs" className="button button-primary"><Bi en="Open the lab library" zh="開啟實驗庫" /> →</Link>
        </div>
        <div className="lab-stack">
          {labs.slice(0, 3).map((lab, index) => (
            <div className="mini-lab-card" key={lab.slug} style={{ "--card-index": index } as React.CSSProperties}>
              <span>{lab.number}</span>
              <div>
                <strong><Bi en={lab.title} zh={lab.titleZh} /></strong>
                <small>{lab.duration} min · {lab.devices.join(" + ")}</small>
              </div>
              <b>{lab.xp} XP</b>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell final-cta">
        <div>
          <span className="kicker"><Bi en="READY WHEN YOU ARE" zh="準備好就開始" /></span>
          <h2><Bi en="Your next packet starts here." zh="你的下一個封包，由這裡開始。" /></h2>
        </div>
        <Link href="/learn" className="button button-light"><Bi en="Begin with Network Fundamentals" zh="從網絡基礎開始" /> →</Link>
      </section>
    </main>
  );
}
