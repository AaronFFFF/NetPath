"use client";

import { useState } from "react";
import type { Lab } from "@/lib/catalog";
import { Bi } from "./Bi";

export function LabVerifier({ lab }: { lab: Lab }) {
  const [output, setOutput] = useState("");
  const [results, setResults] = useState<boolean[] | null>(null);

  function verify() {
    const next = lab.rules.map((rule) => {
      try {
        return new RegExp(rule.pattern, "im").test(output);
      } catch {
        return false;
      }
    });
    setResults(next);
    if (next.every(Boolean)) {
      void fetch("/api/progress", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          itemType: "lab",
          itemSlug: lab.slug,
          status: "mastered",
          score: 100,
        }),
      }).catch(() => undefined);
    }
  }

  const passed = results?.filter(Boolean).length ?? 0;

  return (
    <div className="verifier">
      <div className="verifier-heading">
        <div>
          <span className="kicker"><Bi en="OUTPUT VERIFIER" zh="輸出驗證器" /></span>
          <h2><Bi en="Paste your show-command output" zh="貼上 show 指令輸出" /></h2>
        </div>
        {results && (
          <span className={`verify-score ${passed === lab.rules.length ? "complete" : ""}`}>
            {passed}/{lab.rules.length}
          </span>
        )}
      </div>
      <p>
        <Bi
          en="Run the commands below in Packet Tracer or on your device. NetPath checks only the required evidence; it never needs your device credentials."
          zh="在 Packet Tracer 或你的設備執行以下指令。NetPath 只檢查所需證據，絕不需要設備憑證。"
        />
      </p>
      <div className="command-chips">
        {lab.commands.map((command) => <code key={command}>{command}</code>)}
      </div>
      <textarea
        value={output}
        onChange={(event) => setOutput(event.target.value)}
        placeholder={"R1# show ...\nPaste one or several command outputs here."}
        aria-label="Device command output"
      />
      <button className="button button-primary" type="button" onClick={verify} disabled={!output.trim()}>
        <Bi en="Verify evidence" zh="驗證證據" /> →
      </button>
      {results && (
        <div className="rule-results">
          {lab.rules.map((rule, index) => (
            <div className={results[index] ? "passed" : "missing"} key={rule.label}>
              <span>{results[index] ? "✓" : "○"}</span>
              <div>
                <strong><Bi en={rule.label} zh={rule.labelZh} /></strong>
                {!results[index] && <small><Bi en="Not found in the pasted output yet." zh="尚未在貼上的輸出中找到。" /></small>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
