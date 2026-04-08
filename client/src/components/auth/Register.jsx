import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { User, Mail, Lock, Hash, Droplets, Stethoscope, X } from "lucide-react";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const Register = () => {
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
    bloodGroup: "",
  });

  const navigate = useNavigate();

  // Prevent body scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // Escape to close
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") navigate("/");
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(
        "http://localhost:4001/api/user/signup",
        formData,
        { withCredentials: true },
      );
      toast.success(res.data.message || "Registration successful!");
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.error || "Something went wrong");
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
    padding: "12px 16px 12px 44px",
    color: "#e2e8f0",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 14,
    outline: "none",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
    boxShadow: focused === name ? "0 0 0 3px rgba(59,130,246,0.15)" : "none",
    boxSizing: "border-box",
    opacity: loading ? 0.6 : 1,
  });

  const selectStyle = {
    width: "100%",
    background: "#0a1628",
    border:
      focused === "bloodGroup"
        ? "1px solid #3b82f6"
        : "1px solid rgba(56,130,246,0.18)",
    borderRadius: 12,
    padding: "12px 16px 12px 44px",
    color: formData.bloodGroup ? "#e2e8f0" : "#334155",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 14,
    outline: "none",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
    boxShadow:
      focused === "bloodGroup" ? "0 0 0 3px rgba(59,130,246,0.15)" : "none",
    boxSizing: "border-box",
    appearance: "none",
    cursor: "pointer",
    opacity: loading ? 0.6 : 1,
  };

  const fieldLabel = {
    display: "block",
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#64748b",
    marginBottom: 8,
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        .reg-overlay {
          position: fixed;
          inset: 0;
          z-index: 50;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: rgba(2,8,18,0.78);
          backdrop-filter: blur(6px);
          animation: regFadeIn 0.25s ease both;
          overflow-y: auto;
        }

        @keyframes regFadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }

        @keyframes regSlideUp {
          from { opacity: 0; transform: translateY(28px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }

        .reg-card {
          position: relative;
          background: #0a1628;
          border: 1px solid rgba(56,130,246,0.22);
          border-radius: 24px;
          width: 100%;
          max-width: 460px;
          padding: 40px 36px 36px;
          box-shadow: 0 24px 80px rgba(0,0,0,0.55), 0 0 0 1px rgba(56,130,246,0.08);
          animation: regSlideUp 0.3s cubic-bezier(0.22,1,0.36,1) both;
          overflow: hidden;
          margin: auto;
        }

        .reg-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, #3b82f6, #14b8a6);
          border-radius: 24px 24px 0 0;
        }

        .reg-card::after {
          content: '';
          position: absolute;
          top: -80px; right: -80px;
          width: 220px; height: 220px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(59,130,246,0.09) 0%, transparent 70%);
          pointer-events: none;
        }

        .reg-close {
          position: absolute;
          top: 16px; right: 16px;
          width: 32px; height: 32px;
          border-radius: 8px;
          border: 1px solid rgba(56,130,246,0.18);
          background: rgba(255,255,255,0.03);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          color: #475569;
          transition: background 0.2s, border-color 0.2s, color 0.2s, transform 0.15s;
          z-index: 1;
        }

        .reg-close:hover {
          background: rgba(244,63,94,0.1);
          border-color: rgba(244,63,94,0.35);
          color: #fb7185;
          transform: scale(1.08);
        }

        .reg-field { position: relative; }

        .reg-field-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          pointer-events: none;
          display: flex;
          align-items: center;
        }

        .reg-input::placeholder { color: #334155; }
        .reg-select option { background: #0a1628; color: #e2e8f0; }

        .reg-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        @media (max-width: 420px) {
          .reg-card { padding: 32px 18px 28px; border-radius: 20px; }
          .reg-grid { grid-template-columns: 1fr; }
        }

        .reg-submit {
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

        .reg-submit:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(29,78,216,0.5);
        }

        .reg-submit:disabled { opacity: 0.55; cursor: not-allowed; }

        .reg-divider {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .reg-divider-line {
          flex: 1;
          height: 1px;
          background: rgba(56,130,246,0.12);
        }

        .reg-link-btn {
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

        .reg-link-btn:hover { color: #93c5fd; }

        @keyframes spin { to { transform: rotate(360deg); } }
        .reg-spinner {
          width: 16px; height: 16px;
          border: 2px solid rgba(255,255,255,0.25);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
          flex-shrink: 0;
        }

        .progress-bar {
          display: flex;
          gap: 4px;
          margin-bottom: 28px;
        }

        .progress-step {
          flex: 1;
          height: 3px;
          border-radius: 2px;
          transition: background 0.3s ease;
        }
      `}</style>

      <div
        className="reg-overlay"
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) navigate("/");
        }}
      >
        <div className="reg-card">
          {/* Close */}
          <button
            className="reg-close"
            onClick={() => navigate("/")}
            aria-label="Close"
          >
            <X size={16} />
          </button>

          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: 28 }}>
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
              Create Account
            </h1>
            <p style={{ fontSize: 13, color: "#64748b", margin: 0 }}>
              Join the AI Healthcare platform
            </p>
          </div>

          {/* Progress bar — fills as fields are completed */}
          {(() => {
            const filled = Object.values(formData).filter(Boolean).length;
            const total = Object.keys(formData).length;
            return (
              <div className="progress-bar">
                {Array.from({ length: total }).map((_, i) => (
                  <div
                    key={i}
                    className="progress-step"
                    style={{
                      background:
                        i < filled
                          ? `linear-gradient(90deg, #3b82f6, #14b8a6)`
                          : "rgba(56,130,246,0.1)",
                    }}
                  />
                ))}
              </div>
            );
          })()}

          {/* Form */}
          <form
            onSubmit={handleRegister}
            style={{ display: "flex", flexDirection: "column", gap: 16 }}
          >
            {/* Full Name */}
            <div>
              <label style={fieldLabel}>Full Name</label>
              <div className="reg-field">
                <span className="reg-field-icon">
                  <User
                    size={16}
                    color={focused === "name" ? "#60a5fa" : "#475569"}
                  />
                </span>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => setFocused("name")}
                  onBlur={() => setFocused("")}
                  placeholder="John Doe"
                  disabled={loading}
                  className="reg-input"
                  style={inputStyle("name")}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label style={fieldLabel}>Email Address</label>
              <div className="reg-field">
                <span className="reg-field-icon">
                  <Mail
                    size={16}
                    color={focused === "email" ? "#60a5fa" : "#475569"}
                  />
                </span>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocused("email")}
                  onBlur={() => setFocused("")}
                  placeholder="you@example.com"
                  disabled={loading}
                  className="reg-input"
                  style={inputStyle("email")}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label style={fieldLabel}>Password</label>
              <div className="reg-field">
                <span className="reg-field-icon">
                  <Lock
                    size={16}
                    color={focused === "password" ? "#60a5fa" : "#475569"}
                  />
                </span>
                <input
                  type="password"
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  onFocus={() => setFocused("password")}
                  onBlur={() => setFocused("")}
                  placeholder="Create a password"
                  disabled={loading}
                  className="reg-input"
                  style={inputStyle("password")}
                />
              </div>
            </div>

            {/* Age + Blood Group — side by side */}
            <div className="reg-grid">
              <div>
                <label style={fieldLabel}>Age</label>
                <div className="reg-field">
                  <span className="reg-field-icon">
                    <Hash
                      size={16}
                      color={focused === "age" ? "#60a5fa" : "#475569"}
                    />
                  </span>
                  <input
                    type="number"
                    name="age"
                    required
                    min={1}
                    max={120}
                    value={formData.age}
                    onChange={handleChange}
                    onFocus={() => setFocused("age")}
                    onBlur={() => setFocused("")}
                    placeholder="e.g. 28"
                    disabled={loading}
                    className="reg-input"
                    style={inputStyle("age")}
                  />
                </div>
              </div>

              <div>
                <label style={fieldLabel}>Blood Group</label>
                <div className="reg-field">
                  <span className="reg-field-icon">
                    <Droplets
                      size={16}
                      color={focused === "bloodGroup" ? "#60a5fa" : "#475569"}
                    />
                  </span>
                  <select
                    name="bloodGroup"
                    required
                    value={formData.bloodGroup}
                    onChange={handleChange}
                    onFocus={() => setFocused("bloodGroup")}
                    onBlur={() => setFocused("")}
                    disabled={loading}
                    className="reg-select"
                    style={selectStyle}
                  >
                    <option value="" disabled>
                      Select
                    </option>
                    {BLOOD_GROUPS.map((bg) => (
                      <option key={bg} value={bg}>
                        {bg}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="reg-submit"
              disabled={loading}
              style={{ marginTop: 6 }}
            >
              {loading ? (
                <>
                  <div className="reg-spinner" /> Creating account…
                </>
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          {/* Divider + login link */}
          <div
            style={{
              marginTop: 24,
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            <div className="reg-divider">
              <div className="reg-divider-line" />
              <span
                style={{
                  fontSize: 11,
                  color: "#334155",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                or
              </span>
              <div className="reg-divider-line" />
            </div>
            <p
              style={{
                textAlign: "center",
                fontSize: 14,
                color: "#64748b",
                margin: 0,
              }}
            >
              Already have an account?{" "}
              <button
                className="reg-link-btn"
                onClick={() => navigate("/login")}
              >
                Sign in
              </button>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
