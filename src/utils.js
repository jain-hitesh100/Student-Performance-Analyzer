import { C } from "./constants";

// Returns the percentage score (0–100)
export function pct(score, max) {
  return Math.round((score / max) * 100);
}

// Returns letter grade from a percentage
export function letter(p) {
  if (p >= 90) return "A";
  if (p >= 80) return "B";
  if (p >= 70) return "C";
  if (p >= 60) return "D";
  return "F";
}

// Returns a color hex string based on grade percentage
export function gradeColor(p) {
  if (p >= 90) return C.green;
  if (p >= 75) return C.cyan;
  if (p >= 60) return C.amber;
  return C.red;
}

// Returns a color hex string based on task priority
export function priorityColor(priority) {
  if (priority === "high")   return C.red;
  if (priority === "medium") return C.amber;
  return C.green;
}

// Calls the Anthropic API and returns the text response
export async function callClaude({ model, system, messages, max_tokens = 1000 }) {
  const body = { model, max_tokens, messages };
  if (system) body.system = system;

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await res.json();
  return data.content?.[0]?.text || "";
}
