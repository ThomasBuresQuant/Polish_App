import React, { useState } from "react";
import { FILL_BLANKS } from "./fillBlanks";
import { recordCorrectAnswer } from "./gamification";

function normalize(str) {
  return str.trim().toLowerCase();
}

// Rend `translation` en mettant en gras le segment entre **astérisques**.
function Translation({ text }) {
  const parts = text.split("**");
  return (
    <p style={styles.translationLine}>
      {parts.map((part, i) =>
        i % 2 === 1 ? <strong key={i} style={styles.boldWord}>{part}</strong> : part
      )}
    </p>
  );
}

export default function FillBlank() {
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);

  const item = FILL_BLANKS[index];
  const [before, after] = item.sentence.split("___");

  const check = () => {
    const correct = normalize(input) === normalize(item.answer);
    setResult(correct ? "correct" : "wrong");
    if (correct) recordCorrectAnswer();
  };

  const next = () => {
    setInput("");
    setResult(null);
    setIndex((i) => (i + 1) % FILL_BLANKS.length);
  };

  return (
    <div style={styles.page}>
      <style>{`
        button.check:hover { background: #9c3241; }
        .blank-input:focus { outline: none; border-bottom-color: #22262E; }
      `}</style>

      <div style={styles.topRow}>
        <span style={styles.eyebrow}>NAUKA POLSKIEGO</span>
        <span style={styles.counter}>{index + 1} / {FILL_BLANKS.length}</span>
      </div>

      <div style={styles.card}>
        <div style={styles.hole} />
        <span style={styles.tag}>{item.theme}</span>

        <p style={styles.sentence}>
          {before}
          <input
            className="blank-input"
            style={styles.input}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (result ? next() : check())}
            disabled={result === "correct"}
            autoFocus
          />
          {after}
        </p>

        <Translation text={item.translation} />

        {result && (
          <p style={{ ...styles.feedback, color: result === "correct" ? "#7C8B6F" : "#B23A48" }}>
            {result === "correct" ? "✓ Correct !" : `✗ La réponse était : ${item.answer}`}
          </p>
        )}
      </div>

      <button className="check" style={styles.actionBtn} onClick={result ? next : check}>
        {result ? "suivant →" : "vérifier"}
      </button>
    </div>
  );
}

const styles = {
  page: { minHeight: "calc(100vh - 64px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "'Inter', sans-serif", padding: "24px", gap: "28px" },
  topRow: { width: "420px", maxWidth: "100%", display: "flex", justifyContent: "space-between", alignItems: "baseline" },
  eyebrow: { color: "#8B93A8", fontSize: "11px", letterSpacing: "0.14em", fontWeight: 600 },
  counter: { color: "#8B93A8", fontSize: "13px", fontVariantNumeric: "tabular-nums" },
  card: { position: "relative", width: "420px", maxWidth: "100%", background: "#F1EAD6", border: "1px dashed #C9BFA0", borderRadius: "6px", padding: "36px 32px 28px", textAlign: "center", boxShadow: "0 18px 40px rgba(0,0,0,0.35)", display: "flex", flexDirection: "column", alignItems: "center", gap: "18px" },
  hole: { position: "absolute", top: "16px", left: "16px", width: "10px", height: "10px", borderRadius: "50%", background: "#1C2536", opacity: 0.15 },
  tag: { fontSize: "11px", letterSpacing: "0.08em", color: "#B23A48", fontWeight: 600, textTransform: "uppercase" },
  sentence: { fontFamily: "'Fraunces', serif", fontSize: "26px", fontWeight: 400, color: "#22262E", margin: 0, lineHeight: 1.6 },
  input: { fontFamily: "'Fraunces', serif", fontSize: "24px", width: "130px", textAlign: "center", background: "transparent", border: "none", borderBottom: "2px solid #B23A48", color: "#22262E", padding: "0 4px 2px" },
  translationLine: { fontSize: "14px", color: "#8B8467", fontStyle: "italic", margin: 0, borderTop: "1px dashed #C9BFA0", paddingTop: "16px", width: "100%" },
  boldWord: { color: "#B23A48", fontWeight: 700, fontStyle: "normal" },
  feedback: { fontSize: "14px", fontWeight: 600, margin: 0 },
  actionBtn: { background: "#B23A48", border: "none", color: "#F1EAD6", fontSize: "13px", fontWeight: 600, padding: "8px 18px", borderRadius: "4px", cursor: "pointer" },
};
