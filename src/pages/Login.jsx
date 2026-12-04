// src/pages/Login.jsx
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  Fingerprint,
  Lock,
  Mail,
  Eye,
  EyeOff,
  LogIn,
  ArrowRight,
  AlertCircle
} from "lucide-react";
import { Button, TextField, InputAdornment, IconButton } from "@mui/material";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, backendConnected, loading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const destination = location.state?.from?.pathname || "/dashboard";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!email.trim() || !password) {
      setErrorMsg("Please enter your registered investigator email and password.");
      return;
    }

    try {
      setIsSubmitting(true);
      await login(email, password);
      navigate(destination, { replace: true });
    } catch (err) {
      setErrorMsg(err.message || "Authentication failed. Please verify your security credentials.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-page-container">
      <div className="auth-card-terminal">
        {/* Terminal Header */}
        <div className="auth-header-strip">
          <div className="auth-brand-badge-icon">
            <Fingerprint size={28} />
          </div>
          <div>
            <div className="auth-serial-tag">
              <span className="live-dot" /> THE DISCRETE DETECTIVE · CLEARANCE ACCESS
            </div>
            <h2>Investigator Clearance</h2>
            <p>Sign in to access active investigation dossiers and your casebook.</p>
          </div>
        </div>

        {/* Live Backend Indicator */}
        <div className="auth-system-status">
          <span className="status-dot-sm" />
          <span>
            {backendConnected
              ? "Central Intelligence Database Connected"
              : "Isolated Field Terminal Active (Local Encryption)"}
          </span>
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div className="auth-error-box">
            <AlertCircle size={16} />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="auth-form-body">
          <div className="auth-field-group">
            <label htmlFor="login-email">
              <Mail size={14} /> Investigator Email
            </label>
            <TextField
              id="login-email"
              fullWidth
              size="small"
              type="email"
              placeholder="detective@agency.org"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              className="terminal-text-field"
            />
          </div>

          <div className="auth-field-group">
            <label htmlFor="login-password">
              <Lock size={14} /> Security Password
            </label>
            <TextField
              id="login-password"
              fullWidth
              size="small"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              className="terminal-text-field"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      size="small"
                      onClick={() => setShowPassword((prev) => !prev)}
                      edge="end"
                      aria-label="Toggle password visibility"
                      sx={{ color: "#94a3b8" }}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />
          </div>

          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            size="large"
            disabled={isSubmitting || loading}
            startIcon={<LogIn size={17} />}
            className="auth-submit-btn"
          >
            {isSubmitting ? "Authenticating..." : "Authorize Clearance"}
          </Button>

          <div className="auth-footer-prompt">
            <span>New investigator?</span>
            <Link to="/signup">Register Detective Badge <ArrowRight size={13} style={{ verticalAlign: "middle" }} /></Link>
          </div>
        </form>
      </div>
    </div>
  );
}
