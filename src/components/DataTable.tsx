import { useState } from "react";
import { nations } from "../data/nations";
import { nationStats } from "../data/stats";
import { useI18n } from "../i18n/context";

interface Props {
  hiddenNodes: Set<string>;
  onToggleNode: (id: string) => void;
  collapsed: boolean;
  onToggleCollapsed: () => void;
}

type SortKey = "name" | "population" | "gdp" | "defenseSpending" | "landArea";

export default function DataTable({ hiddenNodes, onToggleNode, collapsed, onToggleCollapsed }: Props) {
  const [sortBy, setSortBy] = useState<SortKey>("name");
  const [sortAsc, setSortAsc] = useState(true);
  const { t, nation } = useI18n();

  const rows = nations.map((n) => {
    const stats = nationStats[n.id];
    return {
      id: n.id,
      name: nation(n.id).name,
      flag: n.flagEmoji,
      population: stats?.population ?? 0,
      gdp: stats?.gdp ?? 0,
      defenseSpending: stats?.defenseSpending ?? 0,
      landArea: stats?.landArea ?? 0,
    };
  });

  const sorted = [...rows].sort((a, b) => {
    const mul = sortAsc ? 1 : -1;
    if (sortBy === "name") return mul * a.name.localeCompare(b.name);
    return mul * ((a[sortBy] as number) - (b[sortBy] as number));
  });

  const handleSort = (key: SortKey) => {
    if (sortBy === key) setSortAsc(!sortAsc);
    else { setSortBy(key); setSortAsc(key === "name"); }
  };

  const arrow = (key: SortKey) =>
    sortBy === key ? (sortAsc ? " \u25B2" : " \u25BC") : "";

  return (
    <div
      className={`absolute top-0 end-0 z-20 h-full flex flex-col bg-white/80 glass-panel border-s border-slate-200 shadow-lg transition-all duration-300 ${
        collapsed ? "w-7" : "w-[300px] md:w-[380px]"
      }`}
    >
      {/* Collapse toggle */}
      <button
        onClick={onToggleCollapsed}
        className="absolute -start-6 top-1/2 -translate-y-1/2 z-30 bg-white/95 border border-slate-200 border-e-0 rounded-s-md px-1 py-2.5 text-slate-400 hover:text-slate-600 transition-colors text-xs"
        title={collapsed ? "Show table" : "Hide table"}
      >
        <span className="rtl:-scale-x-100 inline-block">{collapsed ? "\u25B6" : "\u25C0"}</span>
      </button>

      {collapsed ? (
        <div className="flex-1 flex items-center justify-center">
          <span
            className="text-xs font-semibold text-slate-400 tracking-wider"
            style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
          >
            NATION DATA
          </span>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between px-2 py-1.5 border-b border-slate-100 shrink-0">
            <span className="text-sm font-semibold text-slate-700">{t.tableTitle}</span>
            <span className="text-[11px] text-slate-400">{nations.length}</span>
          </div>
          <div className="overflow-y-auto flex-1">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-slate-50">
                <tr className="text-left text-slate-500">
                  <th className="px-1 py-1 w-5"></th>
                  <th className="px-1 py-1 cursor-pointer hover:text-slate-700 select-none" onClick={() => handleSort("name")}>
                    {t.colNation}{arrow("name")}
                  </th>
                  <th className="px-1 py-1 text-end cursor-pointer hover:text-slate-700 select-none" onClick={() => handleSort("population")}>
                    {t.colPop}{arrow("population")}
                  </th>
                  <th className="px-1 py-1 text-end cursor-pointer hover:text-slate-700 select-none" onClick={() => handleSort("gdp")}>
                    {t.colGdp}{arrow("gdp")}
                  </th>
                  <th className="px-1 py-1 text-end cursor-pointer hover:text-slate-700 select-none" onClick={() => handleSort("defenseSpending")}>
                    {t.colDef}{arrow("defenseSpending")}
                  </th>
                  <th className="px-1 py-1 text-end cursor-pointer hover:text-slate-700 select-none" onClick={() => handleSort("landArea")}>
                    {t.colArea}{arrow("landArea")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((r) => {
                  const hidden = hiddenNodes.has(r.id);
                  return (
                    <tr
                      key={r.id}
                      className={`border-t border-slate-50 ${hidden ? "opacity-40" : "hover:bg-slate-50"}`}
                    >
                      <td className="px-1 py-0.5">
                        <input
                          type="checkbox"
                          checked={!hidden}
                          onChange={() => onToggleNode(r.id)}
                          className="w-3 h-3 accent-slate-600"
                        />
                      </td>
                      <td className="px-1 py-0.5 font-medium text-slate-700 whitespace-nowrap">
                        <span className="mr-0.5 text-[11px]">{r.flag}</span>
                        {r.name}
                      </td>
                      <td className="px-1 py-0.5 text-end tabular-nums text-slate-600">{r.population.toLocaleString()}</td>
                      <td className="px-1 py-0.5 text-end tabular-nums text-slate-600">{r.gdp.toLocaleString()}</td>
                      <td className="px-1 py-0.5 text-end tabular-nums text-slate-600">{r.defenseSpending.toLocaleString()}</td>
                      <td className="px-1 py-0.5 text-end tabular-nums text-slate-600">{r.landArea.toLocaleString()}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
