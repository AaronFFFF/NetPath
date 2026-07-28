import Link from "next/link";
import { DomainRing } from "@/components/DomainRing";
import {
  certificationTracks,
  domains,
  exams,
  guides,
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
            CCNA available now · CCNP and CCIE planned
          </div>
          <h1>Master networks. One challenge at a time.</h1>
          <p className="hero-lede">
            Start with no networking experience. Build accurate concepts through
            clear guides, classified problems, practical labs, and
            blueprint-weighted exams.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/learn">
              Start from zero <span aria-hidden="true">→</span>
            </Link>
            <Link className="button button-ghost" href="/problems">
              Browse problems
            </Link>
          </div>
          <div className="trust-row" aria-label="Platform summary">
            <div><strong>{guides.length}</strong><span>Guides</span></div>
            <div><strong>{problems.length}</strong><span>Problems</span></div>
            <div><strong>{labs.length}</strong><span>Labs</span></div>
            <div><strong>{exams.length}</strong><span>Mock exams</span></div>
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
            <div className="map-node node-switch"><span>SW1</span><small>VLAN 10, 20</small></div>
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
              <span className="pill pill-medium">INTERMEDIATE</span>
              <strong>Verify OSPF adjacency</strong>
            </div>
            <span className="score-chip">+20 XP</span>
          </div>
        </div>
      </section>

      <section className="section-shell pathway-section">
        <div className="section-heading">
          <div>
            <span className="kicker">YOUR PATH</span>
            <h2>Learn it. Prove it. Retain it.</h2>
          </div>
          <p>
            Every challenge links to the exact concept it tests, so a wrong
            answer becomes a useful next step.
          </p>
        </div>
        <div className="pathway-grid">
          {[
            ["01", "Learn", "Build a clear mental model with beginner-friendly guides.", "/learn"],
            ["02", "Practice", "Solve classified problems with hints and immediate explanations.", "/problems"],
            ["03", "Lab", "Configure Packet Tracer or real equipment, then verify the result.", "/labs"],
            ["04", "Exam", "Measure readiness with blueprint-weighted mock exams.", "/exam"],
          ].map(([number, title, body, href]) => (
            <Link className="path-card" href={href} key={number}>
              <span className="path-number">{number}</span>
              <h3>{title}</h3>
              <p>{body}</p>
              <span className="text-link">Explore →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-shell track-section">
        <div className="section-heading">
          <div>
            <span className="kicker">GROW WITH NETPATH</span>
            <h2>One foundation. Three certification levels.</h2>
          </div>
          <p>
            CCNA content is available first. The same learning system is
            designed to expand into CCNP and CCIE without pretending those
            tracks are complete today.
          </p>
        </div>
        <div className="track-grid">
          {certificationTracks.map((track, index) => (
            <article className={`track-card ${track.status}`} key={track.id}>
              <span className="track-index">0{index + 1}</span>
              <div>
                <small>{track.subtitle}</small>
                <h3>{track.title}</h3>
                <p>{track.description}</p>
              </div>
              <span className="track-status">
                {track.status === "active" ? "Available now" : "Roadmap"}
              </span>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell blueprint-section">
        <div className="blueprint-card">
          <div className="blueprint-copy">
            <span className="kicker">CCNA BLUEPRINT COVERAGE</span>
            <h2>Six domains. One connected system.</h2>
            <p>
              The current path follows the CCNA 200-301 v1.1 domain weighting
              and connects fundamentals, access, routing, services, security,
              and automation.
            </p>
            <Link href="/learn" className="text-link">View the curriculum →</Link>
          </div>
          <DomainRing />
          <div className="domain-legend">
            {domains.map((domain) => (
              <div key={domain.id}>
                <i style={{ background: domain.color }} />
                <span>{domain.title}</span>
                <strong>{domain.weight}%</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell challenge-section">
        <div className="section-heading">
          <div>
            <span className="kicker">TODAY&apos;S SET</span>
            <h2>Three problems. Real progress.</h2>
          </div>
          <Link href="/problems" className="button button-ghost">
            All {problems.length} problems
          </Link>
        </div>
        <div className="problem-preview-list">
          {featuredProblems.map((problem, index) => (
            <Link href={`/problems/${problem.slug}`} className="problem-row" key={problem.slug}>
              <span className="problem-index">0{index + 1}</span>
              <div className="problem-main">
                <strong>{problem.title}</strong>
                <span>{problem.topicCode} · {problem.skill}</span>
              </div>
              <span className={`pill pill-${problem.difficulty.toLowerCase()}`}>
                {problem.difficulty}
              </span>
              <span className="problem-xp">+{problem.xp} XP</span>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-shell lab-callout">
        <div className="lab-copy">
          <span className="kicker">HANDS-ON, YOUR WAY</span>
          <h2>Use Packet Tracer or real devices.</h2>
          <p>
            Every lab states the scenario, challenge, topology, technical
            requirements, checkpoints, commands, and reflection questions.
            Paste command output into the verifier for rule-based feedback.
          </p>
          <Link href="/labs" className="button button-primary">
            Open the lab library →
          </Link>
        </div>
        <div className="lab-stack">
          {labs.slice(0, 3).map((lab, index) => (
            <div className="mini-lab-card" key={lab.slug} style={{ "--card-index": index } as React.CSSProperties}>
              <span>{lab.number}</span>
              <div>
                <strong>{lab.title}</strong>
                <small>{lab.duration} min · {lab.devices.join(" + ")}</small>
              </div>
              <b>{lab.xp} XP</b>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell final-cta">
        <div>
          <span className="kicker">READY WHEN YOU ARE</span>
          <h2>Your first packet starts here.</h2>
        </div>
        <Link href="/learn" className="button button-light">
          Begin with Network Fundamentals →
        </Link>
      </section>
    </main>
  );
}
