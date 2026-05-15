// Grades.jsx
// ─────────────────────────────────────────────────────────────────────────────
// Grade tracker page. Log grades by subject, score, and assignment type.
// Auto-calculates percentage, letter grade, overall average, and best score.

import { useState } from "react";
import { pct, letter, gradeColor } from "../utils";
import { SUBJECTS, GRADE_TYPES, C } from "../constants";

const EMPTY_GRADE = { subject: "", score: "", max: 100, type: "Test" };

export default function Grades({ grades, avgPct, bestPct, onAdd, onDelete }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_GRADE);

  const handleAdd = () => {
    if (!form.subject || !form.score) return;
    onAdd(form);
    setForm(EMPTY_GRADE);
    setShowForm(false);
  };

  const set = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  return (
    <div>
      {/* ── Header ── */}
      <div className="page-header">
        <div className="page-title">📊 Grade Tracker</div>
        <button className="btn btn-cyan" onClick={() => setShowForm((v) => !v)}>
          + Log Grade
        </button>
      </div>

      {/* ── Stats ── */}
      <div className="stat-grid">
        <div className="stat-card" style={{ borderTop: `3px solid ${gradeColor(avgPct)}` }}>
          <div className="stat-num" style={{ color: gradeColor(avgPct) }}>{avgPct}%</div>
          <div className="stat-label">Overall Average</div>
        </div>
        <div className="stat-card" style={{ borderTop: `3px solid ${C.green}` }}>
          <div className="stat-num" style={{ color: C.green }}>{bestPct}%</div>
          <div className="stat-label">Best Score</div>
        </div>
        <div className="stat-card" style={{ borderTop: `3px solid ${C.cyan}` }}>
          <div className="stat-num" style={{ color: C.cyan }}>{grades.length}</div>
          <div className="stat-label">Total Entries</div>
        </div>
        <div className="stat-card" style={{ borderTop: `3px solid ${C.purple}` }}>
          <div className="stat-num" style={{ color: C.purple, fontSize: 28 }}>{letter(avgPct)}</div>
          <div className="stat-label">Letter Grade</div>
        </div>
      </div>

      {/* ── Add Grade Form ── */}
      {showForm && (
        <div className="card">
          <div className="card-title">Log Grade</div>
          <div className="form-grid form-grid-4">
            <select className="inp" value={form.subject} onChange={set("subject")}>
              <option value="">Subject *</option>
              {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
            </select>
            <input className="inp" type="number" placeholder="Score *" value={form.score} onChange={set("score")} />
            <input className="inp" type="number" placeholder="Out of"  value={form.max}   onChange={set("max")}   />
            <select className="inp" value={form.type} onChange={set("type")}>
              {GRADE_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="form-row">
            <button className="btn btn-green" onClick={handleAdd}>Save Grade</button>
            <button className="btn-ghost" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      {/* ── Grades Table ── */}
      <div className="card">
        <div className="card-title">All Grades</div>

        {grades.length === 0 && (
          <div style={{ color: C.muted, fontSize: 14, textAlign: "center", padding: "20px 0" }}>
            No grades logged yet. Add your first grade above!
          </div>
        )}

        {grades.length > 0 && (
          <table className="grade-table">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Type</th>
                <th>Score</th>
                <th>Percentage</th>
                <th>Grade</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {grades.map((g) => {
                const p = pct(g.score, g.max);
                return (
                  <tr key={g.id}>
                    <td style={{ fontWeight: 500 }}>{g.subject}</td>
                    <td style={{ color: C.muted }}>{g.type}</td>
                    <td>{g.score}/{g.max}</td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div className="progress-bar-bg">
                          <div
                            className="progress-bar"
                            style={{ width: `${p}%`, background: gradeColor(p) }}
                          />
                        </div>
                        <span style={{ color: gradeColor(p), fontWeight: 600, fontSize: 13 }}>{p}%</span>
                      </div>
                    </td>
                    <td style={{ fontWeight: 700, fontSize: 20, color: gradeColor(p) }}>{letter(p)}</td>
                    <td>
                      <button
                        className="btn-ghost btn-danger"
                        style={{ padding: "4px 10px", fontSize: 12 }}
                        onClick={() => onDelete(g.id)}
                      >
                        ✕
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
