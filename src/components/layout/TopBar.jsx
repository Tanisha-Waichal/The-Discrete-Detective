// src/components/layout/TopBar.jsx
import { useState } from "react";
import {
  Menu as MenuIcon,
  Zap,
  Gauge,
  LogOut,
  Shield,
  FolderOpen
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  Chip,
  Menu,
  MenuItem,
  IconButton,
  Tooltip
} from "@mui/material";
import { useGame } from "../../context/GameContext";
import { useAuth } from "../../context/AuthContext";
import { DIFFICULTY_CONFIG } from "../../config/difficultyConfig";
import AmbientSoundToggle from "../audio/AmbientSoundToggle";
import GoogleTranslator from "./GoogleTranslator";

export default function TopBar({ onMenuClick }) {
  const { totalScore, detectiveRank, difficulty, setDifficulty, allCollectedEvidence } = useGame();
  const { user, isAuthenticated, logout } = useAuth();

  // MUI Menu anchors
  const [diffAnchor, setDiffAnchor] = useState(null);

  // `difficulty` from context is expected to be a key of DIFFICULTY_CONFIG
  // (e.g. "easy" | "medium" | "hard"). Falls back to medium if it isn't.
  const currentDiffConfig = DIFFICULTY_CONFIG[difficulty] || DIFFICULTY_CONFIG.medium;

  // TEMP DEBUG: remove once the difficulty switch works.
  // console.log("difficulty:", difficulty, "keys:", Object.keys(DIFFICULTY_CONFIG));

  const handleSelectDifficulty = (key) => {
    setDifficulty(key);
    setDiffAnchor(null);
  };

  return (
    <header className="topbar material-topbar">
      <div className="topbar-left-zone">

        <div className="topbar-bureau-title">
          <span className="bureau-prefix">THE DISCRETE DETECTIVE</span>
          <span className="crumb-slash">/</span>
          <strong className="bureau-division">COMMAND ARCHIVES</strong>
        </div>
      </div>

      <div className="topbar-actions-zone">
        {/* Concise Google Translator Icon */}
        <GoogleTranslator />

        {/* Difficulty Level & Timer Selector (Material-UI Menu) */}
        <div className="topbar-control-item">
          <Tooltip title="Configure Investigation Difficulty & Timers" arrow>
            <Chip
              icon={<Gauge size={15} style={{ color: currentDiffConfig.color }} />}
              label={`${currentDiffConfig.badge} (${currentDiffConfig.timeLimitSeconds}s)`}
              onClick={(e) => setDiffAnchor(e.currentTarget)}
              className="mui-topbar-chip diff-chip"
              variant="outlined"
              style={{ borderColor: currentDiffConfig.color + "66" }}
            />
          </Tooltip>

          <Menu
            anchorEl={diffAnchor}
            open={Boolean(diffAnchor)}
            onClose={() => setDiffAnchor(null)}
            slotProps={{
              paper: {
                className: "mui-topbar-menu"
              }
            }}
          >
            <div key="diff-menu-header" className="menu-header-label">DIFFICULTY & CLOCK DURATION</div>

            {/* Use the config KEY (not d.level) so it always matches DIFFICULTY_CONFIG[difficulty] */}
            {Object.entries(DIFFICULTY_CONFIG).map(([key, d]) => (
              <MenuItem
                key={key}
                selected={difficulty === key}
                onClick={() => handleSelectDifficulty(key)}
                className="mui-topbar-menuitem"
              >
                <span className="diff-badge-indicator" style={{ color: d.color }}>●</span>
                <span className="diff-label-text">{d.label}</span>
                <small className="diff-timer-hint">({d.timeLimitSeconds}s Timer)</small>
              </MenuItem>
            ))}
          </Menu>
        </div>

        {/* Ambient Detective Music & Audio Toggle */}
        <AmbientSoundToggle />

        {/* Evidence Vault Badge Counter */}
        <Link to="/evidence" className="topbar-vault-link">
          <Tooltip title="View Gathered Clues & Forensic Artifacts" arrow>
            <Chip
              icon={<FolderOpen size={14} style={{ color: "#38bdf8" }} />}
              label={`${allCollectedEvidence.length} Clues`}
              className="mui-topbar-chip vault-chip"
              size="small"
              clickable
            />
          </Tooltip>
        </Link>

        {/* Player XP & Status */}
        <Tooltip title={`Career Score: ${totalScore} XP · Status: ${detectiveRank}`} arrow>
          <div className="topbar-xp-badge">
            <Zap size={14} className="xp-bolt" />
            <span>{totalScore} XP</span>
          </div>
        </Tooltip>

        {/* User Account / Investigator Card */}
        {isAuthenticated && user ? (
          <div className="topbar-user-profile">
            <Link to="/profile" className="officer-profile-link" title="Open Investigator Profile">
              <div className="officer-avatar-circle">
                <Shield size={14} />
              </div>
              <div className="officer-meta-names">
                <strong className="officer-name">{user.username || "Investigator"}</strong>
                <span className="officer-badge-num">{user.badgeNumber || "INV-507"}</span>
              </div>
            </Link>

            <Tooltip title="Log Out from Terminal" arrow>
              <IconButton
                onClick={logout}
                size="small"
                className="logout-icon-btn"
                aria-label="Logout"
              >
                <LogOut size={15} />
              </IconButton>
            </Tooltip>
          </div>
        ) : (
          <div className="topbar-auth-actions">
            <Link to="/login" className="topbar-login-link">
              Secure Login
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}