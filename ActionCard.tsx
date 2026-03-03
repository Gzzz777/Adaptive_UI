import { motion } from "framer-motion";

type Props = { 
  title: string; 
  cta: string; 
  note?: string; 
  state?: "expanded" | "collapsed";
  emphasis?: "normal" | "highlighted" | "critical" 
};

export function ActionCard({ title, cta, note, state = "expanded", emphasis = "normal" }: Props) {
  const isCollapsed = state === "collapsed";
  
  const variants = {
    critical: { border: "3px solid #ff4d4f", boxShadow: "0 4px 16px rgba(255,77,79,0.2)" },
    highlighted: { border: "2px solid #1677ff", boxShadow: "0 4px 16px rgba(22,119,255,0.15)" },
    normal: { border: "1px solid #ddd", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }
  };

  return (
    <motion.div
      layout
      animate={variants[emphasis]}
      style={{ padding: isCollapsed ? 12 : 20, borderRadius: 16, backgroundColor: "#fff" }}
    >
      <motion.div layout="position" style={{ fontWeight: 800, fontSize: isCollapsed ? 14 : 18, marginBottom: isCollapsed ? 8 : 4 }}>
        {title}
      </motion.div>
      
      {!isCollapsed && note && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.7 }} style={{ fontSize: 14, marginBottom: 16 }}>
          {note}
        </motion.div>
      )}

      <button style={{ 
        width: isCollapsed ? "100%" : "auto",
        padding: "10px 20px", 
        borderRadius: 12, 
        backgroundColor: emphasis === "critical" ? "#ff4d4f" : "#333",
        color: "#fff",
        border: "none",
        fontWeight: 700,
        cursor: "pointer" 
      }}>
        {cta}
      </button>
    </motion.div>
  );
}