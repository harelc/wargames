import { useRef } from "react";
import { useForceGraph } from "../hooks/useForceGraph";
import { Layer, Relationship } from "../data/relationships";

interface Props {
  activeLayers: Set<Layer>;
  selectedNode: string | null;
  highlightedNode: string | null;
  scenarioNodes: Set<string>;
  onNodeClick: (id: string | null) => void;
  onEdgeClick: (rel: Relationship | null, x: number, y: number) => void;
}

export default function Graph({
  activeLayers,
  selectedNode,
  highlightedNode,
  scenarioNodes,
  onNodeClick,
  onEdgeClick,
}: Props) {
  const svgRef = useRef<SVGSVGElement>(null);

  useForceGraph(svgRef, {
    activeLayers,
    selectedNode,
    highlightedNode,
    scenarioNodes,
    onNodeClick,
    onEdgeClick,
  });

  return (
    <svg
      ref={svgRef}
      className="w-full h-full"
      style={{ background: "#FAFAF8" }}
    />
  );
}
