// src/components/game/ProgressPanel.jsx
import { Target, Zap, Clock3, ShieldCheck } from "lucide-react";

export default function ProgressPanel({ game, totalChallenges = 7 }) {
  const progress = Math.min(100, Math.round((game.completedChallenges.length / totalChallenges) * 100));
  const stats = [
    { label: "CASE PROGRESS", value: `${progress}%`, icon: Target, color: "cyan" },
    { label: "TOTAL SCORE", value: game.score.toLocaleString(), icon: Zap, color: "gold" },
    { label: "HINTS USED", value: String(game.hintsUsed), icon: Clock3, color: "purple" },
    { label: "CLUES FOUND", value: String(game.collectedEvidence.length), icon: ShieldCheck, color: "green" }
  ];
  return (
    <div className="stat-grid">
      {stats.map(({ label, value, icon: Icon, color }) => (
        <div className="stat-card" key={label}>
          <div className={`stat-icon ${color}`}><Icon size={18} /></div>
          <div><span>{label}</span><strong>{value}</strong></div>
        </div>
      ))}
    </div>
  );
}
