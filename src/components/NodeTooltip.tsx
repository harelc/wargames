import { nationMap } from "../data/nations";
import { relationships, LAYER_COLORS, Layer } from "../data/relationships";
import { useI18n } from "../i18n/context";
import SentimentIcon from "./SentimentIcon";

const LAYER_KEYS: Record<Layer, "layerMilitary" | "layerEconomic" | "layerDiplomatic" | "layerEnergy"> = {
  military: "layerMilitary",
  economic: "layerEconomic",
  diplomatic: "layerDiplomatic",
  energy: "layerEnergy",
};

interface Props {
  nodeId: string;
  onClose: () => void;
}

export default function NodeTooltip({ nodeId, onClose }: Props) {
  const { t, nation, rel } = useI18n();
  const raw = nationMap.get(nodeId);
  if (!raw) return null;

  const n = nation(nodeId);
  const rels = relationships.filter(
    (r) => r.source === nodeId || r.target === nodeId
  );

  const byLayer = (layer: Layer) => rels.filter((r) => r.layer === layer);

  return (
    <div className="absolute top-28 md:top-32 start-4 md:start-8 z-20 w-72 md:w-80 bg-white/80 glass-panel rounded-xl border border-slate-200 shadow-xl overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{raw.flagEmoji}</span>
          <div>
            <h3 className="font-semibold text-slate-800">{n.name}</h3>
            <span className="text-xs text-slate-400 capitalize">{
              { gulf: t.regionGulf, levant: t.regionLevant, major_power: t.regionMajorPower, other: t.regionOther }[raw.region]
            }</span>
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
        {n.description}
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
                {t[LAYER_KEYS[layer]]} ({layerRels.length})
              </h4>
              {layerRels.map((r, i) => {
                const otherId = r.source === nodeId ? r.target : r.source;
                const otherName = nation(otherId).name;
                const translated = rel(r.source, r.target, r.layer);
                return (
                  <div key={i} className="text-xs text-slate-500 ml-2 mb-0.5">
                    <SentimentIcon sentiment={r.sentiment} size={14} />{" "}
                    {otherName} — {translated?.label ?? r.label}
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
