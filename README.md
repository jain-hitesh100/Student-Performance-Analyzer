# 📚 StudyAI — AI-Powered Student Dashboard

A complete student productivity dashboard built with React and powered by Claude AI.

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
student-dashboard/
│
├── public/
│   └── index.html              # HTML shell
│
├── src/
│   ├── index.js                # React entry point
│   ├── App.jsx                 # Root component — wires everything together
│   ├── styles.css              # All global CSS styles
│   ├── constants.js            # Colors, subjects, sample data, AI config
│   ├── utils.js                # Helper functions (pct, letter, gradeColor, callClaude)
│   │
│   ├── hooks/
│   │   └── useStudentData.js   # Shared state for tasks and grades
│   │
│   └── components/
│       ├── Navbar.jsx          # Top navigation bar
│       ├── Dashboard.jsx       # Home overview page
│       ├── Planner.jsx         # Task/assignment manager
│       ├── Grades.jsx          # Grade tracker with stats
│       ├── Tutor.jsx           # AI chat tutor (Claude API)
│       └── Flashcards.jsx      # AI flashcard generator (Claude API)
│
└── package.json
```

---

## ✏️ How to Customise

### Change the colour theme
Edit the `C` object at the top of `src/constants.js`:
```js
export const C = {
  cyan:   "#58d9f9",   // primary accent
  amber:  "#f0a23e",   // warning / medium priority
  green:  "#3fb950",   // success / low priority
  red:    "#f85149",   // danger / high priority
  // ...
};
```

### Add / remove subjects
Edit the `SUBJECTS` array in `src/constants.js`.

### Change the AI tutor's personality
Edit `TUTOR_SYSTEM_PROMPT` in `src/constants.js`.

### Change the quick-prompt chips in the tutor
Edit `TUTOR_QUICK_PROMPTS` in `src/constants.js`.

### Change the AI model
Edit `AI_MODEL` in `src/constants.js`.

### Add a new page / tab
1. Create `src/components/MyPage.jsx`
2. Import it in `src/App.jsx` and add a `{tab === "mypage" && <MyPage />}` block
3. Add `{ id: "mypage", label: "🆕 My Page" }` to `NAV_ITEMS` in `src/components/Navbar.jsx`

### Change pre-loaded sample data
Edit `SAMPLE_TASKS` and `SAMPLE_GRADES` in `src/constants.js`.

### Modify styles
All CSS lives in `src/styles.css`. Each section is labelled with a comment.

---

## 🧩 Features

| Module        | Description                                          |
|---------------|------------------------------------------------------|
| 🏠 Dashboard  | Stats overview, upcoming tasks, recent grades        |
| 📋 Planner    | Add/complete/delete tasks with priority and due date |
| 📊 Grades     | Log grades, auto letter grade, average, best score   |
| 🤖 AI Tutor   | Live chat with Claude AI for homework help           |
| 🃏 Flashcards | Generate study flashcards from any topic via Claude  |

---

## 🛠 Tech Stack

- **React 18** — UI framework
- **Claude API** (`claude-sonnet-4-20250514`) — AI features
- **Plain CSS** — No Tailwind or CSS-in-JS; everything in `styles.css`
- **Create React App** — Zero-config build
