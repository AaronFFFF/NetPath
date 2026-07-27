import type { Metadata } from "next";
import { Bi } from "@/components/Bi";
import { ProblemFilters } from "@/components/ProblemFilters";
import { domains, problems } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Networking problems",
  description:
    "Solve classified CCNA networking problems with progressive hints and instant linked learning.",
};

export default function ProblemsPage() {
  return (
    <main className="page-shell problems-page">
      <section className="page-hero compact">
        <div>
          <span className="kicker"><Bi en="DELIBERATE PRACTICE" zh="刻意練習" /></span>
          <h1><Bi en="Networking problems, clearly classified." zh="清晰分類的網絡題目。" /></h1>
          <p>
            <Bi
              en="Filter by domain, objective, skill, and difficulty. If you get stuck, the exact lesson is one click away inside the answer workspace."
              zh="按範疇、目標、技能及難度篩選。遇到困難時，答題空間內只需一下即可開啟相應課堂。"
            />
          </p>
        </div>
        <div className="problem-stats">
          <div><strong>24</strong><span><Bi en="Easy" zh="簡單" /></span></div>
          <div><strong>24</strong><span><Bi en="Medium" zh="中等" /></span></div>
          <div><strong>24</strong><span><Bi en="Hard" zh="困難" /></span></div>
        </div>
      </section>
      <ProblemFilters problems={problems} domains={domains} />
    </main>
  );
}
