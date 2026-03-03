import { motion } from "framer-motion";

type Props = { 
  title: string; 
  items: string[]; 
  state?: "expanded" | "collapsed";
  emphasis?: "normal" | "highlighted" | "critical" 
};

export function RecommendationCard({ title, items, state = "expanded", emphasis = "normal" }: Props) {
  const isCollapsed = state === "collapsed";

  return (
    <motion.div
      layout
      animate={{
        border: emphasis === "highlighted" ? "2px solid #1677ff" : "1px solid #eee",
        background: emphasis === "highlighted" ? "linear-gradient(145deg, #ffffff, #f0f7ff)" : "#fff"
      }}
      style={{ padding: 20, borderRadius: 20, boxShadow: emphasis === "highlighted" ? "0 10px 30px rgba(22,119,255,0.1)" : "none" }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: isCollapsed ? 0 : 16 }}>
        <motion.div layout="position" style={{ fontWeight: 800, color: emphasis === "highlighted" ? "#1677ff" : "#1a1a1a" }}>
          {title}
        </motion.div>
        {emphasis === "highlighted" && (
          <span style={{ fontSize: 10, background: "#1677ff", color: "#fff", padding: "2px 8px", borderRadius: 20, fontWeight: 900 }}>
            PREMIUM
          </span>
        )}
      </div>

      {!isCollapsed && (
        <motion.ul 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          style={{ margin: 0, paddingLeft: 18, fontSize: 14, color: "#444" }}
        >
          {items.map((x, i) => (
            <motion.li key={i} style={{ marginBottom: 8 }}>{x}</motion.li>
          ))}
        </motion.ul>
      )}
    </motion.div>
  );
}