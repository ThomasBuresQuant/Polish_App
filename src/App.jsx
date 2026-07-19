import React, { useState } from "react";
import Flashcards from "./Flashcards";
import FillBlank from "./FillBlank";
// Extension explicite : sur un système de fichiers insensible à la casse,
// "./Conjugation" (.js d'abord) résoudrait vers conjugation.js, le fichier de données.
import Conjugation from "./Conjugation.jsx";
import Progress from "./Progress.jsx";

export default function App() {
  const [mode, setMode] = useState(
    () => localStorage.getItem("polish-app-mode") || "flashcards"
  );

  const changeMode = (newMode) => {
    setMode(newMode);
    localStorage.setItem("polish-app-mode", newMode);
  };

  return (
    <div style={styles.wrapper}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600&family=Inter:wght@400;500;600&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; }
      `}</style>

      <div style={styles.menuBar}>
        <label style={styles.label}>MODE D'EXERCICE</label>
        <select
          style={styles.select}
          value={mode}
          onChange={(e) => changeMode(e.target.value)}
        >
          <option value="flashcards">Flashcards</option>
          <option value="fillblank">Phrases à trou</option>
          <option value="conjugation">Conjugaison</option>
          <option value="progress">Progression</option>
        </select>
      </div>

      {mode === "flashcards" && <Flashcards />}
      {mode === "fillblank" && <FillBlank />}
      {mode === "conjugation" && <Conjugation />}
      {mode === "progress" && <Progress />}
    </div>
  );
}

const styles = {
  wrapper: { minHeight: "100vh", background: "#1C2536", fontFamily: "'Inter', sans-serif" },
  menuBar: { display: "flex", alignItems: "center", gap: "12px", padding: "16px 24px", borderBottom: "1px solid #2E3A50" },
  label: { color: "#8B93A8", fontSize: "11px", letterSpacing: "0.14em", fontWeight: 600 },
  select: { background: "#F1EAD6", color: "#22262E", border: "none", borderRadius: "4px", padding: "6px 10px", fontSize: "14px", cursor: "pointer", fontFamily: "'Inter', sans-serif" },
};
