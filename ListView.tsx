import { motion } from "framer-motion";

type Props = { 
  title: string; 
  items: string[]; 
  state?: "expanded" | "collapsed";
  emphasis?: "normal" | "highlighted" | "critical" 
};

export function ListView({ title, items = [], state = "expanded", emphasis = "normal" }: Props) {
  const isCollapsed = state === "collapsed";
  // If collapsed, show a preview of 2 items. If expanded, show all.
  const displayItems = isCollapsed ? items.slice(0, 2) : items;

  return (
    <motion.div 
      layout 
      style={{ 
        border: "1px solid #eee", 
        padding: 20, 
        borderRadius: 20, 
        backgroundColor: "#fff",
        boxShadow: emphasis === "highlighted" ? "0 8px 24px rgba(0,0,0,0.06)" : "none",
        minHeight: isCollapsed ? "auto" : "180px"
      }}
    >
      <motion.div 
        layout="position" 
        style={{ 
          fontWeight: 800, 
          fontSize: 11, 
          textTransform: "uppercase", 
          opacity: 0.4, 
          marginBottom: 16, 
          letterSpacing: "0.5px" 
        }}
      >
        {title}
      </motion.div>
      
      <div style={{ display: "grid", gap: 12 }}>
        {displayItems.length > 0 ? (
          displayItems.map((x, i) => (
            <motion.div 
              key={i} 
              layout
              initial={{ opacity: 0, y: 5 }} 
              animate={{ opacity: 1, y: 0 }}
              style={{ 
                display: "flex", 
                justifyContent: "space-between", 
                fontSize: 13, 
                paddingBottom: 8, 
                borderBottom: "1px solid #f8f8f8", 
                color: "#333",
                fontWeight: 500
              }}
            >
              {x}
            </motion.div>
          ))
        ) : (
          <div style={{ fontSize: 12, opacity: 0.5, fontStyle: "italic" }}>
            No data available for this view.
          </div>
        )}
      </div>

      {isCollapsed && items.length > 2 && (
        <div style={{ marginTop: 12, fontSize: 11, color: "#1677ff", fontWeight: 700 }}>
          + {items.length - 2} MORE ITEMS
        </div>
      )}
    </motion.div>
  );
}