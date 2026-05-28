import { DAY_COLORS } from "../App";
import { haptic } from "../utils/haptics";
import { toHebrewDaf } from "../data/mesechtos";
import "./TodayTab.css";

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

function formatDate(d) {
  return `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

export default function TodayTab({ amudim, currentIndex, completed, toggleComplete, openDaf, getDateForIndex }) {
  const amud = amudim[currentIndex];
  const date = getDateForIndex(currentIndex);
  const dow = date.getDay();
  const colors = DAY_COLORS[dow];

  // Show a window: a few before and several after current
  const windowStart = Math.max(0, currentIndex - 3);
  const windowEnd = Math.min(amudim.length - 1, currentIndex + 14);
  const windowAmudim = [];
  for (let i = windowStart; i <= windowEnd; i++) {
    windowAmudim.push({ index: i, ...amudim[i] });
  }

  // Total progress
  const totalCompleted = Object.keys(completed).length;
  const totalAmudim = amudim.length;
  const pct = Math.round((totalCompleted / totalAmudim) * 100 * 10) / 10;

  return (
    <div className="today-tab">
      {/* Header hero card */}
      <div className="hero-card" style={{ background: `linear-gradient(135deg, ${colors.light} 0%, ${lighten(colors.light)} 100%)`, borderColor: colors.dark }}>
        <div className="hero-label">Today's Amud</div>
        <div className="hero-date">{formatDate(date)}</div>

        <div className="hero-mesechta">
          <span className="hero-mesechta-en">{amud.mesechta}</span>
          <span className="hero-mesechta-he hebrew">{amud.hebrew}</span>
        </div>

        <div className="hero-daf-row">
          <div className="hero-daf-en">{amud.daf}{amud.amud}</div>
          <div className="hero-daf-he hebrew">{toHebrewDaf(amud.daf, amud.amud)}</div>
        </div>

        <div className="hero-actions">
          <button
            className="btn-open-daf"
            style={{ background: colors.dark, borderColor: colors.dark }}
            onClick={() => { haptic("light"); openDaf(currentIndex); }}
          >
            Open Daf →
          </button>
          <button
            className={`btn-check ${completed[currentIndex] ? "checked" : ""}`}
            style={completed[currentIndex] ? { background: "rgba(120,200,140,0.3)", borderColor: "rgba(80,170,100,0.6)" } : { borderColor: colors.dark }}
            onClick={() => { haptic("medium"); toggleComplete(currentIndex); }}
          >
            {completed[currentIndex] ? "✓ Done" : "Mark Done"}
          </button>
        </div>

        {/* Progress */}
        <div className="progress-row">
          <div className="progress-bar-bg">
            <div className="progress-bar-fill" style={{ width: `${pct}%`, background: colors.dark }} />
          </div>
          <div className="progress-label">{totalCompleted} / {totalAmudim} amudim · {pct}%</div>
        </div>
      </div>

      {/* Amud list */}
      <div className="list-section">
        <div className="list-title">Your Progress</div>
        {windowAmudim.map(({ index, mesechta, hebrew, daf, amud: a }) => {
          const d = getDateForIndex(index);
          const dw = d.getDay();
          const c = DAY_COLORS[dw];
          const isDone = !!completed[index];
          const isCurrent = index === currentIndex;

          return (
            <div
              key={index}
              className={`list-item ${isCurrent ? "current" : ""} ${isDone ? "done" : ""}`}
              style={{
                borderLeftColor: c.dark,
                background: isDone ? "rgba(120,200,140,0.08)" : isCurrent ? c.light : "white",
              }}
            >
              <div className="list-item-left" onClick={() => { haptic("light"); openDaf(index); }}>
                <div className="list-amud-num" style={{ color: c.dark }}>#{index + 1}</div>
                <div className="list-info">
                  <span className="list-mesechta">{mesechta}</span>
                  <span className="list-daf">{daf}{a} <span className="hebrew" style={{ fontSize: "0.9em" }}>{toHebrewDaf(daf, a)}</span></span>
                  <span className="list-date-small">{formatDate(d)}</span>
                </div>
              </div>
              <button
                className={`list-check ${isDone ? "checked" : ""}`}
                onClick={() => { haptic("medium"); toggleComplete(index); }}
                style={isDone ? {} : { borderColor: c.dark }}
              >
                {isDone ? "✓" : ""}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function lighten(hex) {
  // Just return white-ish for gradient end
  return "#fdfcfa";
}
