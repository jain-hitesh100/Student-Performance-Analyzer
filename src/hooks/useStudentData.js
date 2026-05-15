import { useState } from "react";
import { SAMPLE_TASKS, SAMPLE_GRADES } from "../constants";

// Central hook that manages tasks and grades state.
// Import this in any component that needs to read or modify student data.
export function useStudentData() {
  const [tasks,  setTasks]  = useState(SAMPLE_TASKS);
  const [grades, setGrades] = useState(SAMPLE_GRADES);

  // ── Task actions ──────────────────────────────────────────────────────────
  const addTask = (task) => {
    setTasks((prev) => [...prev, { ...task, id: Date.now(), completed: false }]);
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  // ── Grade actions ─────────────────────────────────────────────────────────
  const addGrade = (grade) => {
    setGrades((prev) => [
      ...prev,
      { ...grade, id: Date.now(), score: Number(grade.score), max: Number(grade.max) },
    ]);
  };

  const deleteGrade = (id) => {
    setGrades((prev) => prev.filter((g) => g.id !== id));
  };

  // ── Derived values ────────────────────────────────────────────────────────
  const pendingTasks   = tasks.filter((t) => !t.completed);
  const completedTasks = tasks.filter((t) =>  t.completed);

  const avgPct = grades.length
    ? Math.round(grades.reduce((sum, g) => sum + (g.score / g.max) * 100, 0) / grades.length)
    : 0;

  const bestPct = grades.length
    ? Math.max(...grades.map((g) => Math.round((g.score / g.max) * 100)))
    : 0;

  return {
    tasks, grades,
    pendingTasks, completedTasks,
    avgPct, bestPct,
    addTask, toggleTask, deleteTask,
    addGrade, deleteGrade,
  };
}
