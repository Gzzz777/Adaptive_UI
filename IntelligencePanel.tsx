import { motion, AnimatePresence } from "framer-motion";
import type { UIDecision, IntentResult } from "../contracts/types";

export function IntelligencePanel({ ui, intent }: { ui: UIDecision, intent: IntentResult }) {
  const aiExplanation = ui.why.find(w => w.target === "system_voice")?.because[0] 
    ?? "System initializing...";

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        position: "fixed", 
        bottom: 24, 
        right: 24, 
        width: 380, // Reduced width to prevent sidebar occlusion
        background: "rgba(18, 18, 18, 0.85)", // Semi-transparent for "see-through" context
        backdropFilter: "blur(12px)", 
        border: "1px solid rgba(255,255,255,0.12)",
        borderRadius: 24, 
        boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
        padding: 20, 
        zIndex: 1000, 
        color: "#fff", 
        fontFamily: "system-ui, -apple-system",
        pointerEvents: "none" // Allows clicking cards "behind" the panel gaps
      }}
    >
      {/* Wrapper to restore clicks for the panel itself */}
      <div style={{ pointerEvents: "auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1], 
              backgroundColor: ["#4ade80", "#22c55e", "#4ade80"] 
            }}
            transition={{ repeat: Infinity, duration: 3 }}
            style={{ width: 8, height: 8, borderRadius: "50%" }} 
          />
          <span style={{ fontWeight: 800, fontSize: 9, letterSpacing: "1px", textTransform: "uppercase", color: "#4ade80" }}>
            Runtime Intelligence
          </span>
        </div>

        <div style={{ minHeight: 60 }}>
          <AnimatePresence mode="wait">
            <motion.p
              key={aiExplanation}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 5 }}
              transition={{ duration: 0.3 }}
              style={{ fontSize: 13, color: "#f3f4f6", lineHeight: 1.5, margin: 0, fontWeight: 500 }}
            >
              {aiExplanation}
            </motion.p>
          </AnimatePresence>
        </div>

        <div style={{ marginTop: 20, paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ fontSize: 9, fontWeight: 900, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", marginBottom: 10 }}>
            Logic Trace
          </div>
          <div style={{ display: "grid", gap: 8 }}>
            {ui.why.filter(w => w.target !== "system_voice").slice(0, 1).map((w, i) => (
              <div key={i} style={{ fontSize: 10, color: "rgba(255,255,255,0.5)", display: "flex", gap: 6 }}>
                <span style={{ color: "#4ade80" }}>↳</span> 
                <span>{w.because[0]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}