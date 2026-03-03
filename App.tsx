import { useEffect, useMemo, useRef, useState } from "react";
import type { ScenarioId } from "./core/contracts/types";
import { scenarioPresets } from "./core/scenarios/presets";
import { inferIntents } from "./core/intent/inferIntents";
import { decideUI } from "./core/decision/decideUI";
import { RuntimeRenderer } from "./core/runtime/RuntimeRenderer";
import { IntelligencePanel } from "./components/IntelligencePanel";
import { EventSimulator } from "./components/EventSimulator";
import "./App.css";

export default function App() {
  const [scenario, setScenario] = useState<ScenarioId>("urgency");
  const [showDebug, setShowDebug] = useState(false);
  
  const [sessionStats, setSessionStats] = useState({ secondsActive: 0, interactionCount: 0 });
  const layoutRef = useRef<{ layout: any; layoutSetAtMs: number } | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setSessionStats(prev => ({ ...prev, secondsActive: prev.secondsActive + 1 }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => { layoutRef.current = null; }, [scenario]);

  const baseContext = useMemo(() => scenarioPresets[scenario], [scenario]);
  const [contextOverride, setContextOverride] = useState(baseContext);

  useEffect(() => {
    setContextOverride(baseContext);
    setSessionStats({ secondsActive: 0, interactionCount: 0 });
  }, [baseContext]);

  const context = useMemo(() => ({
    ...contextOverride,
    session: {
      ...contextOverride.session,
      secondsActive: sessionStats.secondsActive,
      interactionCount: sessionStats.interactionCount,
    }
  }), [contextOverride, sessionStats.secondsActive, sessionStats.interactionCount]);

  const intent = useMemo(() => inferIntents(context), [context]);

  const ui = useMemo(() => {
    const nowMs = Date.now();
    const decision = decideUI(context, intent, layoutRef.current, nowMs);
    
    if (!layoutRef.current || layoutRef.current.layout !== decision.layout) {
      layoutRef.current = { layout: decision.layout, layoutSetAtMs: nowMs };
    }
    return decision;
  }, [context, intent]);

  const handleLiveUpdate = (patch: any) => {
    setSessionStats(prev => ({ ...prev, interactionCount: prev.interactionCount + 1 }));
    setContextOverride((prev) => {
      const isMajorShift = patch.events && (
        patch.events.billDueToday !== undefined || 
        patch.events.highBalance !== undefined || 
        patch.events.lowBalance !== undefined
      );
      const baseEvents = isMajorShift ? { billDueToday: false, lowBalance: false, highBalance: false, upcomingDebitsCount7d: 0 } : prev.events;
      const baseData = isMajorShift ? { ...prev.data, dueAmountINR: 0, upcomingDebits: [] } : prev.data;
      return { ...prev, ...patch, events: { ...baseEvents, ...(patch.events || {}) }, data: { ...baseData, ...(patch.data || {}) } };
    });
  };

  return (
    <div className="dashboard-wrapper" style={{ paddingBottom: "120px" }}>
      {/* --- HEADER SECTION --- */}
      <div style={{ backgroundColor: "#fff", padding: "24px", borderRadius: 24, boxShadow: "0 4px 30px rgba(0,0,0,0.04)", marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 40, backgroundColor: "#000", borderRadius: 12, display: "grid", placeItems: "center", color: "#fff", fontWeight: 900 }}>A</div>
            <div>
              <h1 style={{ margin: 0 }}>Adaptive UI Runtime</h1>
              <div style={{ fontSize: 12, opacity: 0.5, fontWeight: 700 }}>SESSION: {sessionStats.secondsActive}s | ACTIONS: {sessionStats.interactionCount}</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <select value={scenario} onChange={(e) => setScenario(e.target.value as ScenarioId)} style={{ padding: "10px 16px", borderRadius: 12, border: "1px solid #f0f0f0", fontWeight: 600 }}>
              <option value="urgency">Scenario: Urgency</option>
              <option value="exploration">Scenario: Exploration</option>
              <option value="stress">Scenario: Stress</option>
              <option value="opportunity">Scenario: Opportunity</option>
            </select>
            <button onClick={() => setShowDebug((s) => !s)} style={{ padding: "10px 20px", borderRadius: 12, border: "1px solid #000", background: showDebug ? "#000" : "transparent", color: showDebug ? "#fff" : "#000", fontWeight: 700 }}>{showDebug ? "Hide" : "Show"} Debug</button>
          </div>
        </div>
        <div style={{ padding: "20px 0", borderTop: "1px solid #f0f0f0" }}>
          <EventSimulator onTrigger={handleLiveUpdate} />
        </div>
      </div>

      {/* --- MAIN ADAPTIVE CANVAS --- */}
      <main style={{ position: "relative", width: "100%" }}>
        <RuntimeRenderer ui={ui} />
      </main>

      {/* --- FLOATING AI PANEL --- */}
      <IntelligencePanel ui={ui} intent={intent} />

      {/* --- DEBUG VIEW --- */}
      {showDebug && (
        <div style={{ marginTop: 32, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <pre style={{ padding: 24, backgroundColor: "#0f172a", color: "#38bdf8", borderRadius: 20, fontSize: 11, overflow: "auto" }}>{JSON.stringify(context, null, 2)}</pre>
          <pre style={{ padding: 24, backgroundColor: "#0f172a", color: "#fb7185", borderRadius: 20, fontSize: 11, overflow: "auto" }}>{JSON.stringify(ui, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}