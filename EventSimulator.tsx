import React from "react";

type Props = {
  onTrigger: (update: any) => void;
};

export function EventSimulator({ onTrigger }: Props) {
  // 1. URGENT CRISIS: High Debt + Low Balance
  const triggerCrisis = () => {
    onTrigger({
      lastEvent: "URGENT_BILL_ARRIVED",
      events: { 
        billDueToday: true,
        lowBalance: false,
        highBalance: false
      },
      data: { 
        balanceINR: 2500,
        dueAmountINR: 8500 // Forces Focus Mode: Debt > Balance
      }
    });
  };

  // 2. STRESS: Low funds vs upcoming liabilities
  const triggerOverdraft = () => {
    onTrigger({
      lastEvent: "LOW_BALANCE_DETECTED",
      events: { 
        lowBalance: true, 
        upcomingDebitsCount7d: 5,
        billDueToday: false 
      },
      data: { 
        balanceINR: 450,
        dueAmountINR: 0,
        upcomingDebits: [
          { name: "Netflix", amountINR: 649, date: "Tomorrow" },
          { name: "Electricity Bill", amountINR: 4200, date: "In 3 days" }
        ]
      }
    });
  };

  // 3. PAYDAY: The "Clean Slate" Event
  const triggerPayday = () => {
    onTrigger({
      lastEvent: "SALARY_DEPOSITED",
      events: { 
        lowBalance: false, 
        highBalance: true, 
        billDueToday: false // Explicitly clear the red alert flag
      },
      userProfile: {
        premiumEligible: true // Enable growth mode components
      },
      data: { 
        balanceINR: 155000,
        dueAmountINR: 0, // Explicitly wipe the debt
        upcomingDebits: [] // Clear the "Stress" list
      }
    });
  };

  return (
    <div style={{ display: "flex", gap: 12 }}>
      <button 
        onClick={triggerCrisis}
        style={{ 
          background: "#fff1f0", color: "#cf1322", border: "1px solid #ffa39e", 
          padding: "10px 20px", borderRadius: 12, cursor: "pointer", 
          fontSize: 13, fontWeight: 700, transition: "all 0.2s",
          boxShadow: "0 2px 0 rgba(207, 19, 34, 0.1)"
        }}
        onMouseEnter={(e) => e.currentTarget.style.background = "#ffccc7"}
        onMouseLeave={(e) => e.currentTarget.style.background = "#fff1f0"}
      >
        🚨 Trigger Bill Crisis
      </button>

      <button 
        onClick={triggerOverdraft}
        style={{ 
          background: "#fffbe6", color: "#d48806", border: "1px solid #ffe58f", 
          padding: "10px 20px", borderRadius: 12, cursor: "pointer", 
          fontSize: 13, fontWeight: 700, transition: "all 0.2s",
          boxShadow: "0 2px 0 rgba(212, 136, 6, 0.1)"
        }}
        onMouseEnter={(e) => e.currentTarget.style.background = "#fff1b8"}
        onMouseLeave={(e) => e.currentTarget.style.background = "#fffbe6"}
      >
        ⚠️ Simulate Low Balance
      </button>

      <button 
        onClick={triggerPayday}
        style={{ 
          background: "#f6ffed", color: "#389e0d", border: "1px solid #b7eb8f", 
          padding: "10px 20px", borderRadius: 12, cursor: "pointer", 
          fontSize: 13, fontWeight: 700, transition: "all 0.2s",
          boxShadow: "0 2px 0 rgba(56, 158, 13, 0.1)"
        }}
        onMouseEnter={(e) => e.currentTarget.style.background = "#d9f7be"}
        onMouseLeave={(e) => e.currentTarget.style.background = "#f6ffed"}
      >
        💰 Simulate Payday
      </button>
    </div>
  );
}