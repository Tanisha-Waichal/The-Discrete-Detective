// src/pages/Signup.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  UserPlus,
  ArrowRight,
  AlertCircle,
  ShieldCheck
} from "lucide-react";
import { Button, TextField, InputAdornment, IconButton } from "@mui/material";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const navigate = useNavigate();
  const { signup, backendConnected, loading } = useAuth();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validation
  const hasMinLength = password.length >= 6;
  const isMatch = password === confirmPassword && confirmPassword.length > 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!username.trim() || username.trim().length < 3) {
      setErrorMsg("Investigator Call-Sign / Name must be at least 3 characters.");
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg("Please provide a valid email address.");
      return;
    }
    if (!hasMinLength) {
      setErrorMsg("Security password must contain at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match. Please verify.");
      return;
    }

    try {
      setIsSubmitting(true);
      await signup(username, email, password);
      navigate("/dashboard");
    } catch (err) {
      setErrorMsg(err.message || "Failed to register detective credentials.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-page-container">
      <div className="auth-card-terminal">
        {/* Terminal Header */}
        <div className="auth-header-strip">
          <div className="auth-brand-badge-icon gold">
            <ShieldCheck size={28} />
          </div>
          <div>
            <div className="auth-serial-tag">
              <span className="live-dot" /> THE DISCRETE DETECTIVE · REGISTRATION
            </div>
            <h2>Register Detective Badge</h2>
            <p>Create your private investigator dossier with isolated progress tracking.</p>
          </div>
        </div>

        {/* System Status */}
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

        {/* Signup Form */}
        <form onSubmit={handleSubmit} className="auth-form-body">
          <div className="auth-field-group">
            <label htmlFor="signup-username">
              <User size={14} /> Detective Call-Sign / Name
            </label>
            <TextField
              id="signup-username"
              fullWidth
              size="small"
              placeholder="Detective Ryan Cross"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              autoComplete="name"
              className="terminal-text-field"
            />
          </div>

          <div className="auth-field-group">
            <label htmlFor="signup-email">
              <Mail size={14} /> Official Email Address
            </label>
            <TextField
              id="signup-email"
              fullWidth
              size="small"
              type="email"
              placeholder="r.cross@investigation.org"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              className="terminal-text-field"
            />
          </div>

          <div className="auth-field-group">
            <label htmlFor="signup-password">
              <Lock size={14} /> Set Security Password
            </label>
            <TextField
              id="signup-password"
              fullWidth
              size="small"
              type={showPassword ? "text" : "password"}
              placeholder="At least 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="new-password"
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

          <div className="auth-field-group">
            <label htmlFor="signup-confirm-password">
              <Lock size={14} /> Confirm Security Password
            </label>
            <TextField
              id="signup-confirm-password"
              fullWidth
              size="small"
              type={showPassword ? "text" : "password"}
              placeholder="Re-type password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              autoComplete="new-password"
              className="terminal-text-field"
              error={confirmPassword.length > 0 && !isMatch}
              helperText={
                confirmPassword.length > 0 && !isMatch ? "Passwords do not match" : ""
              }
            />
          </div>

          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            size="large"
            disabled={isSubmitting || loading}
            startIcon={<UserPlus size={17} />}
            className="auth-submit-btn"
          >
            {isSubmitting ? "Registering..." : "Issue Detective Badge"}
          </Button>

          <div className="auth-footer-prompt">
            <span>Already hold a badge?</span>
            <Link to="/login">Sign In to Command Center <ArrowRight size={13} style={{ verticalAlign: "middle" }} /></Link>
          </div>
        </form>
      </div>
    </div>
  );
}
