import { useEffect, useState } from "react";
import { useI18n } from "../i18n/context";

const NAMESPACE = "alliance-web";
const KEY = "visits";

export default function Footer() {
  const [count, setCount] = useState<number | null>(null);
  const { t } = useI18n();

  useEffect(() => {
    const isFirst = !sessionStorage.getItem("counted");
    const url = isFirst
      ? `https://api.counterapi.dev/v1/${NAMESPACE}/${KEY}/up`
      : `https://api.counterapi.dev/v1/${NAMESPACE}/${KEY}/`;
    fetch(url)
      .then((r) => r.json())
      .then((d) => {
        setCount(d.count);
        if (isFirst) sessionStorage.setItem("counted", "1");
      })
      .catch(() => {});
  }, []);

  return (
    <footer className="shrink-0 border-t border-slate-200/80 bg-slate-50/60 px-3 md:px-6 py-2 md:py-2.5 flex items-center justify-center flex-wrap gap-x-3 gap-y-1 text-xs text-slate-400">
      <span>{t.copyright}</span>
      <span className="text-slate-300">|</span>
      <a
        href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-slate-600 transition-colors"
      >
        CC BY-NC-SA 4.0
      </a>
      <span className="hidden sm:inline text-slate-300">|</span>
      <a
        href="https://github.com/harelc/wargames"
        target="_blank"
        rel="noopener noreferrer"
        className="hidden sm:inline hover:text-slate-600 transition-colors"
      >
        {t.sourceCode}
      </a>
      <span className="text-slate-300">|</span>
      <a
        href="https://www.buymeacoffee.com/harelc"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-amber-600 hover:text-amber-500 transition-colors align-middle"
      >
        <img
          src="https://cdn.buymeacoffee.com/buttons/bmc-new-btn-logo.svg"
          alt=""
          className="h-3.5 w-3.5"
        />
        {t.buyMeACoffee}
      </a>
      {count !== null && (
        <>
          <span className="text-slate-300">|</span>
          <span className="tabular-nums">{count.toLocaleString()} {t.visits}</span>
        </>
      )}
    </footer>
  );
}
