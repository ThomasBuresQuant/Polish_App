import { newCardState } from "./fsrs";

const RAW_CARDS = [
  { pl: "dziękuję", fr: "merci", example: "Dziękuję bardzo za pomoc.", exampleFr: "Merci beaucoup pour l'aide.", tag: "interjection" },
  { pl: "okno", fr: "la fenêtre", example: "Okno jest otwarte.", exampleFr: "La fenêtre est ouverte.", tag: "nom, neutre" },
  { pl: "iść", fr: "aller (à pied)", example: "Idę do sklepu.", exampleFr: "Je vais au magasin.", tag: "verbe, imperfectif" },
  { pl: "czerwony", fr: "rouge", example: "To jest czerwony samochód.", exampleFr: "C'est une voiture rouge.", tag: "adjectif" },
];

export function loadCards() {
  const saved = localStorage.getItem("polish-cards");
  if (saved) return JSON.parse(saved);
  return RAW_CARDS.map((c) => ({ ...c, fsrsState: newCardState() }));
}

export function saveCards(cards) {
  localStorage.setItem("polish-cards", JSON.stringify(cards));
}
