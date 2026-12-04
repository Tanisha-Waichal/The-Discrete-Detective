// src/components/game/DiscreteMathLedger.jsx
import { useState } from "react";
import { BookOpen, ChevronDown, ChevronUp, Network, Variable, Binary, GitFork, Hash, Check } from "lucide-react";

export default function DiscreteMathLedger({ mathConcept, formula, explanation, proofData }) {
  const [isOpen, setIsOpen] = useState(false);

  if (!mathConcept) return null;

  const getConceptIcon = (concept) => {
    const c = (concept || "").toLowerCase();
    if (c.includes("graph")) return <Network size={16} className="math-icon-green" />;
    if (c.includes("logic") || c.includes("proposition")) return <Variable size={16} className="math-icon-cyan" />;
    if (c.includes("set")) return <GitFork size={16} className="math-icon-gold" />;
    if (c.includes("combinatorics") || c.includes("permutation")) return <Hash size={16} className="math-icon-purple" />;
    return <Binary size={16} className="math-icon-blue" />;
  };

  return (
    <div className={`math-ledger-accordion ${isOpen ? "open" : ""}`}>
      <button
        type="button"
        className="math-ledger-toggle"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
      >
        <div className="math-toggle-left">
          <BookOpen size={17} className="math-book-icon" />
          <span className="math-tag">DISCRETE MATHEMATICS LEDGER</span>
          <span className="math-concept-pill">
            {getConceptIcon(mathConcept)}
            {mathConcept}
          </span>
        </div>

        <div className="math-toggle-right">
          <span className="math-formula-preview">{formula || "Formal Logic Proof"}</span>
          {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
      </button>

      {isOpen && (
        <div className="math-ledger-body">
          {/* Formula Display Box */}
          <div className="math-formula-hero">
            <span className="math-box-label">FORMAL MATHEMATICAL DEFINITION</span>
            <code className="math-code-display">{formula}</code>
          </div>

          {/* Academic & Forensic Explanation */}
          <div className="math-explanation-section">
            <h4>Forensic Application of Mathematical Logic</h4>
            <p>{explanation}</p>
          </div>

          {/* Dynamic Proof Data / Truth Table / Set Breakdown */}
          {proofData && (
            <div className="math-proof-table-container">
              <span className="math-box-label">LOGICAL EVALUATION & PROOF LEDGER</span>

              {/* Set Theory Display */}
              {proofData.sets && (
                <div className="math-sets-grid">
                  {Object.entries(proofData.sets).map(([name, items]) => (
                    <div key={name} className="math-set-card">
                      <strong>{name} = </strong>
                      <span>{"{" + (Array.isArray(items) ? items.join(", ") : String(items)) + "}"}</span>
                    </div>
                  ))}
                  {proofData.setOperation && (
                    <div className="math-set-result">
                      <strong>Result ({proofData.setOperation}): </strong>
                      <code>{"{" + (proofData.setResult || []).join(", ") + "}"}</code>
                    </div>
                  )}
                </div>
              )}

              {/* Truth Table / Logic Refutation Display */}
              {proofData.truthTable && (
                <table className="math-truth-table">
                  <thead>
                    <tr>
                      {proofData.truthTable.headers.map((h, i) => (
                        <th key={i}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {proofData.truthTable.rows.map((row, rIdx) => (
                      <tr key={rIdx} className={row.highlight ? "highlight-row" : ""}>
                        {row.values.map((v, cIdx) => (
                          <td key={cIdx}>{v === true ? "T" : v === false ? "F" : String(v)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {/* Graph / Node Connectivity Display */}
              {proofData.graphNodes && (
                <div className="math-graph-summary">
                  <span className="graph-meta">Vertices |V| = {proofData.graphNodes.length}</span>
                  <span className="graph-meta">Edges |E| = {proofData.graphEdges?.length || 0}</span>
                  {proofData.pathFound && (
                    <div className="graph-path-line">
                      <strong>Valid Euler/Hamiltonian Path: </strong>
                      <code>{proofData.pathFound.join(" ➔ ")}</code>
                    </div>
                  )}
                </div>
              )}

              {/* Combinatorics Calculation */}
              {proofData.combinatorics && (
                <div className="math-comb-box">
                  <div className="comb-formula-line">
                    <span>{proofData.combinatorics.notation}</span> = <strong>{proofData.combinatorics.value}</strong>
                  </div>
                  <span className="comb-desc">{proofData.combinatorics.description}</span>
                </div>
              )}
            </div>
          )}

          <div className="math-ledger-footer">
            <Check size={14} color="#10b981" />
            <span>Formally verified according to Discrete Mathematics logic specifications.</span>
          </div>
        </div>
      )}
    </div>
  );
}
