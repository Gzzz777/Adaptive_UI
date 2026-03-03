import { motion } from "framer-motion";

type Props = { 
  title: string; 
  chart?: "placeholder"; 
  state?: "expanded" | "collapsed";
  emphasis?: "normal" | "highlighted" | "critical" 
};

export function InsightCard({ title, chart = "placeholder", state = "expanded", emphasis = "normal" }: Props) {
  const isCollapsed = state === "collapsed";
  
  const borderColor = emphasis === "critical" ? "#ff4d4f" : emphasis === "highlighted" ? "#1677ff" : "#ddd";

  return (
    <motion.div
      layout
      animate={{ border: `1px solid ${borderColor}` }}
      style={{ padding: 16, borderRadius: 16, backgroundColor: "#fff" }}
    >
      <motion.div layout="position" style={{ fontWeight: 800, fontSize: 13, marginBottom: isCollapsed ? 0 : 12, opacity: 0.6 }}>
        {title}
      </motion.div>
      
      {!isCollapsed && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 120 }}
          style={{
            borderRadius: 12,
            border: "1px dashed #ccc",
            display: "grid",
            placeItems: "center",
            background: "#fafafa",
            fontSize: 12,
            color: "#999"
          }}
        >
          {chart === "placeholder" ? "📊 Analytics Visualization" : "Insight Data"}
        </motion.div>
      )}
    </motion.div>
  );
}