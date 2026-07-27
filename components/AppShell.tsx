import Link from "next/link";
import { chatGPTSignInPath, getChatGPTUser } from "@/app/chatgpt-auth";
import { Bi } from "./Bi";
import { LanguageToggle } from "./LanguageToggle";

export async function AppShell({ children }: { children: React.ReactNode }) {
  const user = await getChatGPTUser();

  return (
    <>
      <header className="site-header">
        <div className="nav-shell">
          <Link href="/" className="brand" aria-label="NetPath home">
            <span className="brand-mark" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span>
              NET<span>PATH</span>
            </span>
          </Link>
          <nav aria-label="Primary navigation">
            <Link href="/learn">
              <Bi en="Learn" zh="學習" />
            </Link>
            <Link href="/problems">
              <Bi en="Problems" zh="題目" />
            </Link>
            <Link href="/labs">
              <Bi en="Labs" zh="實驗" />
            </Link>
            <Link href="/exam">
              <Bi en="Exam" zh="考試" />
            </Link>
            <Link href="/leaderboard">
              <Bi en="Leaderboard" zh="排行榜" />
            </Link>
          </nav>
          <div className="nav-actions">
            <LanguageToggle />
            {user ? (
              <Link href="/dashboard" className="profile-chip" title={user.email}>
                <span>{user.displayName.slice(0, 1).toUpperCase()}</span>
                <Bi en="Dashboard" zh="學習中心" />
              </Link>
            ) : (
              <Link
                href={chatGPTSignInPath("/dashboard")}
                className="button button-small button-outline"
              >
                <Bi en="Sign in" zh="登入" />
              </Link>
            )}
          </div>
        </div>
      </header>
      {children}
      <footer className="site-footer">
        <div className="section-shell footer-grid">
          <div>
            <Link href="/" className="brand">
              <span className="brand-mark" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span>
                NET<span>PATH</span>
              </span>
            </Link>
            <p>
              <Bi
                en="Independent networking education, built for deliberate practice."
                zh="獨立網絡教育平台，為刻意練習而設。"
              />
            </p>
          </div>
          <div>
            <strong>
              <Bi en="Explore" zh="探索" />
            </strong>
            <Link href="/learn">
              <Bi en="Certification paths" zh="認證路線" />
            </Link>
            <Link href="/problems">
              <Bi en="Problem set" zh="題目集" />
            </Link>
            <Link href="/labs">
              <Bi en="Lab library" zh="實驗庫" />
            </Link>
          </div>
          <div>
            <strong>
              <Bi en="Challenge" zh="挑戰" />
            </strong>
            <Link href="/exam">
              <Bi en="Mock exams" zh="模擬考試" />
            </Link>
            <Link href="/leaderboard">
              <Bi en="Leaderboard" zh="排行榜" />
            </Link>
            <Link href="/admin">
              <Bi en="Editor" zh="內容編輯器" />
            </Link>
          </div>
          <div className="footer-note">
            <span>CCNA®, CCNP®, CCIE®, and Cisco® are trademarks of Cisco Systems, Inc.</span>
            <span>NetPath is independent and is not sponsored or endorsed by Cisco.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
