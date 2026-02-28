import { LAYER_COLORS, Layer } from "../data/relationships";
import { useI18n } from "../i18n/context";

const LAYERS: Layer[] = ["military", "economic", "diplomatic", "energy"];
const LAYER_KEYS: Record<Layer, "layerMilitary" | "layerEconomic" | "layerDiplomatic" | "layerEnergy"> = {
  military: "layerMilitary",
  economic: "layerEconomic",
  diplomatic: "layerDiplomatic",
  energy: "layerEnergy",
};

export default function Legend() {
  const { t } = useI18n();

  return (
    <div className="absolute bottom-14 start-4 md:start-8 z-10 bg-white/85 glass-panel rounded-lg border border-slate-200/80 shadow-lg px-3 py-2.5 text-xs">
      <div className="font-semibold text-slate-600 mb-1.5">{t.legendTitle}</div>
      <div className="space-y-1">
        {LAYERS.map((l) => (
          <div key={l} className="flex items-center gap-2">
            <span
              className="w-6 h-0.5 inline-block"
              style={{ backgroundColor: LAYER_COLORS[l] }}
            />
            <span className="text-slate-600">{t[LAYER_KEYS[l]]}</span>
          </div>
        ))}
      </div>
      <div className="mt-2 pt-2 border-t border-slate-100 space-y-1 text-slate-500">
        <div className="flex items-center gap-2">
          <svg width="24" height="4"><line x1="0" y1="2" x2="24" y2="2" stroke="#64748b" strokeWidth="2"/></svg>
          {t.legendCooperative}
        </div>
        <div className="flex items-center gap-2">
          <svg width="24" height="4"><line x1="0" y1="2" x2="24" y2="2" stroke="#64748b" strokeWidth="2" strokeDasharray="2,4"/></svg>
          {t.sentimentNeutral}
        </div>
        <div className="flex items-center gap-2">
          <svg width="24" height="4"><line x1="0" y1="2" x2="24" y2="2" stroke="#64748b" strokeWidth="2" strokeDasharray="8,8"/></svg>
          {t.legendHostile}
        </div>
      </div>
    </div>
  );
}
