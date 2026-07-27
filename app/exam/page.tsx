import type { Metadata } from "next";
import Link from "next/link";
import { Bi } from "@/components/Bi";
import { domains, exams } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Mock exams",
  description:
    "Blueprint-weighted timed CCNA mock exams with domain readiness feedback.",
};

export default function ExamPage() {
  return (
    <main className="page-shell exam-page">
      <section className="page-hero compact">
        <div>
          <span className="kicker"><Bi en="MEASURE, THEN FOCUS" zh="先評估，再集中溫習" /></span>
          <h1><Bi en="Know when you are ready." zh="清楚知道何時準備好。" /></h1>
          <p>
            <Bi
              en="Timed mock exams follow the six-domain blueprint, then turn your weak objectives into a focused study queue."
              zh="限時模擬試依照六大範疇考綱，再把較弱目標轉化為集中溫習清單。"
            />
          </p>
        </div>
        <div className="readiness-gauge">
          <span>72%</span>
          <small><Bi en="Sample readiness" zh="示例準備度" /></small>
        </div>
      </section>

      <section className="exam-cards">
        {exams.map((exam, index) => (
          <article key={exam.slug} className={index === 2 ? "featured" : ""}>
            <header>
              <span>0{index + 1}</span>
              <span className="pill pill-medium"><Bi en={exam.level} zh={exam.levelZh} /></span>
            </header>
            <h2><Bi en={exam.title} zh={exam.titleZh} /></h2>
            <p><Bi en={exam.description} zh={exam.descriptionZh} /></p>
            <div className="exam-meta">
              <div><strong>{exam.questions}</strong><span><Bi en="Questions" zh="題目" /></span></div>
              <div><strong>{exam.minutes}</strong><span><Bi en="Minutes" zh="分鐘" /></span></div>
              <div><strong>6</strong><span><Bi en="Domains" zh="範疇" /></span></div>
            </div>
            <Link href={`/exam/${exam.slug}`} className={index === 2 ? "button button-primary" : "button button-outline"}>
              <Bi en="Start exam" zh="開始考試" /> →
            </Link>
          </article>
        ))}
      </section>

      <section className="exam-blueprint">
        <div>
          <span className="kicker"><Bi en="WEIGHTED TO THE BLUEPRINT" zh="依照考綱比重" /></span>
          <h2><Bi en="Practise in the same proportions you need." zh="按你所需的相同比例練習。" /></h2>
        </div>
        <div className="weight-bars">
          {domains.map((domain) => (
            <div key={domain.id}>
              <span><Bi en={domain.title} zh={domain.titleZh} /></span>
              <i><b style={{ width: `${domain.weight * 4}%`, background: domain.color }} /></i>
              <strong>{domain.weight}%</strong>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
