import { useI18n } from "../i18n/context";

interface Props {
  minStrength: number;
  onChange: (min: number) => void;
}

export default function StrengthFilter({ minStrength, onChange }: Props) {
  const { t } = useI18n();
  return (
    <div className="flex items-center gap-2 pointer-events-auto">
      <span className="text-[11px] font-medium text-slate-500">{t.strength}</span>
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            onClick={() => onChange(minStrength === n ? 1 : n)}
            className="w-5 h-5 rounded text-[10px] font-bold transition-all border"
            style={{
              backgroundColor: n >= minStrength ? "#334155" : "#f1f5f9",
              borderColor: n >= minStrength ? "#334155" : "#cbd5e1",
              color: n >= minStrength ? "#fff" : "#94a3b8",
            }}
          >
            {n}
          </button>
        ))}
      </div>
      {minStrength > 1 && (
        <span className="text-[10px] text-slate-400">{minStrength}+ only</span>
      )}
    </div>
  );
}
