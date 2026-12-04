// src/components/layout/Sidebar.jsx
import { NavLink, Link } from "react-router-dom";
import {
  Fingerprint,
  LayoutDashboard,
  FolderOpen,
  Trophy,
  UserCheck,
  ShieldAlert,
  ChevronLeft,
  ChevronRight,
  FolderClosed
} from "lucide-react";
import { useGame } from "../../context/GameContext";
import { STORIES } from "../../data/stories";

const mainLinks = [
  { to: "/dashboard", label: "Command Center", icon: LayoutDashboard },
  { to: "/progress", label: "Casebook & Log", icon: Trophy },
  { to: "/evidence", label: "Evidence Vault", icon: FolderOpen },
  { to: "/profile", label: "Detective Profile", icon: UserCheck }
];

export default function Sidebar({ open, onToggle }) {
  const { totalScore, totalCompletedStories, detectiveRank } = useGame();
  const overallProgress = Math.round((totalCompletedStories / STORIES.length) * 100);

  return (
    <aside className={`sidebar ${open ? "sidebar-open" : "sidebar-collapsed"}`}>
      {/* Brand Header */}
      <div className="brand-row">
        <Link to="/dashboard" className="brand-link-wrap">
          <div className="brand-mark"><Fingerprint size={22} /></div>
          {open && (
            <div className="brand-copy">
              <strong>THE DISCRETE</strong>
              <span>DETECTIVE BUREAU</span>
            </div>
          )}
        </Link>
      </div>

      {/* Main Navigation */}
      <div className="sidebar-label">{open ? "NAVIGATION TABS" : "MENU"}</div>
      <nav className="side-nav">
        {mainLinks.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
            title={open ? "" : label}
          >
            <Icon size={18} strokeWidth={1.8} />
            {open && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Stories list – now scrollable */}
      <div className="sidebar-label" style={{ marginTop: "18px" }}>
        {open ? `CRIMINAL ARCHIVES (${STORIES.length})` : "CASES"}
      </div>
      <div className="sidebar-story-list">
        <nav className="side-nav">
          {STORIES.map((story) => (
            <NavLink
              key={story.id}
              to={`/story/${story.id}`}
              className={({ isActive }) => `nav-link story-nav-link ${isActive ? "active" : ""}`}
              title={open ? "" : `${story.number} · ${story.title}`}
            >
              <FolderClosed
                size={16}
                strokeWidth={1.8}
                style={{ color: story.accentColor || "#38bdf8" }}
              />
              {open && (
                <span className="sidebar-story-title">
                  {story.number} · {story.title
                    .replace("The Mystery of ", "")
                    .replace("The Secret of ", "")
                    .replace("The Midnight Mystery at ", "")}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Active Agent Status Card */}
      {open && (
        <div className="sidebar-case">
          <div className="case-orbit"><ShieldAlert size={18} /></div>
          <span className="eyebrow">INVESTIGATOR STATUS</span>
          <strong>{detectiveRank}</strong>
          <small>{totalScore} XP · {totalCompletedStories} of {STORIES.length} Solved</small>
          <div className="mini-progress">
            <span style={{ width: `${Math.max(overallProgress, 5)}%` }} />
          </div>
          <small>{overallProgress}% Cases Closed</small>
        </div>
      )}

      {/* Collapse / Expand Toggle Button */}
      <button
        type="button"
        className="sidebar-collapse-toggle"
        onClick={onToggle}
        aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
        title={open ? "Collapse sidebar" : "Expand sidebar"}
      >
        {open ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
      </button>
    </aside>
  );
}
