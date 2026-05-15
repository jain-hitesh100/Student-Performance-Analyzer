// Tutor.jsx
// ─────────────────────────────────────────────────────────────────────────────
// AI Study Tutor — a chat interface powered by the Claude API.
// Edit TUTOR_SYSTEM_PROMPT in constants.js to change the tutor's personality.
// Edit TUTOR_QUICK_PROMPTS in constants.js to change the suggestion buttons.

import { useState, useRef, useEffect } from "react";
import { callClaude } from "../utils";
import { AI_MODEL, TUTOR_SYSTEM_PROMPT, TUTOR_QUICK_PROMPTS, C } from "../constants";

const INITIAL_MESSAGE = {
  role: "assistant",
  content:
    "Hi! 👋 I'm your AI Study Tutor powered by Claude.\n\n" +
    "Ask me anything — homework help, concept explanations, problem solving, exam prep, or study tips.\n\n" +
    "What would you like to learn today?",
};

export default function Tutor() {
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput]       = useState("");
  const [loading, setLoading]   = useState(false);
  const bottomRef               = useRef(null);

  // Auto-scroll to newest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async (text) => {
    const msg = text || input.trim();
    if (!msg || loading) return;

    setInput("");
    const updated = [...messages, { role: "user", content: msg }];
    setMessages(updated);
    setLoading(true);

    try {
      // Build the messages list for the API (exclude the initial assistant greeting
      // so the model doesn't treat it as prior context it needs to reference).
      const apiMessages = updated.map((m) => ({ role: m.role, content: m.content }));

      const reply = await callClaude({
        model:    AI_MODEL,
        system:   TUTOR_SYSTEM_PROMPT,
        messages: apiMessages,
      });

      setMessages((prev) => [...prev, { role: "assistant", content: reply || "No response. Please try again." }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "⚠️ Connection error. Please check your internet and try again." },
      ]);
    }

    setLoading(false);
  };

  return (
    <div>
      <div className="page-title">🤖 AI Study Tutor</div>

      <div className="card chat-wrap">
        {/* Messages */}
        <div className="chat-messages">
          {messages.map((m, i) => (
            <div key={i} className={`bubble bubble-${m.role}`}>
              {m.content}
            </div>
          ))}

          {loading && (
            <div className="bubble bubble-assistant" style={{ color: C.muted }}>
              ✦ Thinking…
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Quick Prompt Chips */}
        <div className="quick-prompts">
          {TUTOR_QUICK_PROMPTS.map((q) => (
            <button key={q} className="qp" onClick={() => send(q)}>
              {q}
            </button>
          ))}
        </div>

        {/* Input Row */}
        <div className="chat-input-row">
          <input
            className="inp"
            style={{ flex: 1 }}
            placeholder="Ask anything — concepts, homework, exam prep…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && send()}
          />
          <button
            className="btn btn-cyan"
            onClick={() => send()}
            disabled={loading || !input.trim()}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
