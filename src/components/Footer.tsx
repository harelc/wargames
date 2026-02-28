import { useEffect, useState } from "react";

const NAMESPACE = "alliance-web";
const KEY = "visits";

export default function Footer() {
  const [count, setCount] = useState<number | null>(null);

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
    <footer className="shrink-0 border-t border-slate-200 bg-slate-50/40 px-3 md:px-6 py-2 md:py-2.5 text-center text-xs text-slate-400">
      <span>&copy; 2025 Harel Cain</span>
      <span className="mx-1.5">|</span>
      <a
        href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-slate-600 transition-colors"
      >
        CC BY-NC-SA 4.0
      </a>
      <span className="mx-1.5">|</span>
      <a
        href="https://github.com/harelc/wargames"
        target="_blank"
        rel="noopener noreferrer"
        className="hidden sm:inline hover:text-slate-600 transition-colors"
      >
        Source Code
      </a>
      <span className="hidden sm:inline mx-1.5">|</span>
      <a
        href="https://www.buymeacoffee.com/harelc"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-amber-600 hover:text-amber-500 transition-colors"
      >
        <img
          src="https://cdn.buymeacoffee.com/buttons/bmc-new-btn-logo.svg"
          alt=""
          className="h-3.5 w-3.5"
        />
        Buy me a coffee
      </a>
      {count !== null && (
        <>
          <span className="mx-1.5">|</span>
          <span className="tabular-nums">{count.toLocaleString()} visits</span>
        </>
      )}
    </footer>
  );
}
