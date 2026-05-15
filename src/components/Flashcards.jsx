// Flashcards.jsx
// ─────────────────────────────────────────────────────────────────────────────
// AI-powered flashcard generator. Enter any topic → Claude generates 8 cards.
// Click a card to flip between question and answer.
// Navigate with Previous / Next buttons or click dots / grid items.

import { useState } from "react";
import { callClaude } from "../utils";
import { AI_MODEL, C } from "../constants";

export default function Flashcards() {
  const [topic,      setTopic]      = useState("");
  const [cards,      setCards]      = useState([]);
  const [index,      setIndex]      = useState(0);
  const [flipped,    setFlipped]    = useState(false);
  const [generating, setGenerating] = useState(false);

  const generate = async () => {
    if (!topic.trim() || generating) return;
    setGenerating(true);
    setCards([]);
    setIndex(0);
    setFlipped(false);

    try {
      const raw = await callClaude({
        model: AI_MODEL,
        messages: [{
          role: "user",
          content:
            `Create exactly 8 study flashcards for the topic: "${topic}".\n` +
            `Return ONLY a valid JSON array with no extra text or markdown, like:\n` +
            `[{"front":"Question?","back":"Clear answer."}]`,
        }],
      });

      const cleaned = raw.replace(/```json|```/g, "").trim();
      const parsed  = JSON.parse(cleaned);
      setCards(parsed);
    } catch {
      alert("Failed to generate flashcards. Please try again.");
    }

    setGenerating(false);
  };

  const goTo = (i) => { setIndex(i); setFlipped(false); };
  const prev  = ()  => goTo(Math.max(0, index - 1));
  const next  = ()  => goTo(Math.min(cards.length - 1, index + 1));

  return (
    <div>
      <div className="page-title">🃏 AI Flashcard Generator</div>

      {/* ── Topic Input ── */}
      <div className="card">
        <div className="card-title">Generate Flashcards with AI</div>
        <div style={{ display: "flex", gap: 10 }}>
          <input
            className="inp"
            style={{ flex: 1 }}
            placeholder="Enter a topic (e.g. Photosynthesis, World War 2, Python Basics, Quadratic Equations…)"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && generate()}
          />
          <button
            className="btn btn-cyan"
            onClick={generate}
            disabled={generating || !topic.trim()}
          >
            {generating ? "Generating…" : "✨ Generate"}
          </button>
        </div>
      </div>

      {/* ── Loading State ── */}
      {generating && (
        <div className="empty-state">
          <div className="empty-icon">⚙️</div>
          <div className="empty-text" style={{ color: C.cyan }}>
            Generating flashcards for <strong>"{topic}"</strong>…
          </div>
        </div>
      )}

      {/* ── Empty State ── */}
      {!generating && cards.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">🃏</div>
          <div className="empty-text">
            Enter any topic above and let AI generate study flashcards for you
          </div>
        </div>
      )}

      {/* ── Cards View ── */}
      {!generating && cards.length > 0 && (
        <>
          {/* Big flip card */}
          <div
            className={`flash-card${flipped ? " flipped" : ""}`}
            onClick={() => setFlipped((v) => !v)}
          >
            <div style={{
              fontSize: 12, marginBottom: 16, fontWeight: 600,
              letterSpacing: 1, textTransform: "uppercase",
              color: flipped ? C.green : C.muted,
            }}>
              {flipped ? "✅ Answer — click to flip back" : "❓ Question — click to reveal answer"}
            </div>

            <div style={{ fontSize: 20, fontWeight: 500, lineHeight: 1.6, color: C.text, maxWidth: 600 }}>
              {flipped ? cards[index].back : cards[index].front}
            </div>

            <div style={{ marginTop: 20, fontSize: 12, color: C.muted }}>
              Card {index + 1} of {cards.length}
            </div>
          </div>

          {/* Prev / dots / Next */}
          <div className="flash-nav">
            <button className="btn-ghost" style={{ padding: "10px 24px" }} onClick={prev} disabled={index === 0}>
              ← Previous
            </button>

            <div style={{ display: "flex", gap: 8 }}>
              {cards.map((_, i) => (
                <div
                  key={i}
                  className="flash-dot"
                  onClick={() => goTo(i)}
                  style={{ background: i === index ? C.cyan : C.border }}
                />
              ))}
            </div>

            <button className="btn-ghost" style={{ padding: "10px 24px" }} onClick={next} disabled={index === cards.length - 1}>
              Next →
            </button>
          </div>

          {/* All cards grid */}
          <div className="card" style={{ marginTop: 24 }}>
            <div className="card-title">All Cards ({cards.length})</div>
            <div className="flash-list">
              {cards.map((card, i) => (
                <div
                  key={i}
                  className={`flash-list-item${i === index ? " active" : ""}`}
                  onClick={() => goTo(i)}
                >
                  <div style={{ fontSize: 11, color: C.muted, marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.5 }}>
                    Card {i + 1}
                  </div>
                  <div style={{ fontWeight: 500 }}>{card.front}</div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
