import React, { useState } from "react";

const CARDS = [
  {
    pl: "dziękuję",
    fr: "merci",
    example: "Dziękuję bardzo za pomoc.",
    exampleFr: "Merci beaucoup pour l'aide.",
    tag: "interjection",
  },
  {
    pl: "okno",
    fr: "la fenêtre",
    example: "Okno jest otwarte.",
    exampleFr: "La fenêtre est ouverte.",
    tag: "nom, neutre",
  },
  {
    pl: "iść",
    fr: "aller (à pied)",
    example: "Idę do sklepu.",
    exampleFr: "Je vais au magasin.",
    tag: "verbe, imperfectif",
  },
  {
    pl: "czerwony",
    fr: "rouge",
    example: "To jest czerwony samochód.",
    exampleFr: "C'est une voiture rouge.",
    tag: "adjectif",
  },
];

export default function FlashcardDemo() {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const card = CARDS[index];

  const next = () => {
    setFlipped(false);
    setIndex((i) => (i + 1) % CARDS.length);
  };

  const prev = () => {
    setFlipped(false);
    setIndex((i) => (i - 1 + CARDS.length) % CARDS.length);
  };

  return (
    <div style={styles.page}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600&family=Inter:wght@400;500;600&display=swap');
        * { box-sizing: border-box; }
        .card-inner {
          transition: transform 0.5s cubic-bezier(.4,.2,.2,1);
          transform-style: preserve-3d;
        }
        .flipped .card-inner { transform: rotateY(180deg); }
        .face { backface-visibility: hidden; }
        .back { transform: rotateY(180deg); }
        button.nav:hover { opacity: 0.7; }
        button.flip:hover { background: #9c3241; }
      `}</style>

      <div style={styles.topRow}>
        <span style={styles.eyebrow}>NAUKA POLSKIEGO</span>
        <span style={styles.counter}>{index + 1} / {CARDS.length}</span>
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
        <button className="nav" style={styles.navBtn} onClick={prev}>← précédent</button>
        <button
          className="flip"
          style={styles.flipBtn}
          onClick={(e) => { e.stopPropagation(); setFlipped((f) => !f); }}
        >
          retourner
        </button>
        <button className="nav" style={styles.navBtn} onClick={next}>suivant →</button>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#1C2536", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "'Inter', sans-serif", padding: "24px", gap: "28px" },
  topRow: { width: "320px", display: "flex", justifyContent: "space-between", alignItems: "baseline" },
  eyebrow: { color: "#8B93A8", fontSize: "11px", letterSpacing: "0.14em", fontWeight: 600 },
  counter: { color: "#8B93A8", fontSize: "13px", fontVariantNumeric: "tabular-nums" },
  cardWrap: { width: "320px", height: "420px", perspective: "1200px", cursor: "pointer" },
  cardInner: { position: "relative", width: "100%", height: "100%" },
  face: { position: "absolute", inset: 0, borderRadius: "6px", padding: "28px", display: "flex", flexDirection: "column", boxShadow: "0 18px 40px rgba(0,0,0,0.35)" },
  front: { background: "#F1EAD6", border: "1px dashed #C9BFA0", justifyContent: "center", alignItems: "center", textAlign: "center" },
  back: { background: "#F1EAD6", border: "1px dashed #C9BFA0" },
  hole: { position: "absolute", top: "16px", left: "16px", width: "10px", height: "10px", borderRadius: "50%", background: "#1C2536", opacity: 0.15 },
  tag: { fontFamily: "'Inter', sans-serif", fontSize: "11px", letterSpacing: "0.08em", color: "#B23A48", fontWeight: 600, textTransform: "uppercase", marginBottom: "18px" },
  word: { fontFamily: "'Fraunces', serif", fontSize: "42px", fontWeight: 600, color: "#22262E", margin: 0 },
  hint: { marginTop: "22px", fontSize: "12px", color: "#9A9280" },
  translation: { fontFamily: "'Fraunces', serif", fontSize: "30px", fontWeight: 600, color: "#B23A48", marginTop: "34px", marginBottom: "20px" },
  exampleBox: { borderTop: "1px dashed #C9BFA0", paddingTop: "18px", marginTop: "auto" },
  examplePl: { fontSize: "15px", color: "#22262E", margin: "0 0 6px 0" },
  exampleFr: { fontSize: "13px", color: "#8B8467", fontStyle: "italic", margin: 0 },
  controls: { display: "flex", gap: "14px" },
  navBtn: { background: "none", border: "none", color: "#8B93A8", fontSize: "13px", cursor: "pointer", padding: "8px 4px" },
  flipBtn: { background: "#B23A48", border: "none", color: "#F1EAD6", fontSize: "13px", fontWeight: 600, padding: "8px 18px", borderRadius: "4px", cursor: "pointer" },
};
