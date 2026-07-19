import React, { useState, useEffect } from "react";
import { loadCards, saveCards } from "./cards";
import { reviewCard, Rating } from "./fsrs";
import { recordCorrectAnswer } from "./gamification";

const RATINGS = [
  { rating: Rating.Again, label: "encore", color: "#B23A48" },
  { rating: Rating.Hard, label: "difficile", color: "#C08552" },
  { rating: Rating.Good, label: "bien", color: "#7C8B6F" },
  { rating: Rating.Easy, label: "facile", color: "#5E7F8B" },
];

export default function Flashcards() {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => { setCards(loadCards()); }, []);

  const now = new Date();
  const dueCards = cards.filter((c) => new Date(c.fsrsState.due) <= now);
  const card = dueCards[0];

  const rate = (rating) => {
    const idx = cards.indexOf(card);
    const updated = [...cards];
    updated[idx] = { ...card, fsrsState: reviewCard(card.fsrsState, rating) };
    setCards(updated);
    saveCards(updated);
    if (rating === Rating.Good || rating === Rating.Easy) recordCorrectAnswer();
    setFlipped(false);
  };

  if (!card) {
    return (
      <div style={styles.page}>
        <div style={styles.doneCard}>
          <div style={styles.hole} />
          <p style={styles.doneText}>Aucune carte à réviser 🎉</p>
          <p style={styles.doneSub}>Reviens plus tard, le planning s'en occupe.</p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <style>{`
        .card-inner {
          transition: transform 0.5s cubic-bezier(.4,.2,.2,1);
          transform-style: preserve-3d;
        }
        .flipped .card-inner { transform: rotateY(180deg); }
        .face { backface-visibility: hidden; }
        .back { transform: rotateY(180deg); }
        button.flip:hover { background: #9c3241; }
        button.rate:hover { filter: brightness(1.12); }
      `}</style>

      <div style={styles.topRow}>
        <span style={styles.eyebrow}>NAUKA POLSKIEGO</span>
        <span style={styles.counter}>{dueCards.length} à réviser</span>
      </div>

      <div
        style={styles.cardWrap}
        className={flipped ? "flipped" : ""}
        onClick={() => setFlipped((f) => !f)}
      >
        <div className="card-inner" style={styles.cardInner}>
          <div className="face" style={{ ...styles.face, ...styles.front }}>
            <div style={styles.hole} />
            <span style={styles.tag}>{card.tag}</span>
            <h1 style={styles.word}>{card.pl}</h1>
            <p style={styles.hint}>clique pour voir la traduction</p>
          </div>

          <div className="face back" style={{ ...styles.face, ...styles.back }}>
            <div style={styles.hole} />
            <h2 style={styles.translation}>{card.fr}</h2>
            <div style={styles.exampleBox}>
              <p style={styles.examplePl}>{card.example}</p>
              <p style={styles.exampleFr}>{card.exampleFr}</p>
            </div>
          </div>
        </div>
      </div>

      <div style={styles.controls}>
        {flipped ? (
          RATINGS.map(({ rating, label, color }) => (
            <button
              key={label}
              className="rate"
              style={{ ...styles.rateBtn, background: color }}
              onClick={() => rate(rating)}
            >
              {label}
            </button>
          ))
        ) : (
          <button
            className="flip"
            style={styles.flipBtn}
            onClick={() => setFlipped(true)}
          >
            retourner
          </button>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: "calc(100vh - 64px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "'Inter', sans-serif", padding: "24px", gap: "28px" },
  topRow: { width: "320px", display: "flex", justifyContent: "space-between", alignItems: "baseline" },
  eyebrow: { color: "#8B93A8", fontSize: "11px", letterSpacing: "0.14em", fontWeight: 600 },
  counter: { color: "#8B93A8", fontSize: "13px", fontVariantNumeric: "tabular-nums" },
  cardWrap: { width: "320px", height: "420px", perspective: "1200px", cursor: "pointer" },
  cardInner: { position: "relative", width: "100%", height: "100%" },
  face: { position: "absolute", inset: 0, borderRadius: "6px", padding: "28px", display: "flex", flexDirection: "column", boxShadow: "0 18px 40px rgba(0,0,0,0.35)", background: "#F1EAD6", border: "1px dashed #C9BFA0" },
  front: { justifyContent: "center", alignItems: "center", textAlign: "center" },
  back: {},
  hole: { position: "absolute", top: "16px", left: "16px", width: "10px", height: "10px", borderRadius: "50%", background: "#1C2536", opacity: 0.15 },
  tag: { fontSize: "11px", letterSpacing: "0.08em", color: "#B23A48", fontWeight: 600, textTransform: "uppercase", marginBottom: "18px" },
  word: { fontFamily: "'Fraunces', serif", fontSize: "42px", fontWeight: 600, color: "#22262E", margin: 0 },
  hint: { marginTop: "22px", fontSize: "12px", color: "#9A9280" },
  translation: { fontFamily: "'Fraunces', serif", fontSize: "30px", fontWeight: 600, color: "#B23A48", marginTop: "34px", marginBottom: "20px" },
  exampleBox: { borderTop: "1px dashed #C9BFA0", paddingTop: "18px", marginTop: "auto" },
  examplePl: { fontSize: "15px", color: "#22262E", margin: "0 0 6px 0" },
  exampleFr: { fontSize: "13px", color: "#8B8467", fontStyle: "italic", margin: 0 },
  controls: { display: "flex", gap: "10px" },
  flipBtn: { background: "#B23A48", border: "none", color: "#F1EAD6", fontSize: "13px", fontWeight: 600, padding: "8px 18px", borderRadius: "4px", cursor: "pointer" },
  rateBtn: { border: "none", color: "#F1EAD6", fontSize: "13px", fontWeight: 600, padding: "8px 16px", borderRadius: "4px", cursor: "pointer" },
  doneCard: { position: "relative", background: "#F1EAD6", border: "1px dashed #C9BFA0", borderRadius: "6px", padding: "40px 48px", textAlign: "center", boxShadow: "0 18px 40px rgba(0,0,0,0.35)" },
  doneText: { fontFamily: "'Fraunces', serif", fontSize: "22px", fontWeight: 600, color: "#22262E", margin: "0 0 8px 0" },
  doneSub: { fontSize: "13px", color: "#8B8467", margin: 0 },
};
