import type { Metadata } from "next";
import Link from "next/link";
import { GlossaryBrowser } from "@/components/GlossaryBrowser";
import { glossary, glossaryCategories } from "@/lib/glossary";

export const metadata: Metadata = {
  title: "Networking vocabulary",
  description:
    "Plain-English definitions of essential networking terms for complete beginners.",
};

export default function GlossaryPage() {
  return (
    <main className="page-shell glossary-page">
      <section className="page-hero compact">
        <div>
          <span className="kicker">NETWORKING VOCABULARY</span>
          <h1>Understand the words before memorizing commands.</h1>
          <p>
            Use this reference whenever a guide, problem, or lab introduces an
            unfamiliar term. Each definition states what the term means without
            pretending that a short definition replaces the full lesson.
          </p>
        </div>
        <Link href="/learn" className="button button-outline">← Back to Learn</Link>
      </section>
      <GlossaryBrowser terms={glossary} categories={glossaryCategories} />
      <section className="glossary-sources">
        <h2>Reference scope</h2>
        <p>
          Definitions are aligned with the Cisco CCNA 200-301 v1.1 blueprint,
          IETF standards, and standard IEEE networking terminology. Product- or
          release-specific behavior should still be verified in the relevant
          vendor documentation.
        </p>
        <a
          href="https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Cisco CCNA 200-301 v1.1 exam topics ↗
        </a>
      </section>
    </main>
  );
}
