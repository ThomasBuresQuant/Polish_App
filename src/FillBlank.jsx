import React, { useState } from "react";
import { FILL_BLANKS } from "./fillBlanks";

function normalize(str) {
  return str.trim().toLowerCase();
}

export default function FillBlank() {
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);

  const item = FILL_BLANKS[index];
  const [before, after] = item.sentence.split("___");

  const check = () => {
    setResult(normalize(input) === normalize(item.answer) ? "correct" : "wrong");
  };

  const next = () => {
    setInput("");
    setResult(null);
    setIndex((i) => (i + 1) % FILL_BLANKS.length);
  };

  return (
    <div style={styles.page}>
      <p style={{ color: "#8B93A8" }}>{item.theme} · {index + 1}/{FILL_BLANKS.length}</p>
      <p style={styles.sentence}>
        {before}
        <input
          style={styles.input}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && (result ? next() : check())}
          disabled={result === "correct"}
        />
        {after}
      </p>
      {result && (
        <p style={{ color: result === "correct" ? "#7C8B6F" : "#B23A48" }}>
          {result === "correct" ? "✓ Correct !" : `✗ Réponse : ${item.answer}`}
          {" — "}{item.translation}
        </p>
      )}
      <button onClick={result ? next : check}>{result ? "Suivant" : "Vérifier"}</button>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#1C2536", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "sans-serif", gap: 16, padding: 24 },
  sentence: { color: "#F1EAD6", fontSize: 22, textAlign: "center" },
  input: { fontSize: 22, width: 120, textAlign: "center", background: "transparent", borderBottom: "2px solid #B23A48", color: "#F1EAD6", border: "none" },
};
