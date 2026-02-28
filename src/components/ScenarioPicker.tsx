import { scenarios, Scenario } from "../data/scenarios";

interface Props {
  activeScenario: string | null;
  onSelect: (scenario: Scenario | null) => void;
}

export default function ScenarioPicker({ activeScenario, onSelect }: Props) {
  return (
    <div className="flex flex-wrap gap-1.5 pointer-events-auto">
      {scenarios.map((s) => {
        const active = activeScenario === s.id;
        return (
          <button
            key={s.id}
            onClick={() => onSelect(active ? null : s)}
            className="px-2.5 py-1 rounded-md text-[11px] font-medium transition-all border"
            style={{
              backgroundColor: active ? "#1e293b" : "rgba(255,255,255,0.85)",
              borderColor: active ? "#1e293b" : "#e2e8f0",
              color: active ? "#fff" : "#64748b",
            }}
          >
            {s.title}
          </button>
        );
      })}
    </div>
  );
}
