import { motion } from "framer-motion";

type Props = {
  title: string;
  value: string;
  state?: "expanded" | "collapsed"; // Requirement 5.0
  emphasis?: "normal" | "highlighted" | "critical"; // Requirement 5.0
};

export function SummaryCard({ 
  title, 
  value, 
  state = "expanded", 
  emphasis = "normal" 
}: Props) {
  const isCollapsed = state === "collapsed";

  const variants = {
    critical: {
      border: "3px solid #ff4d4f",
      backgroundColor: "#fff1f0",
      boxShadow: "0 4px 16px rgba(255,77,79,0.15)",
    },
    highlighted: {
      border: "2px solid #1677ff",
      backgroundColor: "#f0f5ff",
      boxShadow: "0 4px 16px rgba(22,119,255,0.12)",
    },
    normal: {
      border: "1px solid #e0e0e0",
      backgroundColor: "#ffffff",
      boxShadow: "0px 2px 8px rgba(0,0,0,0.04)",
    },
  };

  return (
    <motion.div
      layout
      animate={variants[emphasis]}
      transition={{ type: "spring", stiffness: 350, damping: 30 }}
      style={{
        padding: isCollapsed ? "12px 16px" : "24px",
        borderRadius: 16,
        overflow: "hidden",
        display: "flex",
        flexDirection: isCollapsed ? "row" : "column",
        justifyContent: "space-between",
        alignItems: isCollapsed ? "center" : "flex-start",
        gap: isCollapsed ? 12 : 8,
      }}
    >
      <motion.div 
        layout="position"
        style={{ 
          fontSize: isCollapsed ? 12 : 14, 
          fontWeight: 600, 
          opacity: 0.6,
          textTransform: "uppercase",
          letterSpacing: "0.5px"
        }}
      >
        {title}
      </motion.div>
      
      <motion.div 
        layout="position"
        style={{ 
          fontSize: isCollapsed ? 18 : 28, 
          fontWeight: 800,
          color: emphasis === "highlighted" ? "#1677ff" : "#1a1a1a"
        }}
      >
        {value}
      </motion.div>
    </motion.div>
  );
}