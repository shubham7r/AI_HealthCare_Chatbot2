import React, { useEffect } from "react";
import ReactDOM from "react-dom";
import { X } from "lucide-react";
import Login from "./Login";

const LoginModal = ({ onClose }) => {
  // Close on Escape key
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  // Prevent body scroll while modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return ReactDOM.createPortal(
    <>
      <style>{`
        @keyframes modalFadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes modalSlideUp {
          from { opacity: 0; transform: translateY(28px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0)    scale(1); }
        }

        .lm-overlay {
          position: fixed;
          inset: 0;
          z-index: 50;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: rgba(2, 8, 18, 0.75);
          backdrop-filter: blur(6px);
          animation: modalFadeIn 0.25s ease both;
        }

        .lm-card {
          position: relative;
          background: #0a1628;
          border: 1px solid rgba(56,130,246,0.22);
          border-radius: 24px;
          width: 100%;
          max-width: 440px;
          padding: 40px 36px 36px;
          box-shadow: 0 24px 80px rgba(0,0,0,0.55), 0 0 0 1px rgba(56,130,246,0.08);
          animation: modalSlideUp 0.3s cubic-bezier(0.22,1,0.36,1) both;
          overflow: hidden;
        }

        /* top accent line */
        .lm-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, #3b82f6, #14b8a6);
          border-radius: 24px 24px 0 0;
        }

        /* subtle corner glow */
        .lm-card::after {
          content: '';
          position: absolute;
          top: -80px; right: -80px;
          width: 220px; height: 220px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 70%);
          pointer-events: none;
        }

        .lm-close {
          position: absolute;
          top: 16px; right: 16px;
          width: 32px; height: 32px;
          border-radius: 8px;
          border: 1px solid rgba(56,130,246,0.18);
          background: rgba(255,255,255,0.03);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          color: #475569;
          transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.15s ease;
          z-index: 1;
        }

        .lm-close:hover {
          background: rgba(244,63,94,0.1);
          border-color: rgba(244,63,94,0.35);
          color: #fb7185;
          transform: scale(1.08);
        }

        @media (max-width: 480px) {
          .lm-card { padding: 32px 20px 28px; border-radius: 20px; }
        }
      `}</style>

      {/* Overlay — click outside to close */}
      <div
        className="lm-overlay"
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className="lm-card">
          {/* Close button */}
          <button className="lm-close" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>

          {/* Login form */}
          <Login onClose={onClose} />
        </div>
      </div>
    </>,
    document.body,
  );
};

export default LoginModal;
