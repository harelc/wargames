import { useState, useCallback } from "react";
import Graph from "./components/Graph";
import Header from "./components/Header";
import LayerToggle from "./components/LayerToggle";
import ScenarioPicker from "./components/ScenarioPicker";
import SearchBar from "./components/SearchBar";
import NodeTooltip from "./components/NodeTooltip";
import EdgePanel from "./components/EdgePanel";
import Legend from "./components/Legend";
import Footer from "./components/Footer";
import { Layer, Relationship } from "./data/relationships";
import { Scenario } from "./data/scenarios";

export default function App() {
  const [activeLayers, setActiveLayers] = useState<Set<Layer>>(
    new Set(["military", "economic", "diplomatic", "energy"])
  );
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [highlightedNode, setHighlightedNode] = useState<string | null>(null);
  const [activeScenario, setActiveScenario] = useState<Scenario | null>(null);
  const [edgePopup, setEdgePopup] = useState<{
    rel: Relationship;
    x: number;
    y: number;
  } | null>(null);

  const toggleLayer = useCallback((layer: Layer) => {
    setActiveLayers((prev) => {
      const next = new Set(prev);
      if (next.has(layer)) next.delete(layer);
      else next.add(layer);
      return next;
    });
    setActiveScenario(null);
  }, []);

  const handleNodeClick = useCallback((id: string | null) => {
    setSelectedNode((prev) => (prev === id ? null : id));
    setEdgePopup(null);
  }, []);

  const handleEdgeClick = useCallback(
    (rel: Relationship | null, x: number, y: number) => {
      if (!rel) {
        setEdgePopup(null);
        return;
      }
      setEdgePopup({ rel, x, y });
      setSelectedNode(null);
    },
    []
  );

  const handleScenario = useCallback((scenario: Scenario | null) => {
    setActiveScenario(scenario);
    setSelectedNode(null);
    setEdgePopup(null);
    if (scenario) {
      setActiveLayers(new Set(scenario.layers));
    } else {
      setActiveLayers(new Set(["military", "economic", "diplomatic", "energy"]));
    }
  }, []);

  const scenarioNodes = new Set(activeScenario?.focusNodes ?? []);

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden">
      <div className="relative flex-1">
        <Graph
          activeLayers={activeLayers}
          selectedNode={selectedNode}
          highlightedNode={highlightedNode}
          scenarioNodes={scenarioNodes}
          onNodeClick={handleNodeClick}
          onEdgeClick={handleEdgeClick}
        />
        <div className="absolute top-0 left-0 z-10 px-4 md:px-8 pt-4 md:pt-5 flex flex-col gap-2 pointer-events-none">
          <Header scenarioSubtitle={activeScenario?.subtitle ?? null} />
          <LayerToggle activeLayers={activeLayers} onToggle={toggleLayer} />
          <ScenarioPicker
            activeScenario={activeScenario?.id ?? null}
            onSelect={handleScenario}
          />
        </div>
        <SearchBar
          onHighlight={setHighlightedNode}
          onSelect={(id) => {
            setSelectedNode(id);
            setHighlightedNode(null);
          }}
        />
        {selectedNode && (
          <NodeTooltip
            nodeId={selectedNode}
            onClose={() => setSelectedNode(null)}
          />
        )}
        {edgePopup && (
          <EdgePanel
            relationship={edgePopup.rel}
            position={{ x: edgePopup.x, y: edgePopup.y }}
            onClose={() => setEdgePopup(null)}
          />
        )}
        <Legend />
      </div>
      <Footer />
    </div>
  );
}
