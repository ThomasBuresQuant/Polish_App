import { fsrs, createEmptyCard, Rating } from "ts-fsrs";

export const scheduler = fsrs();

export function newCardState() {
  return createEmptyCard(new Date());
}

export function reviewCard(fsrsState, rating) {
  const now = new Date();
  const result = scheduler.repeat(fsrsState, now);
  return result[rating].card;
}

export { Rating };
