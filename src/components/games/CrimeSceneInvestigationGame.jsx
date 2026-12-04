// src/components/games/CrimeSceneInvestigationGame.jsx
import { useState } from "react";
import { Search, Flashlight, CheckCircle2, AlertTriangle, HelpCircle, Eye, Sparkles, Crosshair } from "lucide-react";
import { Button } from "@mui/material";
import DiscreteMathLedger from "../game/DiscreteMathLedger";

export default function CrimeSceneInvestigationGame({ challenge, onSolve, isSolved }) {
  const hotspots = challenge.hotspots || [];
  const sceneTheme = challenge.sceneTheme || "default-scene";

  const [activeTool, setActiveTool] = useState("magnifier"); // "magnifier" | "uv_light" | "fingerprint"
  const [analyzedHotspots, setAnalyzedHotspots] = useState(() => (isSolved ? hotspots.map((h) => h.id) : []));
  const [selectedHotspot, setSelectedHotspot] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const tools = [
    { id: "magnifier", label: "Forensic Magnifier", icon: "🔍", desc: "Inspect micro-scratches, cut marks & fibers" },
    { id: "uv_light", label: "UV Blacklight", icon: "🔦", desc: "Reveal fluorescent ink, stains & invisible traces" },
    { id: "fingerprint", label: "Fingerprint Duster", icon: "🖐️", desc: "Lift latent fingerprints from surfaces" }
  ];

  const handleHotspotClick = (spot) => {
    if (isSolved) {
      setSelectedHotspot(spot);
      return;
    }
    setFeedback(null);

    // Check if correct forensic tool was equipped
    if (spot.requiredTool && spot.requiredTool !== activeTool) {
      const requiredToolObj = tools.find((t) => t.id === spot.requiredTool);
      setFeedback({
        type: "incorrect",
        message: `Forensic mismatch: ${spot.name} requires ${requiredToolObj?.label} (${requiredToolObj?.icon}) to reveal traces properly.`
      });
      return;
    }

    if (!analyzedHotspots.includes(spot.id)) {
      const updated = [...analyzedHotspots, spot.id];
      setAnalyzedHotspots(updated);
      setSelectedHotspot(spot);

      if (updated.length >= hotspots.length) {
        setFeedback({
          type: "correct",
          message: "Crime Scene Fully Documented! All forensic traces successfully examined and evidence secured."
        });
        onSolve(true);
      } else {
        setFeedback({
          type: "info",
          message: `Forensic trace discovered at ${spot.name}! (${updated.length}/${hotspots.length} analyzed)`
        });
      }
    } else {
      setSelectedHotspot(spot);
    }
  };

  const handleAutoSolve = () => {
    setAnalyzedHotspots(hotspots.map((h) => h.id));
    setFeedback({
      type: "correct",
      message: "Bipartite Forensic Matching Applied: All crime scene locations verified."
    });
    onSolve(true);
  };

  const proofData = {
    graphNodes: hotspots.map((h) => h.name),
    graphEdges: hotspots.map((h) => `${h.name} -- ${h.requiredTool || "magnifier"}`)
  };

  return (
    <div className={`mini-game-container crime-scene-game scene-${sceneTheme}`}>
      {/* Instructions */}
      <div className="mini-game-instruction">
        <Search size={22} className="mini-game-icon" />
        <div>
          <strong>{challenge.title}</strong>
          <p>{challenge.instruction || "Equip the appropriate forensic tool, inspect interactive hotspots across the crime scene, and document forensic traces."}</p>
        </div>
      </div>

      {/* Forensic Tool Selector Bar */}
      <div className="forensic-tools-bar">
        <span className="tools-bar-label">EQUIP FORENSIC TOOL:</span>
        <div className="tools-button-group">
          {tools.map((tool) => {
            const isEquipped = activeTool === tool.id;
            return (
              <button
                key={tool.id}
                type="button"
                className={`forensic-tool-btn ${isEquipped ? "equipped" : ""}`}
                onClick={() => {
                  setActiveTool(tool.id);
                  setFeedback(null);
                }}
              >
                <span className="tool-icon">{tool.icon}</span>
                <div className="tool-btn-copy">
                  <strong>{tool.label}</strong>
                  <span>{tool.desc}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Crime Scene Canvas */}
      <div className={`crime-scene-canvas ${activeTool === "uv_light" ? "uv-active" : ""}`}>
        {/* Background Visual Grid */}
        <div className="scene-ambient-backdrop">
          <div className="scene-ambient-badge">
            <Eye size={14} /> SCENE EXPLORATION: {hotspots.length} FORENSIC REGIONS
          </div>
          <span className="tool-equipped-status">
            Equipped: <strong>{tools.find((t) => t.id === activeTool)?.label}</strong>
          </span>
        </div>

        {/* Hotspots */}
        {hotspots.map((spot) => {
          const isAnalyzed = analyzedHotspots.includes(spot.id);
          const isSelected = selectedHotspot?.id === spot.id;

          return (
            <button
              key={spot.id}
              type="button"
              className={`scene-hotspot-pin ${isAnalyzed ? "analyzed" : "unexamined"} ${isSelected ? "selected" : ""}`}
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              onClick={() => handleHotspotClick(spot)}
              title={`${spot.name} (${isAnalyzed ? "Analyzed" : "Click to Inspect"})`}
            >
              <span className="pin-pulse" />
              <span className="pin-marker">
                {isAnalyzed ? (
                  "✓"
                ) : (
                  <Crosshair size={18} />
                )}
              </span>
              <span className="pin-label">{spot.name}</span>
            </button>
          );
        })}
      </div>

      {/* Hotspot Inspection Details Card */}
      {selectedHotspot && (
        <div className="hotspot-inspect-card">
          <div className="hotspot-card-header">
            <h4>🔬 Forensic Log: {selectedHotspot.name}</h4>
            <span className="hotspot-tool-used">
              Analyzed using: {tools.find((t) => t.id === selectedHotspot.requiredTool)?.label || "Magnifier"}
            </span>
          </div>
          <p className="hotspot-trace-text">{selectedHotspot.forensicFinding || selectedHotspot.description}</p>
          {selectedHotspot.clueUnlocked && (
            <div className="hotspot-clue-pill">
              <Sparkles size={14} />
              <span>Clue Unlocked: {selectedHotspot.clueUnlocked}</span>
            </div>
          )}
        </div>
      )}

      {/* Action Bar */}
      <div className="game-action-bar">
        <span className="status-hint">
          Examined {analyzedHotspots.length} of {hotspots.length} crime scene locations.
        </span>

        <div className="button-row">
          {!isSolved && (
            <>
              <Button
                variant="outlined"
                size="small"
                color="inherit"
                startIcon={<HelpCircle size={14} />}
                onClick={handleAutoSolve}
              >
                Auto-Analyze (Forensic Bipartite)
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div className={`game-feedback ${feedback.type}`}>
          {feedback.type === "correct" ? (
            <CheckCircle2 size={22} />
          ) : feedback.type === "info" ? (
            <Flashlight size={22} />
          ) : (
            <AlertTriangle size={22} />
          )}
          <div>
            <strong>
              {feedback.type === "correct"
                ? "Scene Fully Examined!"
                : feedback.type === "info"
                ? "Forensic Trace Logged"
                : "Tool Ineffective"}
            </strong>
            <p>{feedback.message}</p>
          </div>
        </div>
      )}

      {/* Discrete Math Ledger */}
      <DiscreteMathLedger
        mathConcept="Bipartite Graphs & Relation Mapping — Locations × Forensic Tools"
        formula="G = (V_loc ∪ V_tools, E)  where  (u, v) ∈ E ⟺ Tool Matches Trace"
        explanation="Crime scene examination models a bipartite relation between the set of physical scene locations V_loc and forensic detection operators V_tools. Complete scene triage requires establishing a valid edge covering all critical forensic vertices."
        proofData={proofData}
      />
    </div>
  );
}
