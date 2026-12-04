import { useState } from "react";
import { Lightbulb, Eye, EyeOff } from "lucide-react";

export default function HintPanel({ hint, onUseHint }) {
  const [visible, setVisible] = useState(false);
  const reveal = () => {
    if (!visible) onUseHint?.();
    setVisible((value) => !value);
  };
  return (
    <div className={`hint-panel ${visible ? "hint-visible" : ""}`}>
      <div className="hint-icon"><Lightbulb size={18} /></div>
      <div className="hint-copy"><strong>Need a lead?</strong><p>{visible ? hint : "A small nudge can help you see the pattern."}</p></div>
      <button className="text-button" onClick={reveal}>{visible ? <EyeOff size={15} /> : <Eye size={15} />}{visible ? "Hide hint" : "Reveal hint"}</button>
    </div>
  );
}
