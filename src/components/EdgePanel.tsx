import { Relationship, LAYER_COLORS } from "../data/relationships";
import { nationMap } from "../data/nations";
import { useI18n } from "../i18n/context";
import SentimentIcon from "./SentimentIcon";

interface Props {
  relationship: Relationship;
  position: { x: number; y: number };
}

export default function EdgePanel({ relationship: r, position }: Props) {
  const { t, nation, rel } = useI18n();
  const source = nationMap.get(r.source);
  const target = nationMap.get(r.target);
  if (!source || !target) return null;

  const translated = rel(r.source, r.target, r.layer);
  const sentimentLabel =
    r.sentiment === "positive" ? t.sentimentCooperative : r.sentiment === "negative" ? t.sentimentHostile : t.sentimentNeutral;

  const layerKey = `layer${r.layer.charAt(0).toUpperCase() + r.layer.slice(1)}` as keyof typeof t;

  const style: React.CSSProperties = {
    left: Math.min(position.x + 10, window.innerWidth - 340),
    top: Math.min(position.y - 20, window.innerHeight - 280),
  };

  return (
    <div
      className="absolute z-30 w-80 bg-white/80 glass-panel rounded-xl border border-slate-200 shadow-xl overflow-hidden pointer-events-none"
      style={style}
    >
      <div
        className="px-4 py-2.5 flex items-center gap-2 text-sm font-semibold text-slate-700"
        style={{ backgroundColor: LAYER_COLORS[r.layer] + "15" }}
      >
        <span>{source.flagEmoji}</span>
        <span>{nation(r.source).name}</span>
        <span className="text-slate-400">&harr;</span>
        <span>{target.flagEmoji}</span>
        <span>{nation(r.target).name}</span>
      </div>
      <div className="px-4 py-3 space-y-2">
        <div className="flex items-center justify-between">
          <span
            className="text-xs font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full"
            style={{
              color: LAYER_COLORS[r.layer],
              backgroundColor: LAYER_COLORS[r.layer] + "18",
            }}
          >
            {t[layerKey] as string}
          </span>
          <span className="text-xs text-slate-500 flex items-center gap-1">
            <SentimentIcon sentiment={r.sentiment} size={16} /> {sentimentLabel} · {t.strength} {r.strength}/5
          </span>
        </div>
        <h4 className="text-sm font-semibold text-slate-800">{translated?.label ?? r.label}</h4>
        <p className="text-xs text-slate-600 leading-relaxed">{translated?.description ?? r.description}</p>
      </div>
    </div>
  );
}
