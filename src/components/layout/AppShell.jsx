import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";

export default function AppShell() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <div className="app-shell">
      <div className={`mobile-backdrop ${mobileOpen ? "visible" : ""}`} onClick={() => setMobileOpen(false)} />
      <div className={`sidebar-wrap ${mobileOpen ? "mobile-open" : ""}`}>
        <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen((value) => !value)} />
      </div>
      <div className="main-column">
        <TopBar onMenuClick={() => setMobileOpen((value) => !value)} />
        <main className="page-content"><Outlet /></main>
      </div>
    </div>
  );
}
