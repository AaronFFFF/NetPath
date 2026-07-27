"use client";

import { useEffect, useMemo, useState } from "react";
import type { Problem } from "@/lib/catalog";
import { Bi } from "./Bi";

export function ExamRunner({
  title,
  titleZh,
  minutes,
  problems,
}: {
  title: string;
  titleZh: string;
  minutes: number;
  problems: Problem[];
}) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [remaining, setRemaining] = useState(minutes * 60);
  const [finished, setFinished] = useState(false);
  const current = problems[index];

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

  const score = useMemo(
    () =>
      problems.reduce(
        (total, problem) =>
          total + (answers[problem.slug] === problem.answerIndex ? 1 : 0),
        0,
      ),
    [answers, problems],
  );

  if (finished) {
    const percent = Math.round((score / problems.length) * 100);
    return (
      <div className="exam-result">
        <span className="result-orbit">{percent}%</span>
        <span className="kicker"><Bi en="ATTEMPT COMPLETE" zh="測驗完成" /></span>
        <h1><Bi en={title} zh={titleZh} /></h1>
        <p>
          <Bi
            en={`You answered ${score} of ${problems.length} questions correctly. Review weak domains before your next attempt.`}
            zh={`你在 ${problems.length} 題中答對 ${score} 題。下次作答前，請先重溫較弱範疇。`}
          />
        </p>
        <div className="result-actions">
          <a href="/exam" className="button button-ghost"><Bi en="Exam center" zh="考試中心" /></a>
          <a href="/learn" className="button button-primary"><Bi en="Review the curriculum" zh="重溫課程" /> →</a>
        </div>
      </div>
    );
  }

  return (
    <div className="exam-runner">
      <header>
        <div>
          <small><Bi en="TIMED MOCK EXAM" zh="限時模擬考試" /></small>
          <strong><Bi en={title} zh={titleZh} /></strong>
        </div>
        <div className="exam-progress">
          <span>{index + 1} / {problems.length}</span>
          <i><b style={{ width: `${((index + 1) / problems.length) * 100}%` }} /></i>
        </div>
        <time>{String(Math.floor(remaining / 60)).padStart(2, "0")}:{String(remaining % 60).padStart(2, "0")}</time>
      </header>
      <main>
        <div className="exam-question">
          <div className="solver-meta">
            <span>{current.topicCode}</span>
            <span><Bi en={current.skill} zh={current.skillZh} /></span>
          </div>
          <h1><Bi en={current.title} zh={current.titleZh} /></h1>
          <p><Bi en={current.prompt} zh={current.promptZh} /></p>
          <div className="answer-list">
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
                <Bi en={option} zh={current.optionsZh[optionIndex]} />
              </button>
            ))}
          </div>
        </div>
        <aside className="question-map">
          <strong><Bi en="Question map" zh="題目地圖" /></strong>
          <div>
            {problems.map((problem, problemIndex) => (
              <button
                type="button"
                key={problem.slug}
                onClick={() => setIndex(problemIndex)}
                className={`${problemIndex === index ? "active" : ""} ${answers[problem.slug] !== undefined ? "answered" : ""}`}
              >
                {problemIndex + 1}
              </button>
            ))}
          </div>
        </aside>
      </main>
      <footer>
        <button className="button button-ghost" type="button" disabled={index === 0} onClick={() => setIndex(index - 1)}>
          ← <Bi en="Previous" zh="上一題" />
        </button>
        {index < problems.length - 1 ? (
          <button className="button button-primary" type="button" onClick={() => setIndex(index + 1)}>
            <Bi en="Next question" zh="下一題" /> →
          </button>
        ) : (
          <button className="button button-primary" type="button" onClick={() => setFinished(true)}>
            <Bi en="Submit exam" zh="提交考試" /> →
          </button>
        )}
      </footer>
    </div>
  );
}
