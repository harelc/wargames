import { Layer, LAYER_COLORS, LAYER_LABELS } from "../data/relationships";

const LAYERS: Layer[] = ["military", "economic", "diplomatic", "energy"];

interface Props {
  activeLayers: Set<Layer>;
  onToggle: (layer: Layer) => void;
}

export default function LayerToggle({ activeLayers, onToggle }: Props) {
  return (
    <div className="flex flex-wrap gap-2 pointer-events-auto">
      {LAYERS.map((layer) => {
        const active = activeLayers.has(layer);
        const color = LAYER_COLORS[layer];
        return (
          <button
            key={layer}
            onClick={() => onToggle(layer)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all border"
            style={{
              backgroundColor: active ? color + "18" : "#FAFAF8",
              borderColor: active ? color : "#cbd5e1",
              color: active ? color : "#94a3b8",
            }}
          >
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: active ? color : "#cbd5e1" }}
            />
            {LAYER_LABELS[layer]}
          </button>
        );
      })}
    </div>
  );
}
