import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CssBaseline, ThemeProvider } from "@mui/material";
import App from "./App";
import { theme } from "./theme/theme";
import { AuthProvider } from "./context/AuthContext";
import { LanguageProvider } from "./context/LanguageContext";
import { SoundProvider } from "./context/SoundContext";
import { GameProvider } from "./context/GameContext";
import "./index.css";

// Suppress cross-origin third-party script noise in dev mode (e.g. Google Translate CDN)
window.addEventListener("error", (e) => {
  if (e.message === "Script error." || (e.filename && e.filename.includes("translate.google.com"))) {
    e.stopImmediatePropagation();
  }
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <LanguageProvider>
          <SoundProvider>
            <GameProvider>
              <BrowserRouter>
                <App />
              </BrowserRouter>
            </GameProvider>
          </SoundProvider>
        </LanguageProvider>
      </AuthProvider>
    </ThemeProvider>
  </React.StrictMode>
);
