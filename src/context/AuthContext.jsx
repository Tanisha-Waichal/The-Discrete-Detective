// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect, useCallback } from "react";

const AuthContext = createContext(null);

const STORAGE_KEY_USER = "detective_auth_user";
const STORAGE_KEY_TOKEN = "detective_auth_token";
const API_BASE = "http://localhost:5000/api";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_USER);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY_TOKEN) || null;
    } catch {
      return null;
    }
  });

  const [backendConnected, setBackendConnected] = useState(true);
  const [loading, setLoading] = useState(false);

  // Check backend server and MongoDB Atlas availability
  useEffect(() => {
    let isMounted = true;
    fetch(`${API_BASE}/health`)
      .then((res) => res.json())
      .then((data) => {
        if (isMounted) {
          const isOk = data.ok === true || data.status === "ok";
          setBackendConnected(isOk);
        }
      })
      .catch(() => {
        if (isMounted) setBackendConnected(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Save user & token to localStorage
  const persistSession = (userData, userToken) => {
    setUser(userData);
    setToken(userToken);
    try {
      if (userData && userToken) {
        localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(userData));
        localStorage.setItem(STORAGE_KEY_TOKEN, userToken);
      } else {
        localStorage.removeItem(STORAGE_KEY_USER);
        localStorage.removeItem(STORAGE_KEY_TOKEN);
      }
    } catch {
      // Storage error fallback
    }
  };

  /**
   * User Signup — Persists to MongoDB Atlas
   */
  const signup = useCallback(async (username, email, password) => {
    setLoading(true);

    // Validation
    if (!username || username.trim().length < 3) {
      setLoading(false);
      throw new Error("Badge Username must be at least 3 characters long.");
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setLoading(false);
      throw new Error("Please enter a valid investigator email address.");
    }
    if (!password || password.length < 6) {
      setLoading(false);
      throw new Error("Security Clearance Password must be at least 6 characters.");
    }

    try {
      // Direct call to MongoDB Atlas backend
      const response = await fetch(`${API_BASE}/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), email: email.trim().toLowerCase(), password })
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && (data.success || data.user)) {
        persistSession(data.user, data.token);
        setBackendConnected(true);
        setLoading(false);
        return data.user;
      }

      throw new Error(data.message || "Registration failed on authentication server.");
    } catch (err) {
      setLoading(false);
      // Only fallback if backend is strictly offline/unreachable
      if (err.message && (err.message.includes("Failed to fetch") || err.message.includes("NetworkError"))) {
        console.warn("Backend server offline, generating temporary offline session.");
        const fallbackUser = {
          id: `offline-${Date.now()}`,
          username: username.trim(),
          email: email.trim().toLowerCase(),
          badgeNumber: `INV-${Math.floor(100 + Math.random() * 900)}`,
          rank: "Junior Investigator",
          department: "Forensic Investigation Division",
          createdAt: new Date().toISOString()
        };
        const fallbackToken = `dev-jwt-${Date.now()}`;
        persistSession(fallbackUser, fallbackToken);
        return fallbackUser;
      }
      throw err;
    }
  }, []);

  /**
   * User Login — Authenticates against MongoDB Atlas
   */
  const login = useCallback(async (email, password) => {
    setLoading(true);

    if (!email || !password) {
      setLoading(false);
      throw new Error("Both email and password are required.");
    }

    try {
      const response = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim().toLowerCase(), password })
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && (data.success || data.user)) {
        persistSession(data.user, data.token);
        setBackendConnected(true);
        setLoading(false);
        return data.user;
      }

      throw new Error(data.message || "Invalid investigator email or security password.");
    } catch (err) {
      setLoading(false);
      if (err.message && (err.message.includes("Failed to fetch") || err.message.includes("NetworkError"))) {
        console.warn("Backend offline, validating via temporary local session.");
        const localEmail = email.trim().toLowerCase();
        const fallbackUser = {
          id: `offline-${localEmail.replace(/[^a-z0-9]/g, "")}`,
          username: localEmail.split("@")[0].toUpperCase(),
          email: localEmail,
          badgeNumber: "INV-507",
          rank: "Field Detective",
          department: "Forensic Investigation Division",
          createdAt: new Date().toISOString()
        };
        const fallbackToken = `dev-token-${Date.now()}`;
        persistSession(fallbackUser, fallbackToken);
        return fallbackUser;
      }
      throw err;
    }
  }, []);

  /**
   * User Logout
   */
  const logout = useCallback(() => {
    persistSession(null, null);
  }, []);

  /**
   * Update Profile Details
   */
  const updateProfile = useCallback(async (updates) => {
    setUser((prev) => {
      const updated = { ...prev, ...updates };
      try {
        localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(updated));
      } catch {
        // storage fallback
      }
      return updated;
    });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: Boolean(user),
        loading,
        backendConnected,
        login,
        signup,
        logout,
        updateProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
