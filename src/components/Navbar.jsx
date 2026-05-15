// Navbar.jsx
// ─────────────────────────────────────────────────────────────────────────────
// Top navigation bar. To add a new tab, just add an entry to NAV_ITEMS below
// and create a matching component + case in App.jsx.

const NAV_ITEMS = [
  { id: "dashboard",  label: "🏠 Dashboard"  },
  { id: "planner",    label: "📋 Planner"    },
  { id: "grades",     label: "📊 Grades"     },
  { id: "tutor",      label: "🤖 AI Tutor"   },
  { id: "flashcards", label: "🃏 Flashcards" },
];

export default function Navbar({ activeTab, onTabChange }) {
  return (
    <nav className="nav">
      <span className="logo">StudyAI ✦</span>

      {NAV_ITEMS.map((item) => (
        <button
          key={item.id}
          className={`nav-btn${activeTab === item.id ? " active" : ""}`}
          onClick={() => onTabChange(item.id)}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
}
