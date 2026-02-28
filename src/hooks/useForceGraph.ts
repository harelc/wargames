import { useEffect, useRef } from "react";
import * as d3 from "d3";
import { nations } from "../data/nations";
import { relationships, Relationship, Layer, LAYER_COLORS } from "../data/relationships";

export interface SimNode extends d3.SimulationNodeDatum {
  id: string;
  name: string;
  region: string;
  flagEmoji: string;
  flagCode: string;
}

export interface SimLink extends d3.SimulationLinkDatum<SimNode> {
  source: SimNode | string;
  target: SimNode | string;
  layer: Layer;
  strength: number;
  sentiment: string;
  label: string;
  description: string;
  active: boolean;
  _rel: Relationship;
}

interface UseForceGraphOptions {
  activeLayers: Set<Layer>;
  selectedNode: string | null;
  highlightedNode: string | null;
  scenarioNodes: Set<string>;
  onNodeClick: (id: string | null) => void;
  onEdgeClick: (rel: Relationship | null, x: number, y: number) => void;
}

function nodeRadius(region: string) {
  return region === "major_power" ? 26 : region === "gulf" ? 22 : 19;
}

export function useForceGraph(
  containerRef: React.RefObject<SVGSVGElement | null>,
  options: UseForceGraphOptions
) {
  const linksRef = useRef<SimLink[]>([]);
  const callbacksRef = useRef(options);
  callbacksRef.current = options;

  // Initialize D3 graph once
  useEffect(() => {
    const svgEl = containerRef.current;
    if (!svgEl) return;

    const svg = d3.select(svgEl);
    svg.selectAll("*").remove();

    const width = svgEl.clientWidth;
    const height = svgEl.clientHeight;

    // --- Defs: clip paths, filters, gradients ---
    const defs = svg.append("defs");

    // Glow filter for active edges
    const glow = defs.append("filter").attr("id", "glow");
    glow.append("feGaussianBlur").attr("stdDeviation", "3").attr("result", "blur");
    const merge = glow.append("feMerge");
    merge.append("feMergeNode").attr("in", "blur");
    merge.append("feMergeNode").attr("in", "SourceGraphic");

    const nodes: SimNode[] = nations.map((n) => ({
      id: n.id,
      name: n.name,
      region: n.region,
      flagEmoji: n.flagEmoji,
      flagCode: n.flagCode,
    }));

    // Clip paths for rounded-rect flags (shows more of the flag than circles)
    nodes.forEach((n) => {
      const r = nodeRadius(n.region);
      const s = (r - 2) * 2; // side length
      const rr = 6; // corner radius
      defs
        .append("clipPath")
        .attr("id", `clip-${n.id}`)
        .append("rect")
        .attr("x", -s / 2)
        .attr("y", -s / 2)
        .attr("width", s)
        .attr("height", s)
        .attr("rx", rr)
        .attr("ry", rr);
    });

    const links: SimLink[] = relationships.map((r) => ({
      source: r.source,
      target: r.target,
      layer: r.layer,
      strength: r.strength,
      sentiment: r.sentiment,
      label: r.label,
      description: r.description,
      active: r.active,
      _rel: r,
    }));

    linksRef.current = links;

    const sim = d3
      .forceSimulation<SimNode>(nodes)
      .force(
        "link",
        d3
          .forceLink<SimNode, SimLink>(links)
          .id((d) => d.id)
          .distance(160)
      )
      .force("charge", d3.forceManyBody().strength(-650))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collision", d3.forceCollide().radius((d) => nodeRadius((d as SimNode).region) + 16))
      .force("x", d3.forceX(width / 2).strength(0.04))
      .force("y", d3.forceY(height / 2).strength(0.04));

    const g = svg.append("g").attr("class", "graph-root");

    const zoom = d3
      .zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.3, 4])
      .on("zoom", (event) => {
        g.attr("transform", event.transform);
      });

    (svg as unknown as d3.Selection<SVGSVGElement, unknown, null, undefined>).call(zoom);

    const edgeG = g.append("g").attr("class", "edges");
    const nodeG = g.append("g").attr("class", "nodes");

    // --- Edges ---
    const edgeSelection = edgeG
      .selectAll<SVGLineElement, SimLink>("line")
      .data(links)
      .join("line")
      .attr("class", (d) => `edge-line ${d.active ? "edge-active" : ""}`)
      .attr("stroke", (d) => LAYER_COLORS[d.layer])
      .attr("stroke-width", (d) => d.strength * 1.2)
      .attr("stroke-opacity", 0.45)
      .attr("stroke-dasharray", (d) =>
        d.sentiment === "negative" ? "8,5" : d.sentiment === "neutral" ? "3,4" : "none"
      )
      .attr("stroke-linecap", "round")
      .attr("filter", (d) => (d.active ? "url(#glow)" : null))
      .style("cursor", "pointer")
      .on("click", (event, d) => {
        event.stopPropagation();
        const [x, y] = d3.pointer(event, svgEl);
        callbacksRef.current.onEdgeClick(d._rel, x, y);
      });

    // --- Nodes ---
    const nodeSelection = nodeG
      .selectAll<SVGGElement, SimNode>("g")
      .data(nodes)
      .join("g")
      .attr("class", "node-group")
      .call(
        d3
          .drag<SVGGElement, SimNode>()
          .on("start", (event, d) => {
            if (!event.active) sim.alphaTarget(0.3).restart();
            d.fx = d.x;
            d.fy = d.y;
          })
          .on("drag", (event, d) => {
            d.fx = event.x;
            d.fy = event.y;
          })
          .on("end", (event, d) => {
            if (!event.active) sim.alphaTarget(0);
            d.fx = null;
            d.fy = null;
          })
      )
      .on("click", (event, d) => {
        event.stopPropagation();
        callbacksRef.current.onNodeClick(d.id);
      });

    // Outer ring (border) — rounded rectangle
    nodeSelection
      .append("rect")
      .attr("class", "node-ring")
      .attr("x", (d) => -nodeRadius(d.region))
      .attr("y", (d) => -nodeRadius(d.region))
      .attr("width", (d) => nodeRadius(d.region) * 2)
      .attr("height", (d) => nodeRadius(d.region) * 2)
      .attr("rx", 7)
      .attr("ry", 7)
      .attr("fill", "white")
      .attr("stroke", "#94a3b8")
      .attr("stroke-width", 2)
      .style("filter", "drop-shadow(0 2px 6px rgba(0,0,0,0.15))");

    // Flag image (clipped to circle)
    nodeSelection
      .append("image")
      .attr("href", (d) => `https://flagcdn.com/w160/${d.flagCode}.png`)
      .attr("width", (d) => (nodeRadius(d.region) - 2) * 2)
      .attr("height", (d) => (nodeRadius(d.region) - 2) * 2)
      .attr("x", (d) => -(nodeRadius(d.region) - 2))
      .attr("y", (d) => -(nodeRadius(d.region) - 2))
      .attr("clip-path", (d) => `url(#clip-${d.id})`)
      .attr("preserveAspectRatio", "xMidYMid slice")
      .style("pointer-events", "none");

    // Labels with background
    nodeSelection
      .append("text")
      .text((d) => d.name)
      .attr("text-anchor", "middle")
      .attr("dy", (d) => nodeRadius(d.region) + 14)
      .attr("font-size", "10.5px")
      .attr("font-weight", "600")
      .attr("fill", "#334155")
      .attr("paint-order", "stroke")
      .attr("stroke", "#FAFAF8")
      .attr("stroke-width", 3)
      .attr("stroke-linejoin", "round")
      .style("pointer-events", "none");

    // Click background to deselect
    svg.on("click", () => {
      callbacksRef.current.onNodeClick(null);
      callbacksRef.current.onEdgeClick(null, 0, 0);
    });

    // --- Tick ---
    sim.on("tick", () => {
      edgeSelection
        .attr("x1", (d) => (d.source as SimNode).x!)
        .attr("y1", (d) => (d.source as SimNode).y!)
        .attr("x2", (d) => (d.target as SimNode).x!)
        .attr("y2", (d) => (d.target as SimNode).y!);

      nodeSelection.attr("transform", (d) => `translate(${d.x},${d.y})`);
    });

    return () => {
      sim.stop();
      svg.selectAll("*").remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update visibility
  const activeLayers = options.activeLayers;
  const selectedNode = options.selectedNode;
  const highlightedNode = options.highlightedNode;
  const scenarioNodes = options.scenarioNodes;
  const layerKey = [...activeLayers].sort().join(",");
  const scenarioKey = [...scenarioNodes].sort().join(",");

  useEffect(() => {
    const svgEl = containerRef.current;
    if (!svgEl) return;

    const svg = d3.select(svgEl);
    const focusNode = selectedNode || highlightedNode;
    const hasScenario = scenarioNodes.size > 0;

    // Get connected node IDs for the focused node
    const connectedIds = new Set<string>();
    if (focusNode) {
      linksRef.current.forEach((l) => {
        const sId = typeof l.source === "string" ? l.source : (l.source as SimNode).id;
        const tId = typeof l.target === "string" ? l.target : (l.target as SimNode).id;
        if (activeLayers.has(l.layer)) {
          if (sId === focusNode) connectedIds.add(tId);
          if (tId === focusNode) connectedIds.add(sId);
        }
      });
      connectedIds.add(focusNode);
    }

    // Update edges
    svg.selectAll<SVGLineElement, SimLink>(".edge-line").each(function (d) {
      const el = d3.select(this);
      const visible = activeLayers.has(d.layer);
      el.attr("display", visible ? null : "none");

      if (!visible) return;

      const sId = typeof d.source === "string" ? d.source : (d.source as SimNode).id;
      const tId = typeof d.target === "string" ? d.target : (d.target as SimNode).id;

      if (focusNode) {
        const connected = sId === focusNode || tId === focusNode;
        el.attr("stroke-opacity", connected ? 0.85 : 0.06);
        el.attr("stroke-width", connected ? d.strength * 2.2 : d.strength * 0.6);
      } else if (hasScenario) {
        const inScenario = scenarioNodes.has(sId) && scenarioNodes.has(tId);
        el.attr("stroke-opacity", inScenario ? 0.7 : 0.06);
        el.attr("stroke-width", inScenario ? d.strength * 1.6 : d.strength * 0.6);
      } else {
        el.attr("stroke-opacity", 0.45);
        el.attr("stroke-width", d.strength * 1.2);
      }
    });

    // Update nodes
    svg.selectAll<SVGGElement, SimNode>(".node-group").each(function (d) {
      const el = d3.select(this);
      if (focusNode) {
        el.attr("opacity", connectedIds.has(d.id) ? 1 : 0.12);
      } else if (hasScenario) {
        el.attr("opacity", scenarioNodes.has(d.id) ? 1 : 0.15);
      } else {
        el.attr("opacity", 1);
      }
      el.select(".node-ring")
        .attr("stroke", d.id === selectedNode ? "#1e293b" : "#94a3b8")
        .attr("stroke-width", d.id === selectedNode ? 3.5 : 2);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [layerKey, selectedNode, highlightedNode, scenarioKey]);
}
