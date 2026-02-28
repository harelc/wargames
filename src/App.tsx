import { useState, useCallback } from "react";
import Graph from "./components/Graph";
import Header from "./components/Header";
import LayerToggle from "./components/LayerToggle";
import SentimentFilter from "./components/SentimentFilter";
import StrengthFilter from "./components/StrengthFilter";
import ScenarioPicker from "./components/ScenarioPicker";
import NodeTooltip from "./components/NodeTooltip";
import EdgePanel from "./components/EdgePanel";
import Legend from "./components/Legend";
import DataTable from "./components/DataTable";
import LangToggle from "./components/LangToggle";
import Footer from "./components/Footer";
import { useI18n } from "./i18n/context";
import { Layer, Relationship } from "./data/relationships";
import { Scenario } from "./data/scenarios";

export default function App() {
  const { dir } = useI18n();
  const [activeLayers, setActiveLayers] = useState<Set<Layer>>(
    new Set(["military", "economic", "diplomatic", "energy"])
  );
  const [activeSentiments, setActiveSentiments] = useState<Set<string>>(
    new Set(["positive", "neutral", "negative"])
  );
  const [minStrength, setMinStrength] = useState(1);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [highlightedNode] = useState<string | null>(null);
  const [activeScenario, setActiveScenario] = useState<Scenario | null>(null);
  const [hiddenNodes, setHiddenNodes] = useState<Set<string>>(new Set());
  const [edgePopup, setEdgePopup] = useState<{
    rel: Relationship;
    x: number;
    y: number;
  } | null>(null);
  const [tableCollapsed, setTableCollapsed] = useState(false);

  const toggleLayer = useCallback((layer: Layer) => {
    setActiveLayers((prev) => {
      const next = new Set(prev);
      if (next.has(layer)) next.delete(layer);
      else next.add(layer);
      return next;
    });
    setActiveScenario(null);
  }, []);

  const toggleSentiment = useCallback((s: string) => {
    setActiveSentiments((prev) => {
      const next = new Set(prev);
      if (next.has(s)) next.delete(s);
      else next.add(s);
      return next;
    });
  }, []);

  const handleNodeClick = useCallback((id: string | null) => {
    setSelectedNode((prev) => (prev === id ? null : id));
    setEdgePopup(null);
  }, []);

  const handleEdgeHover = useCallback(
    (rel: Relationship | null, x: number, y: number) => {
      if (!rel) {
        setEdgePopup(null);
        return;
      }
      setEdgePopup({ rel, x, y });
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

  const toggleHiddenNode = useCallback((id: string) => {
    setHiddenNodes((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const scenarioNodes = new Set(activeScenario?.focusNodes ?? []);

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden" dir={dir}>
      <div className="relative flex-1">
        <Graph
          activeLayers={activeLayers}
          activeSentiments={activeSentiments}
          minStrength={minStrength}
          selectedNode={selectedNode}
          highlightedNode={highlightedNode}
          scenarioNodes={scenarioNodes}
          hiddenNodes={hiddenNodes}
          tableCollapsed={tableCollapsed}
          onNodeClick={handleNodeClick}
          onEdgeHover={handleEdgeHover}
        />
        <div className="absolute top-0 start-0 z-10 px-4 md:px-8 pt-4 md:pt-5 flex flex-col gap-2 pointer-events-none">
          <Header scenarioSubtitle={activeScenario?.subtitle ?? null} scenarioId={activeScenario?.id ?? null} />
          <LayerToggle activeLayers={activeLayers} onToggle={toggleLayer} />
          <div className="flex flex-wrap items-center gap-3">
            <SentimentFilter activeSentiments={activeSentiments} onToggle={toggleSentiment} />
            <StrengthFilter minStrength={minStrength} onChange={setMinStrength} />
          </div>
          <ScenarioPicker
            activeScenario={activeScenario?.id ?? null}
            onSelect={handleScenario}
          />
        </div>
        <div className={`absolute top-4 md:top-5 z-10 transition-all duration-300 ${tableCollapsed ? "end-12" : "end-[316px] md:end-[396px]"}`}>
          <LangToggle />
        </div>
        {selectedNode && (
          <NodeTooltip
            nodeId={selectedNode}
            onClose={() => setSelectedNode(null)}
          />
        )}
        {edgePopup && selectedNode && (
          <EdgePanel
            relationship={edgePopup.rel}
            position={{ x: edgePopup.x, y: edgePopup.y }}
          />
        )}
        <Legend />
        <DataTable hiddenNodes={hiddenNodes} onToggleNode={toggleHiddenNode} collapsed={tableCollapsed} onToggleCollapsed={() => setTableCollapsed(c => !c)} />
      </div>
      <Footer />
    </div>
  );
}
