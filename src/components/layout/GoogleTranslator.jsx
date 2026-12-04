// src/components/layout/GoogleTranslator.jsx
import { useEffect, useState } from "react";
import { Languages, Check } from "lucide-react";
import { Menu, MenuItem, Tooltip } from "@mui/material";

const LANGUAGES = [
  { code: "en", label: "English", native: "English" },
  { code: "hi", label: "Hindi", native: "हिन्दी" },
  { code: "mr", label: "Marathi", native: "मराठी" },
  { code: "bn", label: "Bengali", native: "বাংলা" },
  { code: "gu", label: "Gujarati", native: "ગુજરાતી" },
  { code: "ta", label: "Tamil", native: "தமிழ்" },
  { code: "te", label: "Telugu", native: "తెలుగు" },
  { code: "kn", label: "Kannada", native: "ಕನ್ನಡ" },
  { code: "ml", label: "Malayalam", native: "മലയാളം" },
  { code: "pa", label: "Punjabi", native: "ਪੰਜਾਬੀ" },
  { code: "ur", label: "Urdu", native: "اردو" },
  { code: "es", label: "Spanish", native: "Español" },
  { code: "fr", label: "French", native: "Français" },
  { code: "de", label: "German", native: "Deutsch" },
  { code: "ja", label: "Japanese", native: "日本語" },
  { code: "zh-CN", label: "Chinese", native: "中文" },
  { code: "ar", label: "Arabic", native: "العربية" }
];

export default function GoogleTranslator() {
  const [anchorEl, setAnchorEl] = useState(null);
  const [currentLang, setCurrentLang] = useState(() => {
    const match = document.cookie.match(/googtrans=\/en\/([a-zA-Z-]+)/);
    return match ? match[1] : "en";
  });

  useEffect(() => {
    window.googleTranslateElementInit = () => {
      if (window.google && window.google.translate) {
        try {
          new window.google.translate.TranslateElement(
            {
              pageLanguage: "en",
              includedLanguages: LANGUAGES.map((l) => l.code).join(","),
              autoDisplay: false
            },
            "google_translate_element"
          );
        } catch (e) {
          console.warn("Google Translate init error:", e);
        }
      }
    };

    if (!document.getElementById("google-translate-script")) {
      const script = document.createElement("script");
      script.id = "google-translate-script";
      script.type = "text/javascript";
      script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const handleSelectLang = (code) => {
    setCurrentLang(code);
    setAnchorEl(null);

    const hostname = window.location.hostname;
    if (code === "en") {
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${hostname};`;
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${hostname};`;
    } else {
      document.cookie = `googtrans=/en/${code}; path=/;`;
      document.cookie = `googtrans=/en/${code}; path=/; domain=${hostname};`;
      document.cookie = `googtrans=/en/${code}; path=/; domain=.${hostname};`;
    }

    const select = document.querySelector(".goog-te-combo");
    if (select) {
      select.value = code === "en" ? "" : code;
      select.dispatchEvent(new Event("change"));
    } else {
      window.location.reload();
    }
  };

  const currentObj = LANGUAGES.find((l) => l.code === currentLang) || LANGUAGES[0];

  return (
    <>
      {/* Hidden offscreen Google element */}
      <div id="google_translate_element" style={{ display: "none" }} />

      {/* Concise Icon Button / Pill for TopBar */}
      <Tooltip title="Translate Page with Google Translate" arrow>
        <button
          type="button"
          className="topbar-concise-lang-btn"
          onClick={(e) => setAnchorEl(e.currentTarget)}
          aria-label="Google Translate Language"
        >
          <Languages size={15} style={{ color: "#38bdf8" }} />
          <span className="lang-code-text">{currentObj.code.toUpperCase()}</span>
        </button>
      </Tooltip>

      {/* Concise Language Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        slotProps={{
          paper: {
            className: "mui-topbar-menu"
          }
        }}
      >
        <div key="translate-menu-header" className="menu-header-label">
          GOOGLE TRANSLATE · LANGUAGE
        </div>
        {LANGUAGES.map((l) => {
          const isSelected = currentLang === l.code;
          return (
            <MenuItem
              key={l.code}
              selected={isSelected}
              onClick={() => handleSelectLang(l.code)}
              className="mui-topbar-menuitem"
            >
              <span className="lang-code-badge">{l.code.toUpperCase()}</span>
              <span className="lang-name-text">{l.native}</span>
              <small className="lang-english-sub">({l.label})</small>
              {isSelected && <Check size={14} style={{ marginLeft: "auto", color: "#38bdf8" }} />}
            </MenuItem>
          );
        })}
      </Menu>
    </>
  );
}
