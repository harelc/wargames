import { useState, useRef, useEffect } from "react";
import { nations } from "../data/nations";
import { useI18n } from "../i18n/context";

interface Props {
  onHighlight: (id: string | null) => void;
  onSelect: (id: string) => void;
}

export default function SearchBar({ onHighlight, onSelect }: Props) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { t, nation } = useI18n();

  const filtered = query.trim()
    ? nations.filter((n) => {
        const q = query.toLowerCase();
        const translated = nation(n.id).name.toLowerCase();
        return n.name.toLowerCase().includes(q) || translated.includes(q);
      })
    : [];

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="absolute top-4 md:top-6 right-4 md:right-8 z-20 w-52">
      <input
        type="text"
        placeholder={t.searchPlaceholder}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        className="w-full px-3 py-1.5 text-sm rounded-lg border border-slate-200 bg-white/80 glass-panel text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-300 shadow-sm"
      />
      {open && filtered.length > 0 && (
        <ul className="mt-1 bg-white rounded-lg border border-slate-200 shadow-lg overflow-hidden">
          {filtered.map((n) => (
            <li key={n.id}>
              <button
                className="w-full text-left px-3 py-2 text-sm hover:bg-slate-50 flex items-center gap-2"
                onMouseEnter={() => onHighlight(n.id)}
                onMouseLeave={() => onHighlight(null)}
                onClick={() => {
                  onSelect(n.id);
                  setQuery("");
                  setOpen(false);
                }}
              >
                <span>{n.flagEmoji}</span>
                <span className="text-slate-700">{nation(n.id).name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
