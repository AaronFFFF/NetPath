"use client";

import { useEffect, useState } from "react";

export function LanguageToggle() {
  const [locale, setLocale] = useState<"en" | "zh">("en");

  useEffect(() => {
    const saved = window.localStorage.getItem("netpath-locale");
    if (saved === "zh") {
      setLocale("zh");
      document.documentElement.dataset.locale = "zh";
    }
  }, []);

  function toggle() {
    const next = locale === "en" ? "zh" : "en";
    setLocale(next);
    document.documentElement.dataset.locale = next;
    window.localStorage.setItem("netpath-locale", next);
  }

  return (
    <button
      className="language-toggle"
      type="button"
      onClick={toggle}
      aria-label="Change language"
    >
      <span className={locale === "en" ? "active" : ""}>EN</span>
      <i />
      <span className={locale === "zh" ? "active" : ""}>繁</span>
    </button>
  );
}
