export function Bi({ en, zh }: { en: string; zh: string }) {
  return (
    <>
      <span className="lang-en">{en}</span>
      <span className="lang-zh" lang="zh-Hant">
        {zh}
      </span>
    </>
  );
}
