import type { Metadata } from "next";
import { Bi } from "@/components/Bi";

export const metadata: Metadata = { title: "Leaderboard" };

const leaders = [
  ["01", "Maya R.", "PacketPilot", "4,820", "18"],
  ["02", "Kai C.", "RouteKeeper", "4,450", "16"],
  ["03", "Jordan T.", "FrameRunner", "4,210", "15"],
  ["04", "Alex W.", "SubnetFox", "3,980", "14"],
  ["05", "Sam L.", "OSPFellow", "3,760", "13"],
  ["06", "Priya N.", "VLANVoyager", "3,540", "12"],
  ["07", "Chris B.", "BitByBit", "3,390", "11"],
  ["08", "Taylor K.", "LoopGuard", "3,220", "10"],
];

export default function LeaderboardPage() {
  return (
    <main className="page-shell leaderboard-page">
      <section className="page-hero compact">
        <div>
          <span className="kicker"><Bi en="WEEKLY MASTERY" zh="每週掌握度" /></span>
          <h1><Bi en="Compete with consistency." zh="以持續學習競爭。" /></h1>
          <p><Bi en="XP rewards correct problems, verified labs, and exam improvement—not repeated guessing." zh="XP 獎勵正確答題、已驗證實驗及考試進步，而非重複猜測。" /></p>
        </div>
        <div className="season-card"><span><Bi en="SEASON 01" zh="第 01 季" /></span><strong>6d 14h</strong><small><Bi en="until reset" zh="距離重設" /></small></div>
      </section>
      <section className="podium">
        {leaders.slice(0, 3).map((leader, index) => (
          <article key={leader[1]} className={`place-${index + 1}`}>
            <span>{leader[0]}</span>
            <div className="avatar">{leader[1][0]}</div>
            <h2>{leader[1]}</h2>
            <small>@{leader[2]}</small>
            <strong>{leader[3]} XP</strong>
          </article>
        ))}
      </section>
      <section className="ranking-table">
        <header><span>#</span><span><Bi en="Learner" zh="學習者" /></span><span>XP</span><span><Bi en="Solved" zh="已解答" /></span><span><Bi en="Streak" zh="連續日數" /></span></header>
        {leaders.map((leader, index) => (
          <div key={leader[1]}>
            <span>{leader[0]}</span>
            <span><i>{leader[1][0]}</i><b>{leader[1]}<small>@{leader[2]}</small></b></span>
            <strong>{leader[3]}</strong>
            <span>{32 - index * 2}</span>
            <span className="streak">◆ {leader[4]}d</span>
          </div>
        ))}
      </section>
    </main>
  );
}
