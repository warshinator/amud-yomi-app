import { useState, useCallback } from "react";
import TodayTab from "./components/TodayTab";
import DafTab from "./components/DafTab";
import CalendarTab from "./components/CalendarTab";
import { usePlan } from "./hooks/usePlan";
import "./App.css";
import { haptic } from "./utils/haptics";

// Day of week pastel theme colors — shared across all components
export const DAY_COLORS = {
  0: { dark: "#e8b4a0", light: "#fde8df", name: "sun" },
  1: { dark: "#a8c8a0", light: "#dff0db", name: "mon" },
  2: { dark: "#a0b8d8", light: "#dceaf5", name: "tue" },
  3: { dark: "#d4c07a", light: "#f5edcc", name: "wed" },
  4: { dark: "#c0a0d0", light: "#ead8f5", name: "thu" },
  5: { dark: "#90c0b0", light: "#cceee6", name: "fri" },
  6: { dark: "#d0909a", light: "#f5d0d5", name: "sha" },
};

export default function App() {
  const [activeTab, setActiveTab] = useState(0);
  const [viewingIndex, setViewingIndex] = useState(null);

  const {
    plans,
    activePlan,
    activePlanId,
    schedule,
    completed,
    currentIndex,
    switchPlan,
    toggleComplete,
    createPlan,
    removePlan,
  } = usePlan();

  const displayIndex = viewingIndex !== null ? viewingIndex : currentIndex;

  const openDaf = useCallback((index) => {
    setViewingIndex(index);
    setActiveTab(1);
  }, []);

  // getDateForIndex derived from schedule
  const getDateForIndex = useCallback((index) => {
    return schedule[index]?.date || new Date();
  }, [schedule]);

  return (
    <div className="app">
      <div className="tab-content">
        {activeTab === 0 && (
          <TodayTab
            amudim={schedule}
            currentIndex={currentIndex}
            completed={completed}
            toggleComplete={toggleComplete}
            openDaf={openDaf}
            getDateForIndex={getDateForIndex}
            activePlan={activePlan}
            plans={plans}
            switchPlan={switchPlan}
            createPlan={createPlan}
          />
        )}
        {activeTab === 1 && (
          <DafTab
            amudim={schedule}
            displayIndex={displayIndex}
            setDisplayIndex={setViewingIndex}
            completed={completed}
            toggleComplete={toggleComplete}
            getDateForIndex={getDateForIndex}
          />
        )}
        {activeTab === 2 && (
          <CalendarTab
            amudim={schedule}
            completed={completed}
            toggleComplete={toggleComplete}
            openDaf={openDaf}
            getDateForIndex={getDateForIndex}
            currentIndex={currentIndex}
          />
        )}
      </div>

      <nav className="bottom-nav">
        {[
          { icon: "✡", label: "Today" },
          { icon: "📖", label: "Daf" },
          { icon: "📅", label: "Calendar" },
        ].map((tab, i) => (
          <button
            key={i}
            className={`nav-btn ${activeTab === i ? "active" : ""}`}
            onClick={() => {
              haptic("select");
              if (i === 1 && activeTab !== 1) setViewingIndex(null);
              setActiveTab(i);
            }}
          >
            <span className="nav-icon">{tab.icon}</span>
            <span className="nav-label">{tab.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
