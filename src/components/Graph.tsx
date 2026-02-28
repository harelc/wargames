import { useRef } from "react";
import { useForceGraph } from "../hooks/useForceGraph";
import { Layer, Relationship } from "../data/relationships";
import { useI18n } from "../i18n/context";

interface Props {
  activeLayers: Set<Layer>;
  activeSentiments: Set<string>;
  minStrength: number;
  selectedNode: string | null;
  highlightedNode: string | null;
  scenarioNodes: Set<string>;
  hiddenNodes: Set<string>;
  tableCollapsed: boolean;
  onNodeClick: (id: string | null) => void;
  onEdgeHover: (rel: Relationship | null, x: number, y: number) => void;
}

export default function Graph(props: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const { locale, nation } = useI18n();

  const { zoomIn, zoomOut, fitZoom } = useForceGraph(svgRef, {
    activeLayers: props.activeLayers,
    activeSentiments: props.activeSentiments,
    minStrength: props.minStrength,
    selectedNode: props.selectedNode,
    highlightedNode: props.highlightedNode,
    scenarioNodes: props.scenarioNodes,
    hiddenNodes: props.hiddenNodes,
    tableCollapsed: props.tableCollapsed,
    locale,
    nationName: (id: string) => nation(id).name,
    onNodeClick: props.onNodeClick,
    onEdgeHover: props.onEdgeHover,
  });

  const btnClass =
    "w-7 h-7 flex items-center justify-center rounded bg-white/95 border border-slate-200 text-slate-500 hover:text-slate-700 hover:bg-white text-sm font-medium select-none";

  return (
    <>
      <svg
        ref={svgRef}
        className="w-full h-full"
        style={{ background: "#FAFAF8" }}
      />
      <div className="absolute bottom-14 end-[316px] md:end-[396px] z-10 flex flex-col gap-1">
        <button onClick={zoomIn} className={btnClass} title="Zoom in">+</button>
        <button onClick={zoomOut} className={btnClass} title="Zoom out">&minus;</button>
        <button onClick={fitZoom} className={btnClass} title="Fit to view">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" />
          </svg>
        </button>
      </div>
    </>
  );
}
