// ─── Color Palette ────────────────────────────────────────────────────────────
// Edit these to change the entire app's theme in one place
export const C = {
  bg:       "#0d1117",
  bgCard:   "#161b22",
  bgHover:  "#21262d",
  border:   "#30363d",
  cyan:     "#58d9f9",
  amber:    "#f0a23e",
  green:    "#3fb950",
  red:      "#f85149",
  purple:   "#bc8cff",
  pink:     "#f778ba",
  text:     "#e6edf3",
  muted:    "#8b949e",
};

// ─── Subjects List ────────────────────────────────────────────────────────────
// Add or remove subjects here
export const SUBJECTS = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "History",
  "Geography",
  "Literature",
  "Computer Science",
  "Economics",
];

// ─── Sample / Seed Data ───────────────────────────────────────────────────────
// Pre-loaded tasks shown when the app first opens
export const SAMPLE_TASKS = [
  { id: 1, title: "Math Assignment Ch.5", subject: "Mathematics", dueDate: "2026-05-16", completed: false, priority: "high"   },
  { id: 2, title: "History Essay Draft",  subject: "History",     dueDate: "2026-05-18", completed: false, priority: "medium" },
  { id: 3, title: "Physics Lab Report",   subject: "Physics",     dueDate: "2026-05-20", completed: true,  priority: "high"   },
  { id: 4, title: "Read Literature Ch.7", subject: "Literature",  dueDate: "2026-05-15", completed: false, priority: "low"    },
];

// Pre-loaded grades shown when the app first opens
export const SAMPLE_GRADES = [
  { id: 1, subject: "Mathematics", score: 88, max: 100, type: "Test"       },
  { id: 2, subject: "Physics",     score: 92, max: 100, type: "Assignment" },
  { id: 3, subject: "History",     score: 79, max: 100, type: "Essay"      },
  { id: 4, subject: "Literature",  score: 95, max: 100, type: "Quiz"       },
  { id: 5, subject: "Chemistry",   score: 83, max: 100, type: "Test"       },
];

// ─── AI Config ────────────────────────────────────────────────────────────────
// Change the model or prompts here
export const AI_MODEL = "claude-sonnet-4-20250514";

export const TUTOR_SYSTEM_PROMPT =
  "You are an expert AI study tutor for students. Provide clear, structured, encouraging explanations. " +
  "Use simple language, give examples, and format answers with line breaks for readability. " +
  "Keep responses focused and educational.";

export const TUTOR_QUICK_PROMPTS = [
  "Explain photosynthesis 🌿",
  "Solve: 2x + 5 = 15 🔢",
  "What caused World War 1? ⚔️",
  "How does DNA replication work? 🧬",
  "Newton's 3 laws of motion 🍎",
];

export const GRADE_TYPES = ["Test", "Quiz", "Assignment", "Essay", "Project", "Lab"];
