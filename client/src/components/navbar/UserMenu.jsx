import React, { useState, useRef, useEffect } from "react";
import {
  LogIn,
  User,
  Settings,
  Bell,
  Shield,
  ChevronDown,
  Sparkles,
} from "lucide-react";
import LoginModal from "../auth/LoginModal";

const UserMenu = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notifCount] = useState(3);
  const dropRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target))
        setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const openLogin = () => {
    setDropdownOpen(false);
    setModalOpen(true);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap');

        /* ── ROOT ── */
        .um2-root {
          font-family: 'Outfit', sans-serif;
          display: flex;
          align-items: center;
          gap: 10px;
          position: relative;
        }

        /* ── NOTIFICATION BELL ── */
        .um2-bell-btn {
          position: relative;
          width: 40px; height: 40px;
          border-radius: 12px;
          background: rgba(108,143,248,0.07);
          border: 1px solid rgba(108,143,248,0.14);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          color: #6b7a99;
          transition: background 0.2s, color 0.2s, border-color 0.2s, transform 0.2s;
        }
        .um2-bell-btn:hover {
          background: rgba(108,143,248,0.14);
          color: #fff;
          border-color: rgba(108,143,248,0.3);
          transform: translateY(-1px);
        }
        .um2-notif-badge {
          position: absolute;
          top: -4px; right: -4px;
          min-width: 18px; height: 18px;
          border-radius: 9px;
          background: linear-gradient(135deg, #f43f5e, #e11d48);
          color: #fff;
          font-size: 0.62rem; font-weight: 800;
          display: flex; align-items: center; justify-content: center;
          border: 2px solid #05080f;
          box-shadow: 0 0 8px rgba(244,63,94,0.5);
          animation: um2BadgePop 0.3s cubic-bezier(0.34,1.56,0.64,1) both;
          padding: 0 3px;
        }
        @keyframes um2BadgePop {
          from { transform: scale(0); opacity: 0; }
          to   { transform: scale(1); opacity: 1; }
        }

        /* ── AVATAR BUTTON ── */
        .um2-avatar-wrap {
          position: relative;
          display: flex; align-items: center; gap: 8px;
          cursor: pointer;
          background: transparent; border: none; padding: 0;
        }
        .um2-avatar-ring {
          position: relative;
          width: 44px; height: 44px;
          border-radius: 50%;
          padding: 2.5px;
          background: linear-gradient(135deg, #6c8ff8 0%, #a78bfa 50%, #f472b6 100%);
          box-shadow: 0 0 16px rgba(108,143,248,0.3);
          transition: box-shadow 0.25s, transform 0.25s;
          flex-shrink: 0;
        }
        .um2-avatar-ring:hover {
          box-shadow: 0 0 28px rgba(108,143,248,0.55);
          transform: scale(1.06);
        }
        .um2-avatar-ring img {
          width: 100%; height: 100%;
          border-radius: 50%; object-fit: cover; display: block;
        }
        .um2-online-dot {
          position: absolute;
          bottom: 1px; right: 1px;
          width: 11px; height: 11px;
          border-radius: 50%;
          background: #10b981;
          border: 2px solid #05080f;
          box-shadow: 0 0 8px rgba(16,185,129,0.65);
          animation: um2Pulse 2.5s ease-in-out infinite;
        }
        @keyframes um2Pulse {
          0%,100% { box-shadow: 0 0 6px rgba(16,185,129,0.5); }
          50%      { box-shadow: 0 0 14px rgba(16,185,129,0.9); }
        }
        .um2-user-info {
          display: flex; flex-direction: column; align-items: flex-start; gap: 1px;
        }
        .um2-user-name { font-size: 0.82rem; font-weight: 700; color: #e8edf8; line-height: 1; }
        .um2-user-role { font-size: 0.68rem; color: #6b7a99; line-height: 1; }
        .um2-chevron {
          color: #6b7a99;
          transition: transform 0.25s cubic-bezier(0.34,1.56,0.64,1), color 0.2s;
          flex-shrink: 0;
        }
        .um2-chevron.open { transform: rotate(180deg); color: #6c8ff8; }

        /* ── DROPDOWN ── */
        .um2-dropdown {
          position: absolute;
          top: calc(100% + 14px);
          right: 0;
          width: 230px;
          background: #080f1f;
          border: 1px solid rgba(108,143,248,0.16);
          border-radius: 20px;
          overflow: hidden;
          box-shadow:
            0 0 0 1px rgba(108,143,248,0.06),
            0 24px 64px rgba(0,0,0,0.65),
            0 8px 24px rgba(108,143,248,0.08);
          animation: um2DropIn 0.22s cubic-bezier(0.16,1,0.3,1) both;
          z-index: 1000;
        }
        @keyframes um2DropIn {
          from { opacity:0; transform:scale(0.9) translateY(-10px); }
          to   { opacity:1; transform:scale(1)   translateY(0);     }
        }

        .um2-drop-strip {
          height: 2px;
          background: linear-gradient(90deg, #4f72f0, #a78bfa, #f472b6);
        }

        .um2-drop-head {
          display: flex; align-items: center; gap: 12px;
          padding: 16px 16px 12px;
          border-bottom: 1px solid rgba(108,143,248,0.1);
        }
        .um2-drop-avatar {
          width: 36px; height: 36px; border-radius: 50%;
          background: linear-gradient(135deg, #6c8ff8, #a78bfa);
          padding: 2px; flex-shrink: 0;
        }
        .um2-drop-avatar img {
          width: 100%; height: 100%;
          border-radius: 50%; object-fit: cover; display: block;
        }
        .um2-drop-name  { font-size: 0.85rem; font-weight: 700; color: #e8edf8; }
        .um2-drop-email { font-size: 0.7rem; color: #6b7a99; margin-top: 2px; }
        .um2-pro-badge {
          display: inline-flex; align-items: center; gap: 4px;
          margin-top: 5px; padding: 3px 8px; border-radius: 6px;
          font-size: 0.65rem; font-weight: 700; letter-spacing: 0.06em;
          background: rgba(245,158,11,0.12);
          border: 1px solid rgba(245,158,11,0.25);
          color: #f59e0b;
        }

        .um2-drop-section { padding: 8px; }
        .um2-drop-item {
          display: flex; align-items: center; gap: 10px;
          padding: 10px 12px; border-radius: 12px;
          font-size: 0.83rem; font-weight: 500;
          color: #9aa5c0; cursor: pointer;
          transition: background 0.15s, color 0.15s, transform 0.15s;
          border: none; background: transparent; width: 100%;
          font-family: 'Outfit', sans-serif; text-align: left;
        }
        .um2-drop-item:hover {
          background: rgba(108,143,248,0.09);
          color: #fff;
          transform: translateX(2px);
        }
        .um2-item-icon {
          width: 28px; height: 28px; border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0; transition: transform 0.15s;
        }
        .um2-drop-item:hover .um2-item-icon { transform: scale(1.12); }
        .um2-drop-divider { height: 1px; background: rgba(108,143,248,0.08); margin: 4px 8px; }
        .um2-drop-item.signin-item:hover {
          background: rgba(79,114,240,0.1);
          color: #6c8ff8;
        }

        /* ── LOGIN BUTTON ── */
        .um2-login-btn {
          display: flex; align-items: center; gap: 8px;
          padding: 10px 22px; border-radius: 14px;
          background: linear-gradient(135deg, #4f72f0, #7c56f5);
          color: #fff; font-size: 0.855rem; font-weight: 700;
          border: none; cursor: pointer;
          font-family: 'Outfit', sans-serif;
          box-shadow: 0 4px 18px rgba(79,114,240,0.38);
          transition: transform 0.2s, box-shadow 0.2s;
          white-space: nowrap;
          position: relative; overflow: hidden;
        }
        .um2-login-btn::before {
          content: '';
          position: absolute; inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.15), transparent);
          opacity: 0; transition: opacity 0.2s;
        }
        .um2-login-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 32px rgba(79,114,240,0.55);
        }
        .um2-login-btn:hover::before { opacity: 1; }
        .um2-login-btn:active { transform: translateY(0); }

        /* ── RESPONSIVE ── */
        @media (max-width: 600px) {
          .um2-user-info  { display: none; }
          .um2-login-text { display: none; }
          .um2-login-btn  { padding: 10px 14px; }
        }
      `}</style>

      <div className="um2-root">
        {/* Notification bell */}
        <button className="um2-bell-btn" aria-label="Notifications">
          <Bell size={17} />
          {notifCount > 0 && (
            <span className="um2-notif-badge">{notifCount}</span>
          )}
        </button>

        {/* Avatar + dropdown */}
        <div ref={dropRef} style={{ position: "relative" }}>
          <button
            className="um2-avatar-wrap"
            onClick={() => setDropdownOpen((v) => !v)}
            aria-label="User menu"
            aria-expanded={dropdownOpen}
          >
            <div className="um2-avatar-ring">
              <img
                src="https://img.freepik.com/premium-photo/illustration-single-man-american-cartoon-art-style-images-with-ai-generated_545052-3009.jpg?w=740"
                alt="User"
              />
              <span className="um2-online-dot" />
            </div>
            <div className="um2-user-info">
              <span className="um2-user-name">Guest User</span>
              <span className="um2-user-role">Free Plan</span>
            </div>
            <ChevronDown
              size={14}
              className={`um2-chevron ${dropdownOpen ? "open" : ""}`}
            />
          </button>

          {dropdownOpen && (
            <div className="um2-dropdown" role="menu">
              <div className="um2-drop-strip" />

              {/* User header */}
              <div className="um2-drop-head">
                <div className="um2-drop-avatar">
                  <img
                    src="https://img.freepik.com/premium-photo/illustration-single-man-american-cartoon-art-style-images-with-ai-generated_545052-3009.jpg?w=740"
                    alt="User"
                  />
                </div>
                <div>
                  <div className="um2-drop-name">Guest User</div>
                  <div className="um2-drop-email">guest@aihealthcare.ai</div>
                  <div className="um2-pro-badge">
                    <Sparkles size={9} /> FREE PLAN
                  </div>
                </div>
              </div>

              {/* Menu items */}
              <div className="um2-drop-section">
                <button className="um2-drop-item" role="menuitem">
                  <div
                    className="um2-item-icon"
                    style={{
                      background: "rgba(108,143,248,0.12)",
                      color: "#6c8ff8",
                    }}
                  >
                    <User size={14} />
                  </div>
                  My Profile
                </button>

                <button className="um2-drop-item" role="menuitem">
                  <div
                    className="um2-item-icon"
                    style={{
                      background: "rgba(20,184,166,0.12)",
                      color: "#14b8a6",
                    }}
                  >
                    <Shield size={14} />
                  </div>
                  Health Records
                </button>

                <button className="um2-drop-item" role="menuitem">
                  <div
                    className="um2-item-icon"
                    style={{
                      background: "rgba(245,158,11,0.12)",
                      color: "#f59e0b",
                    }}
                  >
                    <Settings size={14} />
                  </div>
                  Settings
                </button>

                <div className="um2-drop-divider" />

                <button
                  className="um2-drop-item signin-item"
                  role="menuitem"
                  onClick={openLogin}
                >
                  <div
                    className="um2-item-icon"
                    style={{
                      background: "rgba(79,114,240,0.12)",
                      color: "#6c8ff8",
                    }}
                  >
                    <LogIn size={14} />
                  </div>
                  Sign In / Register
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Login CTA button */}
        <button className="um2-login-btn" onClick={openLogin}>
          <LogIn size={15} />
          <span className="um2-login-text">Login</span>
        </button>
      </div>

      {modalOpen && <LoginModal onClose={() => setModalOpen(false)} />}
    </>
  );
};

export default UserMenu;
