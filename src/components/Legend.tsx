import { LAYER_COLORS, LAYER_LABELS, Layer } from "../data/relationships";

const LAYERS: Layer[] = ["military", "economic", "diplomatic", "energy"];

export default function Legend() {
  return (
    <div className="absolute bottom-14 left-4 md:left-8 z-10 bg-white/90 backdrop-blur rounded-lg border border-slate-200 px-3 py-2.5 text-xs">
      <div className="font-semibold text-slate-600 mb-1.5">Legend</div>
      <div className="space-y-1">
        {LAYERS.map((l) => (
          <div key={l} className="flex items-center gap-2">
            <span
              className="w-6 h-0.5 inline-block"
              style={{ backgroundColor: LAYER_COLORS[l] }}
            />
            <span className="text-slate-600">{LAYER_LABELS[l]}</span>
          </div>
        ))}
      </div>
      <div className="mt-2 pt-2 border-t border-slate-100 space-y-1 text-slate-500">
        <div className="flex items-center gap-2">
          <span className="w-6 h-0 border-t-2 border-slate-400 inline-block" />
          Cooperative
        </div>
        <div className="flex items-center gap-2">
          <span className="w-6 h-0 border-t-2 border-dashed border-slate-400 inline-block" />
          Hostile / Sanctioned
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse inline-block" />
          Active conflict
        </div>
      </div>
    </div>
  );
}
