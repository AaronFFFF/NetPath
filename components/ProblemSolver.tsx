"use client";

import { useState } from "react";
import Link from "next/link";
import type { Guide, Problem } from "@/lib/catalog";
import { Bi } from "./Bi";

export function ProblemSolver({
  problem,
  guide,
}: {
  problem: Problem;
  guide: Guide;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [hintCount, setHintCount] = useState(0);
  const correct = selected === problem.answerIndex;

  function submit() {
    if (selected === null) return;
    setSubmitted(true);
    void fetch("/api/progress", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        itemType: "problem",
        itemSlug: problem.slug,
        status: correct ? "mastered" : "attempted",
        score: correct ? 100 : 0,
      }),
    }).catch(() => undefined);
  }

  return (
    <div className="solver-layout">
      <section className="solver-main">
        <div className="solver-meta">
          <span className={`pill pill-${problem.difficulty.toLowerCase()}`}>
            {problem.difficulty}
          </span>
          <span>{problem.topicCode}</span>
          <span><Bi en={problem.skill} zh={problem.skillZh} /></span>
          <span className="score-chip">+{problem.xp} XP</span>
        </div>
        <h1><Bi en={problem.title} zh={problem.titleZh} /></h1>
        <div className="problem-statement">
          <span className="statement-label"><Bi en="Scenario" zh="情境" /></span>
          <p><Bi en={problem.prompt} zh={problem.promptZh} /></p>
        </div>

        <div className="answer-list" role="radiogroup" aria-label="Answer choices">
          {problem.options.map((option, index) => {
            const isSelected = selected === index;
            const isCorrect = submitted && index === problem.answerIndex;
            const isWrong = submitted && isSelected && !isCorrect;
            return (
              <button
                type="button"
                role="radio"
                aria-checked={isSelected}
                className={`${isSelected ? "selected" : ""} ${isCorrect ? "correct" : ""} ${isWrong ? "wrong" : ""}`}
                key={option}
                onClick={() => {
                  if (!submitted) setSelected(index);
                }}
              >
                <span>{String.fromCharCode(65 + index)}</span>
                <Bi en={option} zh={problem.optionsZh[index]} />
                {isCorrect && <b>✓</b>}
                {isWrong && <b>×</b>}
              </button>
            );
          })}
        </div>

        {submitted && (
          <div className={`explanation-panel ${correct ? "success" : "retry"}`}>
            <span>{correct ? "✓" : "↻"}</span>
            <div>
              <strong>
                {correct ? <Bi en="Correct — concept secured" zh="答對 — 已掌握概念" /> : <Bi en="Not yet — review the rule" zh="尚未答對 — 請重溫規則" />}
              </strong>
              <p><Bi en={problem.explanation} zh={problem.explanationZh} /></p>
              {!correct && (
                <Link href={`/learn/${guide.slug}`} className="text-link">
                  <Bi en="Study the linked guide" zh="學習連結指南" /> →
                </Link>
              )}
            </div>
          </div>
        )}

        <div className="solver-actions">
          <button
            type="button"
            className="button button-ghost"
            onClick={() => setHintCount(Math.min(hintCount + 1, problem.hints.length))}
            disabled={hintCount >= problem.hints.length}
          >
            <Bi en={`Hint ${Math.min(hintCount + 1, problem.hints.length)}/${problem.hints.length}`} zh={`提示 ${Math.min(hintCount + 1, problem.hints.length)}/${problem.hints.length}`} />
          </button>
          <button
            type="button"
            className="button button-primary"
            disabled={selected === null || submitted}
            onClick={submit}
          >
            <Bi en="Check answer" zh="檢查答案" /> →
          </button>
        </div>
        {hintCount > 0 && (
          <div className="hint-stack">
            {problem.hints.slice(0, hintCount).map((hint, index) => (
              <div key={hint}>
                <span>0{index + 1}</span>
                <p><Bi en={hint} zh={problem.hintsZh[index]} /></p>
              </div>
            ))}
          </div>
        )}
      </section>

      <aside className="learn-now-panel">
        <span className="kicker"><Bi en="STUCK? LEARN NOW" zh="不懂？立即學習" /></span>
        <h2><Bi en={guide.title} zh={guide.titleZh} /></h2>
        <p><Bi en={guide.summary} zh={guide.summaryZh} /></p>
        <div className="guide-mini-meta">
          <span>{guide.minutes} min</span>
          <span>{guide.level}</span>
          <span>{guide.topicCode}</span>
        </div>
        <div className="quick-rules">
          {guide.facts.map((fact, index) => (
            <div key={fact.heading}>
              <span>0{index + 1}</span>
              <div>
                <strong><Bi en={fact.heading} zh={fact.headingZh} /></strong>
                <p><Bi en={fact.body} zh={fact.bodyZh} /></p>
              </div>
            </div>
          ))}
        </div>
        <Link href={`/learn/${guide.slug}`} className="button button-outline full-width">
          <Bi en="Open the full guide" zh="開啟完整指南" /> ↗
        </Link>
        <small className="return-note">
          <Bi
            en="Your selected answer stays here while you study."
            zh="學習期間，你已選擇的答案會保留在這裡。"
          />
        </small>
      </aside>
    </div>
  );
}
