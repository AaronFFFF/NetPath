import type { Metadata } from "next";
import Link from "next/link";
import { domains, exams } from "@/lib/catalog";
import { loadPublishedCatalog } from "@/lib/public-content";

export const metadata: Metadata = {
  title: "Mock exams",
  description:
    "Blueprint-weighted timed CCNA mock exams with per-domain readiness feedback.",
};

export const dynamic = "force-dynamic";

export default async function ExamPage() {
  const visibleExams = await loadPublishedCatalog("exam", exams);

  return (
    <main className="page-shell exam-page">
      <section className="page-hero compact">
        <div>
          <span className="kicker">MEASURE, THEN FOCUS</span>
          <h1>Know what to study next.</h1>
          <p>
            Each timed mock exam follows the six-domain CCNA blueprint. Your
            result identifies weak domains and links directly to the relevant
            guides.
          </p>
        </div>
        <div className="exam-principle">
          <strong>6</strong>
          <span>weighted domains</span>
          <small>No invented readiness score</small>
        </div>
      </section>

      <section className="exam-cards">
        {visibleExams.map((exam, index) => (
          <article key={exam.slug} className={index === 2 ? "featured" : ""}>
            <header>
              <span>0{index + 1}</span>
              <span className="pill pill-medium">{exam.level}</span>
            </header>
            <h2>{exam.title}</h2>
            <p>{exam.description}</p>
            <div className="exam-meta">
              <div><strong>{exam.questions}</strong><span>Questions</span></div>
              <div><strong>{exam.minutes}</strong><span>Minutes</span></div>
              <div><strong>{domains.length}</strong><span>Domains</span></div>
            </div>
            <Link
              href={`/exam/${exam.slug}`}
              className={
                index === 2
                  ? "button button-primary"
                  : "button button-outline"
              }
            >
              Start exam →
            </Link>
          </article>
        ))}
      </section>

      <section className="exam-blueprint">
        <div>
          <span className="kicker">WEIGHTED TO THE BLUEPRINT</span>
          <h2>Practise in the proportions you need.</h2>
        </div>
        <div className="weight-bars">
          {domains.map((domain) => (
            <div key={domain.id}>
              <span>{domain.title}</span>
              <i>
                <b
                  style={{
                    width: `${domain.weight * 4}%`,
                    background: domain.color,
                  }}
                />
              </i>
              <strong>{domain.weight}%</strong>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
