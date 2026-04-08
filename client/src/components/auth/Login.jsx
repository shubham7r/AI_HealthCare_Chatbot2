import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { Mail, Lock, Stethoscope } from "lucide-react";

const Login = ({ onClose }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [focused, setFocused] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post("http://localhost:4001/api/user/login", formData, {
        withCredentials: true,
      });
      toast.success("Login successful!");
      navigate("/dashboards");
      if (onClose) onClose();
    } catch (error) {
      toast.error(error.response?.data?.errors || "Invalid Credentials");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = (name) => ({
    width: "100%",
    background: "rgba(255,255,255,0.03)",
    border:
      focused === name
        ? "1px solid #3b82f6"
        : "1px solid rgba(56,130,246,0.18)",
    borderRadius: 12,
    padding: "13px 16px 13px 44px",
    color: "#e2e8f0",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 14,
    outline: "none",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
    boxShadow: focused === name ? "0 0 0 3px rgba(59,130,246,0.15)" : "none",
    boxSizing: "border-box",
    opacity: loading ? 0.6 : 1,
  });

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        .login-wrap { font-family: 'DM Sans', sans-serif; }

        .login-wrap input::placeholder { color: #334155; }

        .login-field { position: relative; }

        .login-field-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          pointer-events: none;
          display: flex;
          align-items: center;
        }

        .login-submit {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 14px 28px;
          border-radius: 40px;
          border: none;
          background: linear-gradient(135deg, #1d4ed8, #0891b2);
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s;
          box-shadow: 0 4px 20px rgba(29,78,216,0.35);
          letter-spacing: 0.01em;
        }

        .login-submit:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(29,78,216,0.5);
        }

        .login-submit:disabled {
          opacity: 0.55;
          cursor: not-allowed;
        }

        .login-divider {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 4px 0;
        }

        .login-divider-line {
          flex: 1;
          height: 1px;
          background: rgba(56,130,246,0.12);
        }

        .login-divider-text {
          font-size: 11px;
          color: #334155;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }

        .register-link {
          background: none;
          border: none;
          color: #60a5fa;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          padding: 0;
          text-decoration: underline;
          text-underline-offset: 3px;
          transition: color 0.2s;
        }

        .register-link:hover { color: #93c5fd; }

        @keyframes spin { to { transform: rotate(360deg); } }
        .spinner {
          width: 16px; height: 16px;
          border: 2px solid rgba(255,255,255,0.25);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
          flex-shrink: 0;
        }
      `}</style>

      <div
        className="login-wrap"
        style={{ display: "flex", flexDirection: "column", gap: 24 }}
      >
        {/* Brand icon + heading */}
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              background: "linear-gradient(135deg, #3b82f6, #14b8a6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 16px",
              boxShadow: "0 0 24px rgba(59,130,246,0.3)",
            }}
          >
            <Stethoscope size={24} color="#fff" />
          </div>

          <h1
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: "-0.025em",
              color: "#e2e8f0",
              margin: "0 0 6px",
            }}
          >
            Welcome Back
          </h1>
          <p style={{ fontSize: 13, color: "#64748b", margin: 0 }}>
            Sign in to your AI Healthcare account
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleLogin}
          style={{ display: "flex", flexDirection: "column", gap: 16 }}
        >
          {/* Email */}
          <div>
            <label
              style={{
                display: "block",
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#64748b",
                marginBottom: 8,
              }}
            >
              Email Address
            </label>
            <div className="login-field">
              <span className="login-field-icon">
                <Mail
                  size={16}
                  color={focused === "email" ? "#60a5fa" : "#475569"}
                />
              </span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onFocus={() => setFocused("email")}
                onBlur={() => setFocused("")}
                placeholder="you@example.com"
                required
                disabled={loading}
                style={inputStyle("email")}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 8,
              }}
            >
              <label
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#64748b",
                }}
              >
                Password
              </label>
              <button
                type="button"
                style={{
                  background: "none",
                  border: "none",
                  fontSize: 11,
                  color: "#3b82f6",
                  cursor: "pointer",
                  padding: 0,
                  fontFamily: "'DM Sans', sans-serif",
                  letterSpacing: "0.02em",
                }}
              >
                Forgot password?
              </button>
            </div>
            <div className="login-field">
              <span className="login-field-icon">
                <Lock
                  size={16}
                  color={focused === "password" ? "#60a5fa" : "#475569"}
                />
              </span>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                onFocus={() => setFocused("password")}
                onBlur={() => setFocused("")}
                placeholder="Enter your password"
                required
                disabled={loading}
                style={inputStyle("password")}
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="login-submit"
            disabled={loading}
            style={{ marginTop: 4 }}
          >
            {loading ? (
              <>
                <div className="spinner" /> Signing in…
              </>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="login-divider">
          <div className="login-divider-line" />
          <span className="login-divider-text">or</span>
          <div className="login-divider-line" />
        </div>

        {/* Register link */}
        <p
          style={{
            textAlign: "center",
            fontSize: 14,
            color: "#64748b",
            margin: 0,
          }}
        >
          Don't have an account?{" "}
          <button
            className="register-link"
            onClick={() => {
              navigate("/register");
              if (onClose) onClose();
            }}
          >
            Create account
          </button>
        </p>
      </div>
    </>
  );
};

export default Login;
