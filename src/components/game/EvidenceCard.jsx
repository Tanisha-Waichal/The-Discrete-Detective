import { motion } from "motion/react";
import { Fingerprint, FileText, KeyRound, Network, ShieldCheck, ScanSearch } from "lucide-react";

const iconMap = {
  LOGIC: Fingerprint, INFERENCE: ShieldCheck, COUNTING: ScanSearch,
  ALGEBRA: Network, CIPHER: KeyRound, GRAPH: Network, TREE: FileText
};

export default function EvidenceCard({ evidence, index = 0, compact = false }) {
  const Icon = iconMap[evidence.kind] || FileText;
  return (
    <motion.article className={`evidence-card ${compact ? "evidence-compact" : ""}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }}>
      <div className="evidence-icon"><Icon size={20} /></div>
      <div className="evidence-copy">
        <div className="evidence-meta"><span>{evidence.kind || "EVIDENCE"}</span><span className="evidence-dot" /></div>
        <h3>{evidence.title}</h3>
        <p>{evidence.description}</p>
      </div>
      <div className="evidence-stamp"><ShieldCheck size={16} /><span>VERIFIED</span></div>
    </motion.article>
  );
}
