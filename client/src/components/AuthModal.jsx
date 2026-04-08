import React, { useState, useEffect } from "react";
import {
  X,
  LogIn,
  UserPlus,
  Stethoscope,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Login from "./auth/Login";
import Register from "./auth/Register";

const AuthModal = ({ onClose }) => {
  const [tab, setTab] = useState("login"); // "login" | "register"
  const [visible, setVisible] = useState(false);

  // Trigger entrance animation after mount
  useEffect(() => {
    const t = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(t);
  }, []);

  // Escape key to close
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 220);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap');

        /* ── OVERLAY ── */
        .am-overlay {
          position: fixed; inset: 0; z-index: 9999;
          display: flex; align-items: center; justify-content: center;
          padding: 20px;
          background: rgba(0, 0, 0, 0);
          backdrop-filter: blur(0px);
          transition: background 0.25s ease, backdrop-filter 0.25s ease;
          font-family: 'Outfit', sans-serif;
        }
        .am-overlay.visible {
          background: rgba(0, 0, 0, 0.72);
          backdrop-filter: blur(14px);
        }

        /* ── CARD ── */
        .am-card {
          position: relative;
          width: 100%; max-width: 460px;
          background: #080f1f;
          border: 1px solid rgba(108, 143, 248, 0.18);
          border-radius: 28px;
          overflow: hidden;
          box-shadow:
            0 0 0 1px rgba(108,143,248,0.06),
            0 40px 100px rgba(0,0,0,0.75),
            0 0 60px rgba(108,143,248,0.07);
          opacity: 0;
          transform: translateY(30px) scale(0.96);
          transition: opacity 0.25s ease, transform 0.25s cubic-bezier(0.16,1,0.3,1);
        }
        .am-card.visible {
          opacity: 1;
          transform: translateY(0) scale(1);
        }

        /* animated rainbow top strip */
        .am-strip {
          height: 3px;
          background: linear-gradient(90deg, #4f72f0, #a78bfa, #f472b6, #14b8a6, #4f72f0);
          background-size: 300% 100%;
          animation: amStripScroll 4s linear infinite;
        }
        @keyframes amStripScroll {
          0%   { background-position: 0%   0%; }
          100% { background-position: 300% 0%; }
        }

        /* ambient orb behind card */
        .am-card::before {
          content: '';
          position: absolute; top: -80px; left: 50%;
          transform: translateX(-50%);
          width: 320px; height: 200px;
          background: radial-gradient(ellipse, rgba(108,143,248,0.1), transparent 70%);
          pointer-events: none; z-index: 0;
        }

        /* ── CLOSE ── */
        .am-close {
          position: absolute; top: 16px; right: 16px; z-index: 10;
          width: 36px; height: 36px; border-radius: 10px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          color: #6b7a99;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          transition: background 0.2s, color 0.2s, border-color 0.2s, transform 0.2s;
        }
        .am-close:hover {
          background: rgba(244,63,94,0.12);
          color: #f43f5e;
          border-color: rgba(244,63,94,0.25);
          transform: scale(1.08) rotate(90deg);
        }

        /* ── HEADER ── */
        .am-header {
          position: relative; z-index: 1;
          padding: 36px 36px 0;
          text-align: center;
        }
        .am-brand-icon {
          width: 62px; height: 62px; border-radius: 18px;
          background: linear-gradient(135deg, #4f72f0, #7c56f5);
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 18px;
          box-shadow: 0 8px 28px rgba(79,114,240,0.45), 0 0 0 1px rgba(108,143,248,0.2);
          position: relative;
        }
        .am-brand-icon::after {
          content: '';
          position: absolute; inset: -3px;
          border-radius: 21px;
          background: linear-gradient(135deg, rgba(108,143,248,0.3), rgba(167,139,250,0.15));
          z-index: -1;
          filter: blur(6px);
        }
        .am-title {
          font-size: 1.6rem; font-weight: 800;
          color: #fff; letter-spacing: -0.03em; line-height: 1.1;
          margin-bottom: 8px;
        }
        .am-subtitle {
          font-size: 0.85rem; color: #6b7a99; line-height: 1.5;
        }

        /* trust pills row */
        .am-trust-row {
          display: flex; align-items: center; justify-content: center;
          gap: 16px; margin-top: 16px; flex-wrap: wrap;
        }
        .am-trust-pill {
          display: inline-flex; align-items: center; gap: 5px;
          padding: 4px 12px; border-radius: 20px;
          font-size: 0.7rem; font-weight: 600; letter-spacing: 0.04em;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          color: #6b7a99;
        }
        .am-trust-pill svg { flex-shrink: 0; }

        /* ── TAB SWITCHER ── */
        .am-tabs-wrap { padding: 20px 36px 0; position: relative; z-index: 1; }
        .am-tabs {
          display: flex; gap: 6px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(108,143,248,0.12);
          border-radius: 14px; padding: 5px;
        }
        .am-tab {
          flex: 1; display: flex; align-items: center; justify-content: center; gap: 7px;
          padding: 10px 16px; border-radius: 10px;
          font-size: 0.875rem; font-weight: 700;
          cursor: pointer; border: none; font-family: 'Outfit', sans-serif;
          transition: background 0.2s, color 0.2s, box-shadow 0.2s, transform 0.15s;
          color: #6b7a99; background: transparent;
          white-space: nowrap;
        }
        .am-tab:hover:not(.active) { color: #9aa5c0; background: rgba(255,255,255,0.04); }
        .am-tab.active {
          background: linear-gradient(135deg, #4f72f0, #7c56f5);
          color: #fff;
          box-shadow: 0 4px 16px rgba(79,114,240,0.4), 0 0 0 1px rgba(108,143,248,0.2);
          transform: translateY(-1px);
        }

        /* ── BODY ── */
        .am-body {
          position: relative; z-index: 1;
          padding: 24px 36px 36px;
        }

        /* ── DIVIDER ── */
        .am-divider {
          display: flex; align-items: center; gap: 12px;
          margin: 20px 0;
        }
        .am-divider-line { flex: 1; height: 1px; background: rgba(108,143,248,0.1); }
        .am-divider-text { font-size: 0.72rem; color: #6b7a99; font-weight: 500; white-space: nowrap; }

        /* ── FOOTER SWITCHER ── */
        .am-footer {
          text-align: center; margin-top: 20px;
          font-size: 0.82rem; color: #6b7a99;
        }
        .am-footer-link {
          color: #6c8ff8; font-weight: 700; cursor: pointer;
          background: none; border: none; font-family: 'Outfit', sans-serif;
          font-size: 0.82rem; padding: 0; margin-left: 4px;
          text-decoration: underline; text-underline-offset: 2px;
          transition: color 0.2s;
        }
        .am-footer-link:hover { color: #a78bfa; }

        /* ── RESPONSIVE ── */
        @media (max-width: 500px) {
          .am-header { padding: 28px 24px 0; }
          .am-tabs-wrap { padding: 16px 24px 0; }
          .am-body { padding: 20px 24px 28px; }
          .am-title { font-size: 1.35rem; }
          .am-trust-row { gap: 8px; }
        }
      `}</style>

      {/* Overlay — clicking backdrop closes */}
      <div
        className={`am-overlay ${visible ? "visible" : ""}`}
        onClick={(e) => e.target === e.currentTarget && handleClose()}
        role="dialog"
        aria-modal="true"
        aria-label={tab === "login" ? "Sign in" : "Create account"}
      >
        <div className={`am-card ${visible ? "visible" : ""}`}>
          {/* Animated top strip */}
          <div className="am-strip" />

          {/* Close button */}
          <button className="am-close" onClick={handleClose} aria-label="Close">
            <X size={16} />
          </button>

          {/* Header */}
          <div className="am-header">
            <div className="am-brand-icon">
              <Stethoscope size={28} color="#fff" />
            </div>

            <div className="am-title">
              {tab === "login" ? "Welcome Back" : "Join AI Healthcare"}
            </div>
            <div className="am-subtitle">
              {tab === "login"
                ? "Sign in to access your health dashboard"
                : "Create your free account in seconds"}
            </div>

            {/* Trust indicators */}
            <div className="am-trust-row">
              <span className="am-trust-pill">
                <ShieldCheck size={11} style={{ color: "#10b981" }} />
                HIPAA Compliant
              </span>
              <span className="am-trust-pill">
                <Sparkles size={11} style={{ color: "#6c8ff8" }} />
                AI-Powered
              </span>
            </div>
          </div>

          {/* Tab switcher */}
          <div className="am-tabs-wrap">
            <div className="am-tabs" role="tablist">
              <button
                className={`am-tab ${tab === "login" ? "active" : ""}`}
                onClick={() => setTab("login")}
                role="tab"
                aria-selected={tab === "login"}
              >
                <LogIn size={15} />
                Sign In
              </button>
              <button
                className={`am-tab ${tab === "register" ? "active" : ""}`}
                onClick={() => setTab("register")}
                role="tab"
                aria-selected={tab === "register"}
              >
                <UserPlus size={15} />
                Register
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="am-body">
            {tab === "login" ? (
              <Login onSwitch={() => setTab("register")} />
            ) : (
              <Register onSwitch={() => setTab("login")} />
            )}

            {/* Footer switcher */}
            <div className="am-footer">
              {tab === "login" ? (
                <>
                  Don't have an account?
                  <button
                    className="am-footer-link"
                    onClick={() => setTab("register")}
                  >
                    Create one free →
                  </button>
                </>
              ) : (
                <>
                  Already have an account?
                  <button
                    className="am-footer-link"
                    onClick={() => setTab("login")}
                  >
                    Sign in →
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AuthModal;
