import { useI18n } from "../i18n/context";

const SENTIMENTS = [
  { key: "positive", uiKey: "sentimentCooperative" as const, dash: "none" },
  { key: "neutral", uiKey: "sentimentNeutral" as const, dash: "2,4" },
  { key: "negative", uiKey: "sentimentHostile" as const, dash: "8,8" },
];

interface Props {
  activeSentiments: Set<string>;
  onToggle: (s: string) => void;
}

export default function SentimentFilter({ activeSentiments, onToggle }: Props) {
  const { t } = useI18n();

  return (
    <div className="flex flex-wrap gap-1.5 pointer-events-auto">
      {SENTIMENTS.map(({ key, uiKey, dash }) => {
        const active = activeSentiments.has(key);
        return (
          <button
            key={key}
            onClick={() => onToggle(key)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium transition-all border"
            style={{
              backgroundColor: active ? "#33415515" : "#FAFAF8",
              borderColor: active ? "#334155" : "#cbd5e1",
              color: active ? "#334155" : "#94a3b8",
            }}
          >
            <svg width="16" height="4">
              <line
                x1="0" y1="2" x2="16" y2="2"
                stroke={active ? "#334155" : "#cbd5e1"}
                strokeWidth="2"
                strokeDasharray={dash}
                strokeLinecap="round"
              />
            </svg>
            {t[uiKey]}
          </button>
        );
      })}
    </div>
  );
}
