import { motion } from "framer-motion";

type Props = {
  title: string;
  message: string;
  state?: "expanded" | "collapsed";
  variant?: "critical" | "warning" | "info";
  emphasis?: "normal" | "highlighted" | "critical";
};

export function AlertCard({ title, message, state = "expanded", variant = "info", emphasis = "normal" }: Props) {
  const isCollapsed = state === "collapsed";
  
  const bg = variant === "critical" ? "#fff1f0" : variant === "warning" ? "#fffbe6" : "#f6ffed";
  const borderColor = emphasis === "critical" ? "#ff4d4f" : emphasis === "highlighted" ? "#1677ff" : "#ddd";

  return (
    <motion.div
      layout
      animate={{ 
        border: `2px solid ${borderColor}`,
        scale: emphasis === "critical" ? [1, 1.02, 1] : 1
      }}
      transition={{ scale: { repeat: Infinity, duration: 2 } }}
      style={{ background: bg, padding: isCollapsed ? 12 : 16, borderRadius: 16 }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 20 }}>{variant === "critical" ? "⚠️" : "ℹ️"}</span>
        <motion.div layout="position" style={{ fontWeight: 800, fontSize: 15 }}>{title}</motion.div>
      </div>
      
      {!isCollapsed && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.9 }} style={{ marginTop: 8, fontSize: 14, lineHeight: 1.4 }}>
          {message}
        </motion.div>
      )}
    </motion.div>
  );
}