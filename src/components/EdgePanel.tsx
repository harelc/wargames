import { Relationship, LAYER_COLORS, LAYER_LABELS } from "../data/relationships";
import { nationMap } from "../data/nations";

interface Props {
  relationship: Relationship;
  position: { x: number; y: number };
  onClose: () => void;
}

export default function EdgePanel({ relationship: r, position, onClose }: Props) {
  const source = nationMap.get(r.source);
  const target = nationMap.get(r.target);
  if (!source || !target) return null;

  const sentimentIcon =
    r.sentiment === "positive" ? "🤝" : r.sentiment === "negative" ? "⚔️" : "◦";
  const sentimentLabel =
    r.sentiment === "positive" ? "Cooperative" : r.sentiment === "negative" ? "Hostile" : "Neutral";

  // Position the popup near click but keep it on screen
  const style: React.CSSProperties = {
    left: Math.min(position.x + 10, window.innerWidth - 340),
    top: Math.min(position.y - 20, window.innerHeight - 280),
  };

  return (
    <div
      className="absolute z-30 w-80 bg-white/95 backdrop-blur rounded-xl border border-slate-200 shadow-xl overflow-hidden"
      style={style}
    >
      <div
        className="px-4 py-2.5 flex items-center justify-between"
        style={{ backgroundColor: LAYER_COLORS[r.layer] + "15" }}
      >
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <span>{source.flagEmoji}</span>
          <span>{source.name}</span>
          <span className="text-slate-400">&harr;</span>
          <span>{target.flagEmoji}</span>
          <span>{target.name}</span>
        </div>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-slate-600 text-lg leading-none"
        >
          &times;
        </button>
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
            {LAYER_LABELS[r.layer]}
          </span>
          <span className="text-xs text-slate-500">
            {sentimentIcon} {sentimentLabel} · Strength {r.strength}/5
          </span>
        </div>
        <h4 className="text-sm font-semibold text-slate-800">{r.label}</h4>
        <p className="text-xs text-slate-600 leading-relaxed">{r.description}</p>
        {r.active && (
          <div className="flex items-center gap-1.5 text-xs text-red-600 font-medium">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            Active / Current events
          </div>
        )}
      </div>
    </div>
  );
}
