// App.jsx
// ─────────────────────────────────────────────────────────────────────────────
// Root component. Wires together the Navbar, shared state hook, and all pages.
// To add a new page: 1) create a component in /components, 2) add a case below.

import { useState } from "react";
import Navbar      from "./components/Navbar";
import Dashboard   from "./components/Dashboard";
import Planner     from "./components/Planner";
import Grades      from "./components/Grades";
import Tutor       from "./components/Tutor";
import Flashcards  from "./components/Flashcards";
import { useStudentData } from "./hooks/useStudentData";

export default function App() {
  const [tab, setTab] = useState("dashboard");

  // All shared task + grade state lives here and is passed down as props
  const {
    tasks, grades,
    pendingTasks, completedTasks,
    avgPct, bestPct,
    addTask, toggleTask, deleteTask,
    addGrade, deleteGrade,
  } = useStudentData();

  return (
    <div className="app">
      <Navbar activeTab={tab} onTabChange={setTab} />

      <div className="content">
        {tab === "dashboard" && (
          <Dashboard
            pendingTasks={pendingTasks}
            completedTasks={completedTasks}
            grades={grades}
            avgPct={avgPct}
            onTabChange={setTab}
          />
        )}

        {tab === "planner" && (
          <Planner
            pendingTasks={pendingTasks}
            completedTasks={completedTasks}
            onAdd={addTask}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        )}

        {tab === "grades" && (
          <Grades
            grades={grades}
            avgPct={avgPct}
            bestPct={bestPct}
            onAdd={addGrade}
            onDelete={deleteGrade}
          />
        )}

        {tab === "tutor" && <Tutor />}

        {tab === "flashcards" && <Flashcards />}
      </div>
    </div>
  );
}
