// src/components/games/HiddenObjectGame.jsx
import { useState, useRef } from "react";
import { CheckCircle2, Search, Sparkles, HelpCircle, Eye } from "lucide-react";
import { Button } from "@mui/material";

export default function HiddenObjectGame({ challenge, onSolve, isSolved }) {
  const [foundItems, setFoundItems] = useState([]);
  const [flashlightPos, setFlashlightPos] = useState({ x: 50, y: 50 });
  const [clickedCoords, setClickedCoords] = useState(null);
  const sceneRef = useRef(null);

  const targets = challenge.targetItems || [];
  const isAllFound = isSolved || (foundItems.length >= targets.length && targets.length > 0);

  const handleItemClick = (item) => {
    if (isSolved || foundItems.includes(item.id)) return;

    const updated = [...foundItems, item.id];
    setFoundItems(updated);
    setClickedCoords({ x: item.x, y: item.y, name: item.name });

    setTimeout(() => {
      setClickedCoords(null);
    }, 1800);

    if (updated.length >= targets.length) {
      onSolve(true);
    }
  };

  const handleMouseMove = (e) => {
    if (!challenge.hasFlashlight || !sceneRef.current) return;
    const rect = sceneRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setFlashlightPos({ x, y });
  };

  const handleRevealAll = () => {
    const allIds = targets.map((t) => t.id);
    setFoundItems(allIds);
    onSolve(true);
  };

  return (
    <div className="mini-game-container hidden-object-game">
      <div className="mini-game-instruction">
        <Search size={20} className="mini-game-icon" />
        <div>
          <strong>{challenge.title}</strong>
          <p>{challenge.description}</p>
        </div>
      </div>

      {/* Target Items Checklist */}
      <div className="target-items-bar">
        <div className="target-bar-label">
          <Eye size={14} />
          <span>ITEMS TO FIND ({foundItems.length}/{targets.length}):</span>
        </div>
        <div className="target-tags-list">
          {targets.map((item) => {
            const isFound = isSolved || foundItems.includes(item.id);
            return (
              <div key={item.id} className={`target-tag ${isFound ? "found" : ""}`}>
                <span className="tag-check">{isFound ? "✓" : "○"}</span>
                <span className="tag-name">{item.name}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Visual Scene Canvas */}
      <div
        ref={sceneRef}
        className={`hidden-object-scene scene-${challenge.sceneTheme || "default"} ${challenge.hasFlashlight ? "has-flashlight" : ""}`}
        onMouseMove={handleMouseMove}
      >
        {/* Flashlight Spotlight Overlay for Haunted Haveli */}
        {challenge.hasFlashlight && !isAllFound && (
          <div
            className="flashlight-overlay"
            style={{
              background: `radial-gradient(circle 120px at ${flashlightPos.x}% ${flashlightPos.y}%, transparent 80%, rgba(5, 7, 15, 0.94) 100%)`
            }}
          />
        )}

        {/* Scene Background Artwork (Indian Theme) */}
        <div className="scene-background-art">
          {challenge.sceneTheme === "royal-bedroom" && (
            <svg viewBox="0 0 800 450" className="scene-svg">
              <rect width="800" height="450" fill="#181324" />
              {/* Arched Rajasthani Jharokha Window */}
              <path d="M 600,80 Q 700,20 800,80 L 800,320 L 600,320 Z" fill="#261b36" stroke="#d7b56d" strokeWidth="2" />
              <line x1="700" y1="50" x2="700" y2="320" stroke="#d7b56d" strokeWidth="1" strokeDasharray="4,4" />
              {/* Royal Four Poster Bed */}
              <rect x="50" y="160" width="380" height="230" rx="10" fill="#2a1d3a" stroke="#d7b56d" strokeWidth="2" />
              <rect x="70" y="240" width="340" height="120" rx="8" fill="#581c87" />
              <polygon points="50,160 240,110 430,160" fill="#3b0764" />
              {/* Persian Rug */}
              <ellipse cx="400" cy="380" rx="260" ry="50" fill="#4c0519" stroke="#f59e0b" strokeWidth="2" strokeDasharray="6,4" />
              {/* Wooden Writing Desk */}
              <rect x="520" y="260" width="220" height="130" rx="6" fill="#451a03" stroke="#b45309" strokeWidth="2" />
              <rect x="540" y="220" width="60" height="40" fill="#78350f" />
              {/* Bedside Lamp */}
              <circle cx="100" cy="180" r="18" fill="#f59e0b" fillOpacity="0.4" />
              <line x1="100" y1="180" x2="100" y2="240" stroke="#d7b56d" strokeWidth="3" />
            </svg>
          )}

          {challenge.sceneTheme === "wada-pandal" && (
            <svg viewBox="0 0 800 450" className="scene-svg">
              <rect width="800" height="450" fill="#1a120b" />
              {/* Wada Carved Wooden Pillars */}
              <rect x="40" y="40" width="45" height="380" fill="#451a03" stroke="#78350f" strokeWidth="2" />
              <rect x="715" y="40" width="45" height="380" fill="#451a03" stroke="#78350f" strokeWidth="2" />
              {/* Marigold Toran / Garlands */}
              <path d="M 40,70 Q 220,130 400,70 Q 580,130 760,70" fill="none" stroke="#f59e0b" strokeWidth="12" strokeDasharray="14,6" />
              <path d="M 40,95 Q 220,155 400,95 Q 580,155 760,95" fill="none" stroke="#ef4444" strokeWidth="8" strokeDasharray="10,6" />
              {/* Central Altar & Makhar */}
              <rect x="250" y="140" width="300" height="250" rx="14" fill="#3b0764" stroke="#ec4899" strokeWidth="3" />
              <polygon points="230,140 400,60 570,140" fill="#581c87" stroke="#fbbf24" strokeWidth="2" />
              {/* Chowrang Wooden Stool */}
              <rect x="310" y="270" width="180" height="90" rx="8" fill="#78350f" stroke="#fbbf24" strokeWidth="2" />
              {/* Low Table for Offerings */}
              <rect x="180" y="320" width="120" height="60" rx="4" fill="#451a03" />
            </svg>
          )}

          {challenge.sceneTheme === "railway-platform" && (
            <svg viewBox="0 0 800 450" className="scene-svg">
              <rect width="800" height="450" fill="#0f172a" />
              {/* Train Track & Yellow Safety Line */}
              <rect x="0" y="360" width="800" height="90" fill="#1e293b" />
              <line x1="0" y1="360" x2="800" y2="360" stroke="#facc15" strokeWidth="8" strokeDasharray="30,15" />
              <line x1="0" y1="410" x2="800" y2="410" stroke="#64748b" strokeWidth="6" />
              {/* Station Pillars & Roof Truss */}
              <rect x="160" y="20" width="24" height="340" fill="#334155" />
              <rect x="620" y="20" width="24" height="340" fill="#334155" />
              {/* Green Platform Bench */}
              <rect x="230" y="240" width="180" height="30" rx="4" fill="#15803d" />
              <rect x="240" y="270" width="160" height="60" fill="#166534" />
              {/* Station Luggage Cart */}
              <rect x="440" y="250" width="170" height="80" rx="6" fill="#78350f" stroke="#d97706" strokeWidth="2" />
              <circle cx="470" cy="340" r="16" fill="#475569" stroke="#94a3b8" strokeWidth="3" />
              <circle cx="580" cy="340" r="16" fill="#475569" stroke="#94a3b8" strokeWidth="3" />
              {/* Overhead Signboard: DADAR PLATFORM 4 */}
              <rect x="260" y="30" width="280" height="48" rx="6" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="2" />
              <text x="400" y="60" fill="#ffffff" fontSize="16" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">
                DADAR · PLATFORM 4
              </text>
            </svg>
          )}

          {challenge.sceneTheme === "haunted-attic" && (
            <svg viewBox="0 0 800 450" className="scene-svg">
              <rect width="800" height="450" fill="#070913" />
              {/* Moonlit Broken Jharokha Window */}
              <path d="M 320,40 Q 400,0 480,40 L 480,200 L 320,200 Z" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2" />
              <polygon points="320,80 480,80 750,450 150,450" fill="#818cf8" fillOpacity="0.08" />
              {/* Wooden Ceiling Beams & Rafters */}
              <line x1="0" y1="50" x2="800" y2="50" stroke="#292524" strokeWidth="14" />
              <line x1="200" y1="50" x2="100" y2="280" stroke="#292524" strokeWidth="10" />
              <line x1="600" y1="50" x2="700" y2="280" stroke="#292524" strokeWidth="10" />
              {/* Antique Wooden Trunk */}
              <rect x="280" y="260" width="240" height="120" rx="10" fill="#44403c" stroke="#78716c" strokeWidth="2" />
              {/* Tall Camera / Lantern Tripod */}
              <line x1="180" y1="180" x2="130" y2="380" stroke="#78716c" strokeWidth="3" />
              <line x1="180" y1="180" x2="230" y2="380" stroke="#78716c" strokeWidth="3" />
              <circle cx="180" cy="180" r="16" fill="#d97706" />
            </svg>
          )}
        </div>

        {/* Clickable Hidden Items Overlay */}
        {targets.map((item) => {
          const isFound = isSolved || foundItems.includes(item.id);
          return (
            <div
              key={item.id}
              className={`hidden-item-hotspot ${isFound ? "found-glow" : ""}`}
              style={{ left: `${item.x}%`, top: `${item.y}%` }}
              onClick={() => handleItemClick(item)}
              title={isFound ? `Found: ${item.name}` : `Click to inspect`}
            >
              <div className="hotspot-inner">
                {isFound ? (
                  <CheckCircle2 size={24} className="found-check-icon" />
                ) : (
                  <span className="unfound-marker">✧</span>
                )}
              </div>
              <span className={`hotspot-label ${isFound ? "visible" : ""}`}>
                {item.name}
              </span>
            </div>
          );
        })}

        {/* Found Sparkle Toast Overlay */}
        {clickedCoords && (
          <div
            className="click-sparkle-toast"
            style={{ left: `${clickedCoords.x}%`, top: `${clickedCoords.y - 8}%` }}
          >
            <Sparkles size={16} />
            <span>Found: {clickedCoords.name}!</span>
          </div>
        )}
      </div>

      {/* Actions and Status Bar */}
      <div className="game-action-bar">
        <span className="status-hint">
          {isAllFound
            ? "Great job, Detective! All hidden objects have been collected!"
            : "Click on the hidden objects inside the scene to investigate."}
        </span>

        {!isAllFound && (
          <Button
            variant="text"
            size="small"
            color="inherit"
            startIcon={<HelpCircle size={14} />}
            onClick={handleRevealAll}
          >
            Reveal All Items
          </Button>
        )}
      </div>

      {isAllFound && (
        <div className="game-feedback correct">
          <CheckCircle2 size={22} />
          <div>
            <strong>Great job, Detective! All Items Found!</strong>
            <p>
              Your keen observation revealed all hidden clues in the scene. The evidence has been safely logged in your case file!
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
