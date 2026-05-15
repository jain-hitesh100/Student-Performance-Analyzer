// Planner.jsx
// ─────────────────────────────────────────────────────────────────────────────
// Study planner page. Add tasks with title, subject, due date, and priority.
// Toggle completion or delete tasks. Pending and completed sections are separate.

import { useState } from "react";
import { priorityColor } from "../utils";
import { SUBJECTS, C } from "../constants";

const EMPTY_TASK = { title: "", subject: "", dueDate: "", priority: "medium" };

export default function Planner({ pendingTasks, completedTasks, onAdd, onToggle, onDelete }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_TASK);

  const handleAdd = () => {
    if (!form.title.trim()) return;
    onAdd(form);
    setForm(EMPTY_TASK);
    setShowForm(false);
  };

  const set = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  return (
    <div>
      {/* ── Header ── */}
      <div className="page-header">
        <div className="page-title">📋 Study Planner</div>
        <button className="btn btn-cyan" onClick={() => setShowForm((v) => !v)}>
          + Add Task
        </button>
      </div>

      {/* ── Add Task Form ── */}
      {showForm && (
        <div className="card">
          <div className="card-title">New Task</div>
          <div className="form-grid form-grid-2">
            <input className="inp" placeholder="Task title *" value={form.title} onChange={set("title")} />
            <select className="inp" value={form.subject} onChange={set("subject")}>
              <option value="">Select subject</option>
              {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
            </select>
            <input type="date" className="inp" value={form.dueDate} onChange={set("dueDate")} />
            <select className="inp" value={form.priority} onChange={set("priority")}>
              <option value="low">🟢 Low Priority</option>
              <option value="medium">🟡 Medium Priority</option>
              <option value="high">🔴 High Priority</option>
            </select>
          </div>
          <div className="form-row">
            <button className="btn btn-green" onClick={handleAdd}>Save Task</button>
            <button className="btn-ghost" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      {/* ── Pending Tasks ── */}
      <div className="card">
        <div className="card-title">⏳ Pending ({pendingTasks.length})</div>

        {pendingTasks.length === 0 && (
          <div style={{ color: C.muted, fontSize: 14, textAlign: "center", padding: "20px 0" }}>
            🎉 No pending tasks! Great work.
          </div>
        )}

        {pendingTasks.map((t) => (
          <TaskRow key={t.id} task={t} onToggle={onToggle} onDelete={onDelete} />
        ))}
      </div>

      {/* ── Completed Tasks ── */}
      {completedTasks.length > 0 && (
        <div className="card">
          <div className="card-title">✅ Completed ({completedTasks.length})</div>
          {completedTasks.map((t) => (
            <TaskRow key={t.id} task={t} onToggle={onToggle} onDelete={onDelete} done />
          ))}
        </div>
      )}
    </div>
  );
}

// ── Single task row ─────────────────────────────────────────────────────────
function TaskRow({ task, onToggle, onDelete, done = false }) {
  return (
    <div className="row" style={{ opacity: done ? 0.55 : 1 }}>
      <input
        type="checkbox"
        checked={done}
        onChange={() => onToggle(task.id)}
        style={{ width: 17, height: 17, cursor: "pointer", accentColor: "#58d9f9" }}
      />

      {!done && (
        <span
          className="badge"
          style={{
            background: priorityColor(task.priority) + "28",
            color: priorityColor(task.priority),
          }}
        >
          {task.priority}
        </span>
      )}

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 500, textDecoration: done ? "line-through" : "none" }}>
          {task.title}
        </div>
        <div style={{ fontSize: 12, color: "#8b949e" }}>
          {task.subject && (
            <span className="subject-tag" style={{ marginRight: 6 }}>{task.subject}</span>
          )}
          {!done && task.dueDate && `Due: ${task.dueDate}`}
        </div>
      </div>

      <button className="btn-ghost btn-danger" onClick={() => onDelete(task.id)}>
        Delete
      </button>
    </div>
  );
}
