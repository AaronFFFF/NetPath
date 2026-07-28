"use client";

import { useMemo, useState } from "react";
import type { GlossaryTerm } from "@/lib/glossary";

export function GlossaryBrowser({
  terms,
  categories,
}: {
  terms: GlossaryTerm[];
  categories: string[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const visible = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return terms.filter(
      (item) =>
        (category === "All" || item.category === category) &&
        (!normalized ||
          `${item.term} ${item.definition} ${item.category}`
            .toLowerCase()
            .includes(normalized)),
    );
  }, [category, query, terms]);

  return (
    <div className="glossary-browser">
      <div className="filter-bar glossary-filter">
        <label className="search-box">
          <span aria-hidden="true">⌕</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search a networking word..."
            aria-label="Search networking vocabulary"
          />
        </label>
        <label>
          <span className="sr-only">Category</span>
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.map((item) => (
              <option value={item} key={item}>{item}</option>
            ))}
          </select>
        </label>
        <span className="result-count">{visible.length} terms</span>
      </div>
      <div className="glossary-grid">
        {visible.map((item) => (
          <article key={item.term}>
            <span>{item.category}</span>
            <h2>{item.term}</h2>
            <p>{item.definition}</p>
          </article>
        ))}
      </div>
      {visible.length === 0 && (
        <div className="empty-state">
          <strong>No matching vocabulary</strong>
          <p>Try a shorter word or select a different category.</p>
        </div>
      )}
    </div>
  );
}
