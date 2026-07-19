import React from "react";
import { getProgress, getStreak, getUnlockedBadges, BADGES } from "./gamification";

export default function Progress() {
  const { points } = getProgress();
  const streak = getStreak();
  const unlocked = getUnlockedBadges().map((b) => b.id);

  return (
    <div style={styles.page}>
      <div style={styles.statsRow}>
        <div style={styles.stat}>
          <span style={styles.statValue}>{points}</span>
          <span style={styles.statLabel}>points</span>
        </div>
        <div style={styles.stat}>
          <span style={styles.statValue}>🔥 {streak}</span>
          <span style={styles.statLabel}>jours de suite</span>
        </div>
      </div>

      <h3 style={styles.title}>Badges</h3>
      <div style={styles.grid}>
        {BADGES.map((b) => (
          <div
            key={b.id}
            style={{
              ...styles.badge,
              ...(unlocked.includes(b.id) ? styles.badgeUnlocked : styles.badgeLocked),
            }}
          >
            {b.label}
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: { padding: 32, color: "#F1EAD6" },
  statsRow: { display: "flex", gap: 32, marginBottom: 32 },
  stat: { display: "flex", flexDirection: "column" },
  statValue: { fontSize: 32, fontFamily: "'Fraunces', serif" },
  statLabel: { fontSize: 12, color: "#8B93A8" },
  title: { fontSize: 14, color: "#8B93A8", marginBottom: 12 },
  grid: { display: "flex", flexWrap: "wrap", gap: 10 },
  badge: { padding: "10px 14px", borderRadius: 6, fontSize: 13 },
  badgeUnlocked: { background: "#B23A48", color: "#F1EAD6" },
  badgeLocked: { background: "#2E3A50", color: "#5A6478" },
};
