import { nationMap } from "../data/nations";
import { relationships, LAYER_COLORS, LAYER_LABELS, Layer } from "../data/relationships";

interface Props {
  nodeId: string;
  onClose: () => void;
}

export default function NodeTooltip({ nodeId, onClose }: Props) {
  const nation = nationMap.get(nodeId);
  if (!nation) return null;

  const rels = relationships.filter(
    (r) => r.source === nodeId || r.target === nodeId
  );

  const byLayer = (layer: Layer) => rels.filter((r) => r.layer === layer);

  return (
    <div className="absolute top-28 md:top-32 right-4 md:right-8 z-20 w-72 md:w-80 bg-white/95 backdrop-blur rounded-xl border border-slate-200 shadow-xl overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{nation.flagEmoji}</span>
          <div>
            <h3 className="font-semibold text-slate-800">{nation.name}</h3>
            <span className="text-xs text-slate-400 capitalize">{nation.region.replace("_", " ")}</span>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-slate-600 text-lg leading-none"
        >
          &times;
        </button>
      </div>
      <div className="px-4 py-3 text-sm text-slate-600 border-b border-slate-100">
        {nation.description}
      </div>
      <div className="px-4 py-3 space-y-2 max-h-64 overflow-y-auto">
        {(["military", "economic", "diplomatic", "energy"] as Layer[]).map((layer) => {
          const layerRels = byLayer(layer);
          if (layerRels.length === 0) return null;
          return (
            <div key={layer}>
              <h4
                className="text-xs font-semibold uppercase tracking-wide mb-1"
                style={{ color: LAYER_COLORS[layer] }}
              >
                {LAYER_LABELS[layer]} ({layerRels.length})
              </h4>
              {layerRels.map((r, i) => {
                const other = r.source === nodeId ? r.target : r.source;
                return (
                  <div key={i} className="text-xs text-slate-500 ml-2 mb-0.5">
                    {r.sentiment === "negative" ? "⚔" : r.sentiment === "positive" ? "🤝" : "◦"}{" "}
                    {other.charAt(0).toUpperCase() + other.slice(1)} — {r.label}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
