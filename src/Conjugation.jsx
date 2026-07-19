import React, { useState } from "react";
import { VERBS } from "./conjugation";
import { recordCorrectAnswer } from "./gamification";

function normalize(str) {
  return str.trim().toLowerCase();
}

export default function Conjugation() {
  const verb = VERBS[0];
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [showTable, setShowTable] = useState(false);

  const item = verb.forms[index];

  const check = () => {
    const isCorrect = normalize(input) === normalize(item.form);
    setResult(isCorrect ? "correct" : "wrong");
    if (isCorrect) recordCorrectAnswer();
  };

  const next = () => {
    setInput("");
    setResult(null);
    setIndex((i) => (i + 1) % verb.forms.length);
  };

  return (
    <div style={styles.page}>
      <style>{`
        button.check:hover { background: #9c3241; }
        .conj-input:focus { outline: none; border-bottom-color: #22262E; }
      `}</style>

      <div style={styles.topRow}>
        <span style={styles.eyebrow}>NAUKA POLSKIEGO</span>
        <span style={styles.counter}>{index + 1} / {verb.forms.length}</span>
      </div>

      <div style={styles.card}>
        <div style={styles.hole} />
        <span style={styles.tag}>{verb.tense}</span>

        <div style={styles.verbRow}>
          <h1 style={styles.verb}>{verb.infinitive}</h1>
          <span
            style={styles.infoIcon}
            onMouseEnter={() => setShowTable(true)}
            onMouseLeave={() => setShowTable(false)}
          >
            ?
            {showTable && (
              <div style={styles.tooltip}>
                <p style={styles.tooltipTitle}>{verb.infinitive}</p>
                <table style={styles.table}>
                  <tbody>
                    {verb.forms.map((f) => (
                      <tr key={f.pronoun}>
                        <td style={styles.tdPronoun}>{f.pronoun}</td>
                        <td style={styles.tdForm}>{f.form}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </span>
        </div>
        <p style={styles.verbFr}>{verb.translation}</p>

        <p style={styles.row}>
          <span style={styles.pronoun}>{item.pronoun}</span>
          <input
            className="conj-input"
            style={styles.input}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (result ? next() : check())}
            disabled={result === "correct"}
            autoFocus
          />
        </p>

        {result && (
          <p style={{ ...styles.feedback, color: result === "correct" ? "#7C8B6F" : "#B23A48" }}>
            {result === "correct" ? "✓ Correct !" : `✗ La réponse était : ${item.form}`}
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
  card: { position: "relative", width: "420px", maxWidth: "100%", background: "#F1EAD6", border: "1px dashed #C9BFA0", borderRadius: "6px", padding: "36px 32px 28px", textAlign: "center", boxShadow: "0 18px 40px rgba(0,0,0,0.35)", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" },
  hole: { position: "absolute", top: "16px", left: "16px", width: "10px", height: "10px", borderRadius: "50%", background: "#1C2536", opacity: 0.15 },
  tag: { fontSize: "11px", letterSpacing: "0.08em", color: "#B23A48", fontWeight: 600, textTransform: "uppercase" },
  verbRow: { display: "flex", alignItems: "center", gap: "10px" },
  verb: { fontFamily: "'Fraunces', serif", fontSize: "34px", fontWeight: 600, color: "#22262E", margin: 0 },
  infoIcon: {
    position: "relative",
    width: "18px",
    height: "18px",
    borderRadius: "50%",
    border: "1px solid #9A9280",
    color: "#9A9280",
    fontSize: "11px",
    fontWeight: 600,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "help",
  },
  tooltip: {
    position: "absolute",
    top: "24px",
    left: "50%",
    transform: "translateX(-50%)",
    background: "#22262E",
    color: "#F1EAD6",
    borderRadius: "6px",
    padding: "12px 16px",
    boxShadow: "0 12px 30px rgba(0,0,0,0.4)",
    zIndex: 10,
    minWidth: "180px",
  },
  tooltipTitle: { fontFamily: "'Fraunces', serif", fontSize: "15px", margin: "0 0 8px 0", textAlign: "center" },
  table: { borderCollapse: "collapse", width: "100%" },
  tdPronoun: { color: "#8B93A8", fontSize: "13px", padding: "3px 8px 3px 0", textAlign: "left" },
  tdForm: { fontWeight: 600, fontSize: "13px", padding: "3px 0", textAlign: "left" },
  verbFr: { fontSize: "13px", color: "#8B8467", fontStyle: "italic", margin: "0 0 10px 0" },
  row: { display: "flex", alignItems: "baseline", gap: "12px", fontSize: "24px", margin: 0, borderTop: "1px dashed #C9BFA0", paddingTop: "22px" },
  pronoun: { fontFamily: "'Fraunces', serif", color: "#22262E" },
  input: { fontFamily: "'Fraunces', serif", fontSize: "24px", width: "150px", textAlign: "center", background: "transparent", border: "none", borderBottom: "2px solid #B23A48", color: "#22262E", padding: "0 4px 2px" },
  feedback: { fontSize: "14px", fontWeight: 600, margin: 0 },
  actionBtn: { background: "#B23A48", border: "none", color: "#F1EAD6", fontSize: "13px", fontWeight: 600, padding: "8px 18px", borderRadius: "4px", cursor: "pointer" },
};
