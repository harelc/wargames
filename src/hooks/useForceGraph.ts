import { useEffect, useRef, useCallback } from "react";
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
  _offsetIndex?: number;
  _offsetCount?: number;
}

export interface UseForceGraphOptions {
  activeLayers: Set<Layer>;
  activeSentiments: Set<string>;
  minStrength: number;
  selectedNode: string | null;
  highlightedNode: string | null;
  scenarioNodes: Set<string>;
  hiddenNodes: Set<string>;
  tableCollapsed: boolean;
  locale: string;
  nationName: (id: string) => string;
  onNodeClick: (id: string | null) => void;
  onEdgeHover: (rel: Relationship | null, x: number, y: number) => void;
}

// Flag-like rectangular dimensions (3:2 aspect ratio)
// Sized by centrality to the Iran-Israel arena
const NODE_SCALE: Record<string, number> = {
  usa: 1.5, iran: 1.4, israel: 1.4, saudi: 1.3, russia: 1.25, china: 1.25,
  turkey: 1.15, egypt: 1.1, uae: 1.1, iraq: 1.1, uk: 1.1, france: 1.05,
  india: 1.05, eu: 1.1, hamas: 1.05, qatar: 1.0, yemen: 1.0, lebanon: 1.0,
};
function nodeSize(region: string, id?: string): { w: number; h: number } {
  const scale = (id && NODE_SCALE[id]) || (region === "major_power" ? 1.1 : 0.9);
  return { w: Math.round(36 * scale), h: Math.round(24 * scale) };
}

function dashPattern(sentiment: string) {
  return sentiment === "negative" ? "8,8" : sentiment === "neutral" ? "2,4" : "none";
}

const STRIPE_WIDTH = 5; // px per stripe in a ribbon

/** Build an SVG path `d` string for an edge. Multi-edges are offset as tight parallel stripes. */
function edgePathD(d: SimLink): string {
  const s = d.source as SimNode;
  const t = d.target as SimNode;
  const sx = s.x ?? 0;
  const sy = s.y ?? 0;
  const tx = t.x ?? 0;
  const ty = t.y ?? 0;

  const count = d._offsetCount ?? 1;

  if (count <= 1) {
    return `M${sx},${sy}L${tx},${ty}`;
  }

  const idx = d._offsetIndex ?? 0;

  // Perpendicular unit vector
  const dx = tx - sx;
  const dy = ty - sy;
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;

  // Tight parallel straight lines, centered as a ribbon
  const mid = (count - 1) / 2;
  const offset = (idx - mid) * STRIPE_WIDTH;

  const osx = sx + nx * offset;
  const osy = sy + ny * offset;
  const otx = tx + nx * offset;
  const oty = ty + ny * offset;

  return `M${osx},${osy}L${otx},${oty}`;
}

export function useForceGraph(
  containerRef: React.RefObject<SVGSVGElement | null>,
  options: UseForceGraphOptions
) {
  const linksRef = useRef<SimLink[]>([]);
  const nodesRef = useRef<SimNode[]>([]);
  const callbacksRef = useRef(options);
  callbacksRef.current = options;
  const zoomRef = useRef<d3.ZoomBehavior<SVGSVGElement, unknown> | null>(null);

  // Initialize D3 graph once
  useEffect(() => {
    const svgEl = containerRef.current;
    if (!svgEl) return;

    const svg = d3.select(svgEl);
    svg.selectAll("*").remove();

    const width = svgEl.clientWidth;
    const height = svgEl.clientHeight;

    const defs = svg.append("defs");

    // Glow filter for hovered edges
    const glowFilter = defs.append("filter").attr("id", "edge-glow").attr("x", "-50%").attr("y", "-50%").attr("width", "200%").attr("height", "200%");
    glowFilter.append("feGaussianBlur").attr("in", "SourceGraphic").attr("stdDeviation", "3").attr("result", "blur");
    glowFilter.append("feColorMatrix").attr("in", "blur").attr("type", "saturate").attr("values", "3").attr("result", "glow");
    const glowMerge = glowFilter.append("feMerge");
    glowMerge.append("feMergeNode").attr("in", "glow");
    glowMerge.append("feMergeNode").attr("in", "SourceGraphic");

    const nodes: SimNode[] = nations.map((n) => ({
      id: n.id,
      name: n.name,
      region: n.region,
      flagEmoji: n.flagEmoji,
      flagCode: n.flagCode,
    }));
    nodesRef.current = nodes;

    // Clip paths — rounded rectangles matching flag aspect ratio
    nodes.forEach((n) => {
      const { w, h } = nodeSize(n.region, n.id);
      defs
        .append("clipPath")
        .attr("id", `clip-${n.id}`)
        .append("rect")
        .attr("x", -w / 2)
        .attr("y", -h / 2)
        .attr("width", w)
        .attr("height", h)
        .attr("rx", 4)
        .attr("ry", 4);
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

    // --- Compute parallel-edge offsets ---
    const pairMap = new Map<string, SimLink[]>();
    links.forEach((l) => {
      const sId = typeof l.source === "string" ? l.source : (l.source as SimNode).id;
      const tId = typeof l.target === "string" ? l.target : (l.target as SimNode).id;
      const key = sId < tId ? `${sId}|${tId}` : `${tId}|${sId}`;
      if (!pairMap.has(key)) pairMap.set(key, []);
      pairMap.get(key)!.push(l);
    });
    pairMap.forEach((group) => {
      const n = group.length;
      group.forEach((l, i) => {
        l._offsetCount = n;
        l._offsetIndex = i;
      });
    });

    // --- Sentiment-aware link forces ---
    // Cooperative: short & strong → tight clusters
    // Hostile: long & firm → rivals pushed apart
    // Neutral: medium & weak → loose association
    function linkDistance(d: SimLink) {
      if (d.sentiment === "positive") return 50 + (5 - d.strength) * 14;  // 50–106
      if (d.sentiment === "neutral") return 170;
      return 350 + d.strength * 50;  // 400–600
    }
    function linkStrength(d: SimLink) {
      if (d.sentiment === "positive") return 0.5 + d.strength * 0.1; // 0.6–1.0
      if (d.sentiment === "neutral") return 0.06;
      return 0.25 + d.strength * 0.06; // 0.31–0.55
    }

    // --- Shared-ally clustering (isotropic) ---
    // Nodes with overlapping ally sets attract, reinforcing bloc structure
    const positiveNeighbors = new Map<string, Set<string>>();
    links.forEach((l) => {
      if (l.sentiment !== "positive") return;
      const sId = typeof l.source === "string" ? l.source : (l.source as SimNode).id;
      const tId = typeof l.target === "string" ? l.target : (l.target as SimNode).id;
      if (!positiveNeighbors.has(sId)) positiveNeighbors.set(sId, new Set());
      if (!positiveNeighbors.has(tId)) positiveNeighbors.set(tId, new Set());
      positiveNeighbors.get(sId)!.add(tId);
      positiveNeighbors.get(tId)!.add(sId);
    });

    function clusterForce(alpha: number) {
      const k = alpha * 0.12;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const aSet = positiveNeighbors.get(a.id);
          const bSet = positiveNeighbors.get(b.id);
          if (!aSet || !bSet || aSet.size === 0 || bSet.size === 0) continue;
          let shared = 0;
          aSet.forEach((id) => { if (bSet.has(id)) shared++; });
          if (shared === 0) continue;
          const union = new Set([...aSet, ...bSet]).size;
          const jaccard = shared / union;
          const dx = (b.x ?? 0) - (a.x ?? 0);
          const dy = (b.y ?? 0) - (a.y ?? 0);
          const pull = k * jaccard * jaccard;
          a.vx! += dx * pull;
          a.vy! += dy * pull;
          b.vx! -= dx * pull;
          b.vy! -= dy * pull;
        }
      }
    }

    // (Layout simulation is created fresh inside runLayout())

    const g = svg.append("g").attr("class", "graph-root");

    const zoom = zoomRef.current = d3
      .zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.3, 4])
      .clickDistance(4)
      // Left-click pan only on background (not nodes); scroll-wheel zoom everywhere; block right-click
      .filter((event) => {
        if (event.type === "mousedown") {
          if (event.button !== 0) return false;
          // Only allow pan when clicking the SVG background, not nodes/edges
          const target = event.target as Element;
          return !target.closest(".node-group") && !target.closest(".edge-hit");
        }
        return true;
      })
      .on("zoom", (event) => {
        g.attr("transform", event.transform);
      });

    (svg as unknown as d3.Selection<SVGSVGElement, unknown, null, undefined>).call(zoom);

    const edgeHitG = g.append("g").attr("class", "edge-hits");
    const edgeG = g.append("g").attr("class", "edges");
    const nodeG = g.append("g").attr("class", "nodes");

    // --- Edges (paths for curved parallel edges) ---
    // Invisible wide hit-area paths for easier clicking/hovering
    const edgeHitArea = edgeHitG
      .selectAll<SVGPathElement, SimLink>("path.edge-hit")
      .data(links)
      .join("path")
      .attr("class", "edge-hit")
      .attr("fill", "none")
      .attr("stroke", "transparent")
      .attr("stroke-width", 14)
      .style("cursor", "default")
      .on("mouseenter", (event, d) => {
        // Show tooltip only when a node is selected
        const opts = callbacksRef.current;
        if (opts.selectedNode) {
          const [x, y] = d3.pointer(event, svgEl);
          opts.onEdgeHover(d._rel, x, y);
        }
        // Highlight all edges in the same ribbon group with glow effect
        const sId = typeof d.source === "string" ? d.source : (d.source as SimNode).id;
        const tId = typeof d.target === "string" ? d.target : (d.target as SimNode).id;
        const pairKey = sId < tId ? `${sId}|${tId}` : `${tId}|${sId}`;
        // Dim all other visible edges
        edgeSelection.each(function (e) {
          const el = d3.select(this);
          if (el.attr("display") === "none") return;
          const esId = typeof e.source === "string" ? e.source : (e.source as SimNode).id;
          const etId = typeof e.target === "string" ? e.target : (e.target as SimNode).id;
          const eKey = esId < etId ? `${esId}|${etId}` : `${etId}|${esId}`;
          if (eKey === pairKey) {
            el.attr("stroke-opacity", 1)
              .attr("stroke-width", (e._offsetCount ?? 1) > 1 ? STRIPE_WIDTH + 3 : e.strength * 3.5)
              .attr("filter", "url(#edge-glow)");
          } else {
            el.attr("stroke-opacity", 0.15);
          }
        });
      })
      .on("mouseleave", () => {
        // Hide edge tooltip
        callbacksRef.current.onEdgeHover(null, 0, 0);
        // Re-apply correct state considering current focus/scenario
        const opts = callbacksRef.current;
        const focus = opts.selectedNode || opts.highlightedNode;
        const hasScenario = opts.scenarioNodes.size > 0;
        const isRibbon = (d: SimLink) => (d._offsetCount ?? 1) > 1;
        edgeSelection.each(function (d) {
          const el = d3.select(this);
          el.attr("filter", null); // remove glow
          if (el.attr("display") === "none") return;
          const sId = typeof d.source === "string" ? d.source : (d.source as SimNode).id;
          const tId = typeof d.target === "string" ? d.target : (d.target as SimNode).id;
          if (focus) {
            const connected = sId === focus || tId === focus;
            el.attr("display", connected ? null : "none");
            if (connected) {
              el.attr("stroke-opacity", 0.85);
              el.attr("stroke-width", isRibbon(d) ? STRIPE_WIDTH : d.strength * 2.2);
            }
          } else if (hasScenario) {
            const inScenario = opts.scenarioNodes.has(sId) && opts.scenarioNodes.has(tId);
            el.attr("display", inScenario ? null : "none");
            if (inScenario) {
              el.attr("stroke-opacity", 0.7);
              el.attr("stroke-width", isRibbon(d) ? STRIPE_WIDTH : d.strength * 1.6);
            }
          } else {
            el.attr("stroke-opacity", 0.45);
            el.attr("stroke-width", isRibbon(d) ? STRIPE_WIDTH : d.strength * 1.2);
          }
        });
      });

    const edgeSelection = edgeG
      .selectAll<SVGPathElement, SimLink>("path.edge-line")
      .data(links)
      .join("path")
      .attr("class", "edge-line")
      .attr("fill", "none")
      .attr("stroke", (d) => LAYER_COLORS[d.layer])
      .attr("stroke-width", (d) => (d._offsetCount ?? 1) > 1 ? STRIPE_WIDTH : d.strength * 1.2)
      .attr("stroke-opacity", (d) => (d._offsetCount ?? 1) > 1 ? 0.65 : 0.45)
      .attr("stroke-dasharray", (d) => dashPattern(d.sentiment))
      .attr("stroke-linecap", "round")
      .style("pointer-events", "none");

    // --- Nodes ---
    const nodeSelection = nodeG
      .selectAll<SVGGElement, SimNode>("g")
      .data(nodes)
      .join("g")
      .attr("class", "node-group")
      .on("click", (event, d) => {
        event.stopPropagation();
        callbacksRef.current.onNodeClick(d.id);
      })
      .on("contextmenu", (event) => {
        event.preventDefault(); // suppress browser context menu
      })
      .style("cursor", "pointer");

    // Right-click drag: unfreeze simulation, drag node with live forces, refreeze on release
    {
      let liveSim: d3.Simulation<SimNode, SimLink> | null = null;
      let dragging: SimNode | null = null;
      let dragOffset = { x: 0, y: 0 };
      const svgPt = (e: MouseEvent) => {
        const ctm = g.node()!.getScreenCTM()!;
        return { x: (e.clientX - ctm.e) / ctm.a, y: (e.clientY - ctm.f) / ctm.d };
      };

      function createLiveSim() {
        const tW = callbacksRef.current.tableCollapsed ? 28 : 380;
        const aW = width - tW;
        const cxL = aW / 2;
        const cyL = height / 2;
        const asp = aW / height;

        const s = d3
          .forceSimulation<SimNode>(nodes)
          .force(
            "link",
            d3.forceLink<SimNode, SimLink>(links).id((d) => d.id)
              .distance((d) => linkDistance(d))
              .strength((d) => linkStrength(d))
              .iterations(3)
          )
          .force("charge", d3.forceManyBody().strength(-500).distanceMax(600))
          .force("cluster", clusterForce)
          .force("center", d3.forceCenter(cxL, cyL))
          .force("collision", d3.forceCollide().radius((d) => {
            const nd = d as SimNode;
            const { w, h } = nodeSize(nd.region, nd.id);
            return Math.max(w, h) / 2 + 20;
          }))
          .force("x", d3.forceX(cxL).strength(0.035 / asp))
          .force("y", d3.forceY(cyL).strength(0.035 * asp))
          .on("tick", () => {
            const pathD = (d: SimLink) => edgePathD(d);
            edgeHitArea.attr("d", pathD);
            edgeSelection.attr("d", pathD);
            nodeSelection.attr("transform", (d) => `translate(${d.x},${d.y})`);
          });

        return s;
      }

      function killLiveSim() {
        if (!liveSim) return;
        liveSim.stop();
        liveSim.on("tick", null);
        liveSim.force("link", null);
        liveSim.force("charge", null);
        liveSim.force("cluster", null);
        liveSim.force("center", null);
        liveSim.force("collision", null);
        liveSim.force("x", null);
        liveSim.force("y", null);
        liveSim.nodes([]);
        liveSim = null;
      }

      nodeSelection.on("mousedown", (event: MouseEvent, d) => {
        if (event.button !== 2) return; // only right-click
        event.preventDefault();
        event.stopPropagation();

        // Start live simulation
        liveSim = createLiveSim();
        liveSim.alphaTarget(0.3).restart();

        dragging = d;
        d.fx = d.x;
        d.fy = d.y;
        const pt = svgPt(event);
        dragOffset = { x: (d.x ?? 0) - pt.x, y: (d.y ?? 0) - pt.y };
        d3.select(event.currentTarget as SVGGElement).style("cursor", "grabbing");
      });

      d3.select(svgEl)
        .on("mousemove.nodedrag", (event: MouseEvent) => {
          if (!dragging) return;
          const pt = svgPt(event);
          dragging.fx = pt.x + dragOffset.x;
          dragging.fy = pt.y + dragOffset.y;
        })
        .on("mouseup.nodedrag", () => {
          if (dragging) {
            dragging.fx = null;
            dragging.fy = null;
            nodeSelection.style("cursor", "pointer");
            dragging = null;
          }
          if (liveSim) {
            // Let it settle then freeze
            liveSim.alphaTarget(0);
            liveSim.on("end", () => {
              killLiveSim();
            });
          }
        });
    }

    // Outer border — rounded rectangle, flag aspect ratio
    nodeSelection
      .append("rect")
      .attr("class", "node-ring")
      .attr("x", (d) => -nodeSize(d.region, d.id).w / 2 - 2)
      .attr("y", (d) => -nodeSize(d.region, d.id).h / 2 - 2)
      .attr("width", (d) => nodeSize(d.region, d.id).w + 4)
      .attr("height", (d) => nodeSize(d.region, d.id).h + 4)
      .attr("rx", 5)
      .attr("ry", 5)
      .attr("fill", "white")
      .attr("stroke", "#94a3b8")
      .attr("stroke-width", 2)
;

    // Flag image
    nodeSelection
      .append("image")
      .attr("href", (d) => `https://flagcdn.com/w160/${d.flagCode}.png`)
      .attr("width", (d) => nodeSize(d.region, d.id).w)
      .attr("height", (d) => nodeSize(d.region, d.id).h)
      .attr("x", (d) => -nodeSize(d.region, d.id).w / 2)
      .attr("y", (d) => -nodeSize(d.region, d.id).h / 2)
      .attr("clip-path", (d) => `url(#clip-${d.id})`)
      .attr("preserveAspectRatio", "xMidYMid slice")
      .style("pointer-events", "none");

    const getName = callbacksRef.current.nationName;

    // Native hover tooltip
    nodeSelection
      .append("title")
      .text((d) => getName(d.id));

    // Labels
    nodeSelection
      .append("text")
      .text((d) => getName(d.id))
      .attr("text-anchor", "middle")
      .attr("dy", (d) => nodeSize(d.region, d.id).h / 2 + 14)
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
      callbacksRef.current.onEdgeHover(null, 0, 0);
    });

    // Run force layout, render, and freeze
    function runLayout() {
      // Reset positions so the simulation starts fresh
      nodes.forEach((d) => { d.x = undefined as unknown as number; d.y = undefined as unknown as number; d.vx = 0; d.vy = 0; });

      const tW = callbacksRef.current.tableCollapsed ? 28 : 380;
      const aW = width - tW;
      const cxL = aW / 2;
      const cyL = height / 2;
      const asp = aW / height;

      const layoutSim = d3
        .forceSimulation<SimNode>(nodes)
        .force(
          "link",
          d3.forceLink<SimNode, SimLink>(links).id((d) => d.id)
            .distance((d) => linkDistance(d))
            .strength((d) => linkStrength(d))
            .iterations(3)
        )
        .force("charge", d3.forceManyBody().strength(-500).distanceMax(600))
        .force("cluster", clusterForce)
        .force("center", d3.forceCenter(cxL, cyL))
        .force("collision", d3.forceCollide().radius((d) => {
          const { w, h } = nodeSize((d as SimNode).region, (d as SimNode).id);
          return Math.max(w, h) / 2 + 20;
        }))
        .force("x", d3.forceX(cxL).strength(0.035 / asp))
        .force("y", d3.forceY(cyL).strength(0.035 * asp))
        .stop();

      const totalTicks = Math.ceil(Math.log(layoutSim.alphaMin()) / Math.log(1 - layoutSim.alphaDecay()));
      for (let i = 0; i < totalTicks; i++) layoutSim.tick();

      // Kill simulation
      layoutSim.stop();
      layoutSim.force("link", null);
      layoutSim.force("charge", null);
      layoutSim.force("cluster", null);
      layoutSim.force("center", null);
      layoutSim.force("collision", null);
      layoutSim.force("x", null);
      layoutSim.force("y", null);
      layoutSim.nodes([]);

      // Render final positions
      const pathD = (d: SimLink) => edgePathD(d);
      edgeHitArea.attr("d", pathD);
      edgeSelection.attr("d", pathD);
      nodeSelection.attr("transform", (d) => `translate(${d.x},${d.y})`);

      // Zoom-to-fit
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      nodes.forEach((d) => {
        const { w, h } = nodeSize(d.region, d.id);
        if (d.x! - w / 2 < minX) minX = d.x! - w / 2;
        if (d.y! - h / 2 - 14 < minY) minY = d.y! - h / 2 - 14;
        if (d.x! + w / 2 > maxX) maxX = d.x! + w / 2;
        if (d.y! + h / 2 + 20 > maxY) maxY = d.y! + h / 2 + 20;
      });
      const pad = 40;
      minX -= pad; minY -= pad; maxX += pad; maxY += pad;
      const bw = maxX - minX;
      const bh = maxY - minY;
      const scale = Math.min(aW / bw, height / bh, 1.5) * 1.15;
      const tx = (aW - bw * scale) / 2 - minX * scale;
      const ty = (height - bh * scale) / 2 - minY * scale;
      (svg as unknown as d3.Selection<SVGSVGElement, unknown, null, undefined>)
        .transition().duration(800)
        .call(zoom.transform, d3.zoomIdentity.translate(tx, ty).scale(scale));
    }

    runLayout();

    // Suppress browser context menu on SVG
    svg.on("contextmenu", (event: MouseEvent) => {
      event.preventDefault();
    });

    return () => {
      svg.selectAll("*").remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update node labels when locale changes
  const locale = options.locale;
  useEffect(() => {
    const svgEl = containerRef.current;
    if (!svgEl) return;
    const svg = d3.select(svgEl);
    const getName = callbacksRef.current.nationName;
    svg.selectAll<SVGGElement, SimNode>(".node-group").each(function (d) {
      const el = d3.select(this);
      el.select("text").text(getName(d.id));
      el.select("title").text(getName(d.id));
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);

  // Recenter when table panel toggles
  const tableCollapsed = options.tableCollapsed;
  useEffect(() => {
    const svgEl = containerRef.current;
    if (!svgEl || !zoomRef.current) return;
    const svg = d3.select(svgEl) as unknown as d3.Selection<SVGSVGElement, unknown, null, undefined>;
    const width = svgEl.clientWidth;
    const tableW = tableCollapsed ? 28 : 380;
    const newCx = (width - tableW) / 2;
    const cy = svgEl.clientHeight / 2;

    // Smoothly recenter via zoom transform without restarting simulation
    svg.transition().duration(500).call(
      zoomRef.current.translateTo, newCx, cy
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tableCollapsed]);

  // Update visibility
  const activeLayers = options.activeLayers;
  const activeSentiments = options.activeSentiments;
  const selectedNode = options.selectedNode;
  const highlightedNode = options.highlightedNode;
  const scenarioNodes = options.scenarioNodes;
  const minStrength = options.minStrength;
  const hiddenNodes = options.hiddenNodes;
  const layerKey = [...activeLayers].sort().join(",");
  const sentimentKey = [...activeSentiments].sort().join(",");
  const scenarioKey = [...scenarioNodes].sort().join(",");
  const hiddenKey = [...hiddenNodes].sort().join(",");

  useEffect(() => {
    const svgEl = containerRef.current;
    if (!svgEl) return;

    const svg = d3.select(svgEl);
    const focusNode = selectedNode || highlightedNode;
    const hasScenario = scenarioNodes.size > 0;


    // Connected IDs for focus node
    const connectedIds = new Set<string>();
    if (focusNode) {
      linksRef.current.forEach((l) => {
        const sId = typeof l.source === "string" ? l.source : (l.source as SimNode).id;
        const tId = typeof l.target === "string" ? l.target : (l.target as SimNode).id;
        if (activeLayers.has(l.layer) && activeSentiments.has(l.sentiment) && l.strength >= minStrength) {
          if (sId === focusNode) connectedIds.add(tId);
          if (tId === focusNode) connectedIds.add(sId);
        }
      });
      connectedIds.add(focusNode);
    }

    // Update edges — visible paths and hit areas in sync
    const edgeVisible = new Map<SimLink, boolean>();
    svg.selectAll<SVGPathElement, SimLink>(".edge-line").each(function (d) {
      const el = d3.select(this);
      const sId = typeof d.source === "string" ? d.source : (d.source as SimNode).id;
      const tId = typeof d.target === "string" ? d.target : (d.target as SimNode).id;
      const layerVisible = activeLayers.has(d.layer)
        && activeSentiments.has(d.sentiment)
        && d.strength >= minStrength
        && !hiddenNodes.has(sId)
        && !hiddenNodes.has(tId);

      if (!layerVisible) {
        el.attr("display", "none");
        edgeVisible.set(d, false);
        return;
      }

      // Further filter by focus or scenario context
      const isRibbon = (d._offsetCount ?? 1) > 1;
      let show = true;
      if (focusNode) {
        const connected = sId === focusNode || tId === focusNode;
        if (connected) {
          el.attr("stroke-opacity", 0.85);
          el.attr("stroke-width", isRibbon ? STRIPE_WIDTH : d.strength * 2.2);
        } else {
          show = false;
        }
      } else if (hasScenario) {
        const inScenario = scenarioNodes.has(sId) && scenarioNodes.has(tId);
        if (inScenario) {
          el.attr("stroke-opacity", 0.7);
          el.attr("stroke-width", isRibbon ? STRIPE_WIDTH : d.strength * 1.6);
        } else {
          show = false;
        }
      } else {
        el.attr("stroke-opacity", 0.45);
        el.attr("stroke-width", isRibbon ? STRIPE_WIDTH : d.strength * 1.2);
      }

      el.attr("display", show ? null : "none");
      edgeVisible.set(d, show);
    });
    // Sync hit areas visibility
    svg.selectAll<SVGPathElement, SimLink>(".edge-hit").each(function (d) {
      d3.select(this).attr("display", edgeVisible.get(d) ? null : "none");
    });

    // Update nodes
    svg.selectAll<SVGGElement, SimNode>(".node-group").each(function (d) {
      const el = d3.select(this);
      const hidden = hiddenNodes.has(d.id);
      if (hidden) {
        el.attr("opacity", 0).style("pointer-events", "none");
        return;
      }
      el.style("pointer-events", null);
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
  }, [layerKey, sentimentKey, minStrength, selectedNode, highlightedNode, scenarioKey, hiddenKey]);

  // Zoom controls
  const zoomBy = useCallback((factor: number) => {
    const svgEl = containerRef.current;
    if (!svgEl || !zoomRef.current) return;
    const svg = d3.select(svgEl) as unknown as d3.Selection<SVGSVGElement, unknown, null, undefined>;
    svg.transition().duration(300).call(zoomRef.current.scaleBy, factor);
  }, [containerRef]);

  const fitZoom = useCallback(() => {
    const svgEl = containerRef.current;
    if (!svgEl || !zoomRef.current || nodesRef.current.length === 0) return;
    const svg = d3.select(svgEl) as unknown as d3.Selection<SVGSVGElement, unknown, null, undefined>;
    const width = svgEl.clientWidth;
    const height = svgEl.clientHeight;
    const nodes = nodesRef.current;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    nodes.forEach((nd) => {
      const { w, h } = nodeSize(nd.region, nd.id);
      if (nd.x! - w / 2 < minX) minX = nd.x! - w / 2;
      if (nd.y! - h / 2 - 14 < minY) minY = nd.y! - h / 2 - 14;
      if (nd.x! + w / 2 > maxX) maxX = nd.x! + w / 2;
      if (nd.y! + h / 2 + 20 > maxY) maxY = nd.y! + h / 2 + 20;
    });
    const pad = 40;
    minX -= pad; minY -= pad; maxX += pad; maxY += pad;
    const bw = maxX - minX;
    const bh = maxY - minY;
    const tableW = callbacksRef.current.tableCollapsed ? 28 : 380;
    const availW = width - tableW;
    const scale = Math.min(availW / bw, height / bh, 1.5) * 1.15;
    const tx = (availW - bw * scale) / 2 - minX * scale;
    const ty = (height - bh * scale) / 2 - minY * scale;
    svg.transition().duration(500).call(
      zoomRef.current.transform, d3.zoomIdentity.translate(tx, ty).scale(scale)
    );
  }, [containerRef]);

  return { zoomIn: () => zoomBy(1.4), zoomOut: () => zoomBy(1 / 1.4), fitZoom };
}
