import { scenarios, Scenario } from "../data/scenarios";
import { useI18n } from "../i18n/context";

interface Props {
  activeScenario: string | null;
  onSelect: (scenario: Scenario | null) => void;
}

export default function ScenarioPicker({ activeScenario, onSelect }: Props) {
  const { scenario: getScenario } = useI18n();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const id = e.target.value;
    if (id === "") {
      onSelect(null);
    } else {
      const s = scenarios.find((sc) => sc.id === id) ?? null;
      onSelect(s);
    }
  };

  return (
    <div className="pointer-events-auto">
      <select
        value={activeScenario ?? ""}
        onChange={handleChange}
        className="px-2.5 py-1.5 rounded-md text-[11px] font-medium border border-slate-200 bg-white/90 text-slate-600 cursor-pointer outline-none focus:border-slate-400 transition-colors"
      >
        <option value="">{getScenario("all")?.title ?? "Lens: All"}</option>
        {scenarios.filter((s) => s.id !== "all").map((s) => (
          <option key={s.id} value={s.id}>
            {getScenario(s.id)?.title ?? s.title}
          </option>
        ))}
      </select>
    </div>
  );
}
