import { useState, useRef, useEffect } from "react";
import { DAY_COLORS } from "../App";
import { toHebrewDaf, START_DATE } from "../data/mesechtos";
import "./CalendarTab.css";
import { haptic } from "../utils/haptics";

const DAY_HEADERS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sha"];
const MONTHS_LONG = ["January","February","March","April","May","June","July","August","September","October","November","December"];

function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function sameMonth(d1, d2) {
  return d1.getFullYear() === d2.getFullYear() && d1.getMonth() === d2.getMonth();
}

// Build all months that have amudim
function buildMonths(amudim, getDateForIndex) {
  const months = [];
  let currentMonth = null;
  let currentCells = [];

  for (let i = 0; i < amudim.length; i++) {
    const d = getDateForIndex(i);
    const key = `${d.getFullYear()}-${d.getMonth()}`;

    if (!currentMonth || currentMonth.key !== key) {
      if (currentMonth) {
        months.push({ ...currentMonth, cells: currentCells });
      }
      currentMonth = { key, year: d.getFullYear(), month: d.getMonth(), label: `${MONTHS_LONG[d.getMonth()]} ${d.getFullYear()}` };
      currentCells = [];

      // Pad start
      const firstDay = new Date(d.getFullYear(), d.getMonth(), 1).getDay();
      for (let p = 0; p < firstDay; p++) currentCells.push(null);
    }
    currentCells.push({ index: i, date: d, amud: amudim[i] });
  }
  if (currentMonth) months.push({ ...currentMonth, cells: currentCells });
  return months;
}

export default function CalendarTab({ amudim, completed, toggleComplete, openDaf, getDateForIndex, currentIndex }) {
  const months = buildMonths(amudim, getDateForIndex);
  const today = new Date();

  // Find current month index
  const currentMonthIdx = months.findIndex(m => m.year === today.getFullYear() && m.month === today.getMonth());
  const [visibleMonth, setVisibleMonth] = useState(Math.max(0, currentMonthIdx));

  const scrollRef = useRef(null);

  function scrollToMonth(idx) {
    if (scrollRef.current) {
      const el = scrollRef.current.querySelector(`[data-month="${idx}"]`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setVisibleMonth(idx);
  }

  return (
    <div className="cal-tab">
      {/* Month jump bar */}
      <div className="month-jump-bar">
        <button className="month-arrow" onClick={() => { haptic("light"); scrollToMonth(Math.max(0, visibleMonth - 1)); }} disabled={visibleMonth === 0}>‹</button>
        <span className="month-jump-label">{months[visibleMonth]?.label}</span>
        <button className="month-arrow" onClick={() => { haptic("light"); scrollToMonth(Math.min(months.length - 1, visibleMonth + 1)); }} disabled={visibleMonth === months.length - 1}>›</button>
      </div>

      {/* Day headers */}
      <div className="cal-day-headers">
        {DAY_HEADERS.map((h, i) => (
          <div key={i} className="cal-day-header" style={{ color: DAY_COLORS[i].dark }}>{h}</div>
        ))}
      </div>

      {/* Scrollable months */}
      <div className="cal-scroll" ref={scrollRef}>
        {months.map((month, mi) => (
          <div key={month.key} data-month={mi} className="month-block">
            <div className="month-title">{month.label}</div>
            <div className="cal-grid">
              {month.cells.map((cell, ci) => {
                if (!cell) return <div key={`pad-${ci}`} className="cal-cell empty" />;

                const { index, date, amud } = cell;
                const dow = date.getDay();
                const colors = DAY_COLORS[dow];
                const isDone = !!completed[index];
                const isCurrent = index === currentIndex;
                const isToday = sameMonth(date, today) && date.getDate() === today.getDate();

                return (
                  <div
                    key={index}
                    className={`cal-cell ${isDone ? "done" : ""} ${isCurrent ? "current-amud" : ""}`}
                    style={{
                      background: isDone ? colors.light : colors.dark,
                      borderColor: isCurrent ? "#2c2416" : "transparent",
                    }}
                    onClick={() => { haptic("light"); openDaf(index); }}
                  >
                    <div className="cell-date" style={{ color: isDone ? colors.dark : "rgba(255,255,255,0.85)" }}>
                      {date.getDate()}
                    </div>
                    <div className="cell-daf hebrew" style={{ color: isDone ? colors.dark : "rgba(255,255,255,0.95)" }}>
                      {toHebrewDaf(amud.daf, amud.amud)}
                    </div>
                    <div className="cell-mesechta-abbr" style={{ color: isDone ? colors.dark : "rgba(255,255,255,0.7)" }}>
                      {amud.mesechta.length > 7 ? amud.mesechta.slice(0, 6) + "…" : amud.mesechta}
                    </div>

                    {/* Check overlay */}
                    {isDone && (
                      <div className="cell-check-overlay">✓</div>
                    )}

                    {/* Today dot */}
                    {isToday && <div className="today-dot" />}

                    {/* Tap to complete — small checkbox */}
                    <button
                      className="cell-check-btn"
                      onClick={e => { e.stopPropagation(); haptic("medium"); toggleComplete(index); }}
                    >
                      {isDone ? "✓" : "○"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
