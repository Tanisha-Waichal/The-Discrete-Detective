// src/App.jsx
import { Navigate, Route, Routes } from "react-router-dom";
import AppShell from "./components/layout/AppShell";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import StoryIntroduction from "./pages/StoryIntroduction";
import SceneInvestigation from "./pages/SceneInvestigation";
import ChallengePage from "./pages/ChallengePage";
import StoryConclusion from "./pages/StoryConclusion";
import EvidenceVault from "./pages/EvidenceVault";
import MyProgress from "./pages/MyProgress";
import DetectiveProfile from "./pages/DetectiveProfile";

export default function App() {
  return (
    <Routes>
      {/* Public Entry Portals */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Authenticated CID Investigation Bureau Workspaces */}
      <Route
        element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        }
      >
        {/* Core Navigation Tabs */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/progress" element={<MyProgress />} />
        <Route path="/evidence" element={<EvidenceVault />} />
        <Route path="/profile" element={<DetectiveProfile />} />

        {/* Dedicated Story Casefile Routes */}
        <Route path="/story/:storyId" element={<StoryIntroduction />} />
        <Route path="/story/:storyId/learn" element={<SceneInvestigation />} />
        <Route path="/story/:storyId/investigate" element={<SceneInvestigation />} />
        <Route
          path="/story/:storyId/challenge/:challengeIndex"
          element={<ChallengePage />}
        />
        <Route
          path="/story/:storyId/conclusion"
          element={<StoryConclusion />}
        />

        {/* Compatibility and Legacy Redirects */}
        <Route
          path="/briefing"
          element={<Navigate to="/story/royal-necklace" replace />}
        />
        <Route
          path="/suspects"
          element={<Navigate to="/story/royal-necklace" replace />}
        />
        <Route
          path="/accusation"
          element={<Navigate to="/story/royal-necklace/conclusion" replace />}
        />
        <Route
          path="/report"
          element={<Navigate to="/progress" replace />}
        />

        {/* Legacy story redirects */}
        <Route
          path="/story/locked-room"
          element={<Navigate to="/story/royal-necklace" replace />}
        />
        <Route
          path="/story/secret-code"
          element={<Navigate to="/story/ganpati-idol" replace />}
        />
        <Route
          path="/story/missing-masterpiece"
          element={<Navigate to="/story/mumbai-local" replace />}
        />
        <Route
          path="/story/underground-escape"
          element={<Navigate to="/story/haunted-haveli" replace />}
        />
      </Route>

      {/* Catch-all route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
