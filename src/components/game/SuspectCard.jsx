import { motion } from "motion/react";
import { UserRound, ChevronRight, Fingerprint } from "lucide-react";

export default function SuspectCard({ suspect, eliminated = false, onSelect }) {
  return (
    <motion.button className={`suspect-card ${eliminated ? "suspect-eliminated" : ""}`} onClick={() => onSelect?.(suspect)} whileHover={{ y: -3 }} whileTap={{ scale: 0.99 }}>
      <div className="suspect-card-top"><span className="eyebrow">PERSON OF INTEREST</span><Fingerprint size={18} /></div>
      <div className="suspect-avatar" style={{ "--suspect-color": suspect.color }}><span>{suspect.initials || <UserRound />}</span></div>
      <h3>{suspect.name}</h3>
      <p className="suspect-role">{suspect.role}</p>
      <div className="suspect-divider" />
      <span className="suspect-label">POSSIBLE MOTIVE</span>
      <p className="suspect-motive">{suspect.motive}</p>
      {eliminated && <span className="eliminated-tag">ELIMINATED</span>}
      <div className="suspect-card-bottom"><span>OPEN DOSSIER</span><ChevronRight size={15} /></div>
    </motion.button>
  );
}
