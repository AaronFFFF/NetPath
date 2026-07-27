"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { Domain, Problem } from "@/lib/catalog";
import { scoreExam } from "@/lib/exam";

export function ExamRunner({
  examSlug,
  title,
  minutes,
  problems,
  domains,
}: {
  examSlug: string;
  title: string;
  minutes: number;
  problems: Problem[];
  domains: Domain[];
}) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [remaining, setRemaining] = useState(minutes * 60);
  const [finished, setFinished] = useState(false);
  const current = problems[index];
  const result = useMemo(
    () => scoreExam(problems, answers, domains),
    [answers, domains, problems],
  );

  useEffect(() => {
    if (finished) return;
    const timer = window.setInterval(() => {
      setRemaining((value) => {
        if (value <= 1) {
          window.clearInterval(timer);
          setFinished(true);
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [finished]);

  useEffect(() => {
    if (!finished) return;
    void fetch("/api/exam-attempts", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        examSlug,
        answers,
        elapsedSeconds: minutes * 60 - remaining,
      }),
    }).catch(() => undefined);
  }, [answers, examSlug, finished, minutes, remaining]);

  if (finished) {
    return (
      <div className="exam-result">
        <span className="result-orbit">{result.percent}%</span>
        <span className="kicker">ATTEMPT COMPLETE</span>
        <h1>{title}</h1>
        <p>
          You answered {result.correct} of {problems.length} questions
          correctly in {Math.ceil((minutes * 60 - remaining) / 60)} minutes.
        </p>
        <div className="exam-domain-results">
          {result.domainResults.map((domain) => (
            <div key={domain.id}>
              <span>{domain.title}</span>
              <strong>{domain.percent}%</strong>
              <small>{domain.correct} / {domain.total} correct</small>
            </div>
          ))}
        </div>
        {result.weakProblems.length > 0 && (
          <div className="exam-review">
            <h2>Recommended review</h2>
            <p>Study these objectives before your next attempt.</p>
            {result.weakProblems.map((problem) => (
              <Link href={`/learn/${problem.guideSlug}`} key={problem.slug}>
                <span>{problem.topicCode}</span>
                <strong>{problem.title}</strong>
              </Link>
            ))}
          </div>
        )}
        <div className="result-actions">
          <Link href="/exam" className="button button-ghost">Exam center</Link>
          <Link href="/learn" className="button button-primary">Review the curriculum →</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="exam-runner">
      <header>
        <div>
          <small>TIMED MOCK EXAM</small>
          <strong>{title}</strong>
        </div>
        <div className="exam-progress">
          <span>{index + 1} / {problems.length}</span>
          <i><b style={{ width: `${((index + 1) / problems.length) * 100}%` }} /></i>
        </div>
        <time aria-label={`${Math.floor(remaining / 60)} minutes ${remaining % 60} seconds remaining`}>
          {String(Math.floor(remaining / 60)).padStart(2, "0")}:
          {String(remaining % 60).padStart(2, "0")}
        </time>
      </header>
      <div className="exam-body">
        <div className="exam-question">
          <div className="solver-meta">
            <span>{current.topicCode}</span>
            <span>{current.skill}</span>
          </div>
          <h1>{current.title}</h1>
          <p>{current.prompt}</p>
          <div className="answer-list" aria-label="Answer choices">
            {current.options.map((option, optionIndex) => (
              <button
                type="button"
                className={answers[current.slug] === optionIndex ? "selected" : ""}
                key={option}
                onClick={() =>
                  setAnswers((state) => ({ ...state, [current.slug]: optionIndex }))
                }
              >
                <span>{String.fromCharCode(65 + optionIndex)}</span>
                {option}
              </button>
            ))}
          </div>
        </div>
        <aside className="question-map">
          <strong>Question map</strong>
          <div>
            {problems.map((problem, problemIndex) => (
              <button
                type="button"
                key={problem.slug}
                aria-label={`Question ${problemIndex + 1}${answers[problem.slug] !== undefined ? ", answered" : ""}`}
                onClick={() => setIndex(problemIndex)}
                className={`${problemIndex === index ? "active" : ""} ${answers[problem.slug] !== undefined ? "answered" : ""}`}
              >
                {problemIndex + 1}
              </button>
            ))}
          </div>
        </aside>
      </div>
      <footer>
        <button
          className="button button-ghost"
          type="button"
          disabled={index === 0}
          onClick={() => setIndex(index - 1)}
        >
          ← Previous
        </button>
        {index < problems.length - 1 ? (
          <button
            className="button button-primary"
            type="button"
            onClick={() => setIndex(index + 1)}
          >
            Next question →
          </button>
        ) : (
          <button
            className="button button-primary"
            type="button"
            onClick={() => setFinished(true)}
          >
            Submit exam →
          </button>
        )}
      </footer>
    </div>
  );
}
