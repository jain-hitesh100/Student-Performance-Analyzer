// Dashboard.jsx
// ─────────────────────────────────────────────────────────────────────────────
// The home/overview page. Shows summary stats, upcoming tasks, recent grades,
// and quick-action buttons to jump to other tabs.

import { gradeColor, priorityColor, pct, letter } from "../utils";
import { C } from "../constants";

export default function Dashboard({ pendingTasks, completedTasks, grades, avgPct, onTabChange }) {
  const bestPct = grades.length
    ? Math.max(...grades.map((g) => pct(g.score, g.max)))
    : 0;

  return (
    <div>
      <div className="page-title">Good day, Student! 👋</div>

      {/* ── Stat Cards ── */}
      <div className="stat-grid">
        <StatCard value={pendingTasks.length}   label="Tasks Pending"    color={C.cyan}               />
        <StatCard value={`${avgPct}%`}          label="Average Grade"    color={gradeColor(avgPct)}    />
        <StatCard value={grades.length}         label="Grades Logged"    color={C.amber}               />
        <StatCard value={completedTasks.length} label="Tasks Completed"  color={C.green}               />
      </div>

      {/* ── Two column ── */}
      <div className="two-col">
        {/* Upcoming tasks */}
        <div className="card">
          <div className="card-title">⏳ Upcoming Tasks</div>

          {pendingTasks.length === 0 && (
            <p style={{ color: C.muted, fontSize: 14 }}>All tasks done! 🎉</p>
          )}

          {pendingTasks.slice(0, 5).map((t) => (
            <div className="row" key={t.id}>
              <span
                className="badge"
                style={{ background: priorityColor(t.priority) + "28", color: priorityColor(t.priority) }}
              >
                {t.priority}
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {t.title}
                </div>
                <div style={{ fontSize: 12, color: C.muted }}>
                  {t.subject}{t.dueDate ? ` · ${t.dueDate}` : ""}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent grades */}
        <div className="card">
          <div className="card-title">📈 Recent Grades</div>

          {grades.length === 0 && (
            <p style={{ color: C.muted, fontSize: 14 }}>No grades logged yet.</p>
          )}

          {grades.slice(-5).reverse().map((g) => {
            const p = pct(g.score, g.max);
            return (
              <div className="row" key={g.id}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>{g.subject}</div>
                  <div style={{ fontSize: 12, color: C.muted }}>{g.type}</div>
                </div>
                <span style={{ fontSize: 20, fontWeight: 700, color: gradeColor(p) }}>{p}%</span>
                <span style={{ fontSize: 18, fontWeight: 700, color: gradeColor(p), minWidth: 20 }}>{letter(p)}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Quick Actions ── */}
      <div className="card">
        <div className="card-title">⚡ Quick Actions</div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button className="btn btn-cyan"   onClick={() => onTabChange("tutor")}>🤖 Ask AI Tutor</button>
          <button className="btn btn-amber"  onClick={() => onTabChange("planner")}>➕ New Task</button>
          <button className="btn btn-green"  onClick={() => onTabChange("flashcards")}>🃏 Flashcards</button>
          <button className="btn btn-purple" onClick={() => onTabChange("grades")}>📝 Log Grade</button>
        </div>
      </div>
    </div>
  );
}

// ── Reusable stat card ──────────────────────────────────────────────────────
function StatCard({ value, label, color }) {
  return (
    <div className="stat-card" style={{ borderTop: `3px solid ${color}` }}>
      <div className="stat-num" style={{ color }}>{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}
