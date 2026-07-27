"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Domain, Problem } from "@/lib/catalog";
import { Bi } from "./Bi";

export function ProblemFilters({
  problems,
  domains,
}: {
  problems: Problem[];
  domains: Domain[];
}) {
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState("all");
  const [difficulty, setDifficulty] = useState("all");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return problems.filter((problem) => {
      const queryMatch =
        !normalized ||
        `${problem.title} ${problem.titleZh} ${problem.topicCode} ${problem.skill}`
          .toLowerCase()
          .includes(normalized);
      const domainMatch = domain === "all" || problem.domain === domain;
      const difficultyMatch =
        difficulty === "all" || problem.difficulty === difficulty;
      return queryMatch && domainMatch && difficultyMatch;
    });
  }, [difficulty, domain, problems, query]);

  return (
    <div className="problem-browser">
      <div className="filter-bar">
        <label className="search-box">
          <span aria-hidden="true">⌕</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search topic, skill, or objective..."
            aria-label="Search problems"
          />
        </label>
        <label>
          <span className="sr-only">Domain</span>
          <select value={domain} onChange={(event) => setDomain(event.target.value)}>
            <option value="all">All domains</option>
            {domains.map((item) => (
              <option value={item.id} key={item.id}>{item.title}</option>
            ))}
          </select>
        </label>
        <label>
          <span className="sr-only">Difficulty</span>
          <select value={difficulty} onChange={(event) => setDifficulty(event.target.value)}>
            <option value="all">All difficulty</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </label>
        <span className="result-count">{filtered.length} / {problems.length}</span>
      </div>

      <div className="topic-strip" aria-label="Problem topic filters">
        <button
          type="button"
          onClick={() => setDomain("all")}
          className={domain === "all" ? "active" : ""}
        >
          <Bi en="All topics" zh="全部主題" />
        </button>
        {domains.map((item) => (
          <button
            type="button"
            key={item.id}
            onClick={() => setDomain(item.id)}
            className={domain === item.id ? "active" : ""}
          >
            <i style={{ background: item.color }} />
            <Bi en={item.title} zh={item.titleZh} />
          </button>
        ))}
      </div>

      <div className="problem-table">
        <div className="problem-table-head">
          <span>#</span>
          <span><Bi en="Problem" zh="題目" /></span>
          <span><Bi en="Topic" zh="主題" /></span>
          <span><Bi en="Difficulty" zh="難度" /></span>
          <span>XP</span>
          <span />
        </div>
        {filtered.map((problem) => (
          <div className="problem-table-row" key={problem.slug}>
            <span className="muted">{String(problem.number).padStart(2, "0")}</span>
            <div>
              <Link href={`/problems/${problem.slug}`}>
                <Bi en={problem.title} zh={problem.titleZh} />
              </Link>
              <small><Bi en={problem.skill} zh={problem.skillZh} /></small>
            </div>
            <Link className="topic-link" href={`/learn/${problem.guideSlug}`}>
              {problem.topicCode}
              <span><Bi en="Guide" zh="指南" /> ↗</span>
            </Link>
            <span className={`pill pill-${problem.difficulty.toLowerCase()}`}>
              {problem.difficulty}
            </span>
            <strong className="problem-xp">+{problem.xp}</strong>
            <Link className="solve-button" href={`/problems/${problem.slug}`}>
              <Bi en="Solve" zh="答題" /> →
            </Link>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="empty-state">
            <strong><Bi en="No matching problems" zh="沒有符合的題目" /></strong>
            <p><Bi en="Try another topic or clear your search." zh="請嘗試其他主題或清除搜尋。" /></p>
          </div>
        )}
      </div>
    </div>
  );
}
