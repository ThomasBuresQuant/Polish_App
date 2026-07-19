import React, { useState, useEffect } from "react";
import { loadCards, saveCards } from "./cards";
import { reviewCard, Rating } from "./fsrs";

export default function Flashcards() {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => { setCards(loadCards()); }, []);

  const now = new Date();
  const dueCards = cards.filter((c) => new Date(c.fsrsState.due) <= now);
  const current = dueCards[0];

  const rate = (rating) => {
    const idx = cards.indexOf(current);
    const updated = [...cards];
    updated[idx] = { ...current, fsrsState: reviewCard(current.fsrsState, rating) };
    setCards(updated);
    saveCards(updated);
    setFlipped(false);
  };

  if (!current) {
    return <div style={styles.page}><p style={{ color: "#F1EAD6" }}>Aucune carte à réviser pour l'instant 🎉</p></div>;
  }

  return (
    <div style={styles.page}>
      <p style={{ color: "#8B93A8" }}>{dueCards.length} carte(s) à réviser</p>
      <div style={styles.card} onClick={() => setFlipped(!flipped)}>
        <h1 style={styles.word}>{flipped ? current.fr : current.pl}</h1>
        {flipped && <p style={{ color: "#8B8467" }}>{current.example} — {current.exampleFr}</p>}
      </div>
      {flipped && (
        <div style={styles.buttons}>
          <button onClick={() => rate(Rating.Again)}>Again</button>
          <button onClick={() => rate(Rating.Hard)}>Hard</button>
          <button onClick={() => rate(Rating.Good)}>Good</button>
          <button onClick={() => rate(Rating.Easy)}>Easy</button>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#1C2536", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "sans-serif", gap: 20 },
  card: { background: "#F1EAD6", padding: 40, borderRadius: 8, cursor: "pointer", minWidth: 280, textAlign: "center" },
  word: { fontSize: 32, margin: 0 },
  buttons: { display: "flex", gap: 10 },
};
