import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";

const hospitalCategories = [
  { name: "Ayurveda", icon: "🌿" },
  { name: "Bones", icon: "🦴" },
  { name: "Mental Health", icon: "🧠" },
  { name: "Dermatology", icon: "✨" },
  { name: "Cardiology", icon: "❤️" },
  { name: "Dental", icon: "🦷" },
  { name: "Orthopedics", icon: "🏃" },
  { name: "General Medicine", icon: "💊" },
];

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
  { to: "/dashboards", label: "Dashboard" },
];

const NavLinks = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileHospOpen, setMobileHospOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
    setMobileHospOpen(false);
  }, [location.pathname]);

  const isActive = (to) =>
    to === "/" ? location.pathname === "/" : location.pathname.startsWith(to);

  const slug = (name) => name.toLowerCase().replace(/\s+/g, "-");

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap');

        :root {
          --nav-bg:       rgba(5, 10, 24, 0.92);
          --nav-border:   rgba(99, 130, 220, 0.14);
          --accent:       #6c8ff8;
          --accent2:      #a78bfa;
          --text:         #dde4f5;
          --muted:        #6b7a99;
          --surface:      #0d1628;
          --surface2:     #111f3a;
          --hover-bg:     rgba(108, 143, 248, 0.08);
          --active-color: #6c8ff8;
        }

        .nav-root {
          font-family: 'Outfit', sans-serif;
          width: 100%;
          position: sticky;
          top: 0;
          z-index: 999;
          background: var(--nav-bg);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--nav-border);
          box-shadow: 0 4px 32px rgba(0,0,0,0.4);
        }

        .nav-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 32px;
          height: 68px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }

        /* LOGO */
        .nav-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          flex-shrink: 0;
        }
        .logo-img-wrap {
          width: 40px; height: 40px;
          border-radius: 12px;
          background: linear-gradient(135deg, #4f72f0, #7c56f5);
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 0 16px rgba(108,143,248,0.35);
          overflow: hidden;
          flex-shrink: 0;
        }
        .logo-img-wrap img { width: 26px; height: 26px; object-fit: contain; filter: brightness(10); }
        .logo-text {
          display: flex; flex-direction: column; line-height: 1.15;
        }
        .logo-top {
          font-size: 0.65rem; font-weight: 600; letter-spacing: 0.1em;
          text-transform: uppercase; color: var(--accent);
        }
        .logo-bottom {
          font-size: 0.95rem; font-weight: 800; color: #fff; letter-spacing: -0.01em;
        }

        /* DESKTOP LINKS */
        .nav-links {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .nav-link {
          position: relative;
          padding: 8px 14px;
          border-radius: 10px;
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text);
          text-decoration: none;
          transition: color 0.2s, background 0.2s;
          white-space: nowrap;
        }
        .nav-link:hover { color: #fff; background: var(--hover-bg); }
        .nav-link.active {
          color: var(--active-color);
          background: rgba(108,143,248,0.1);
        }
        .nav-link.active::after {
          content: '';
          position: absolute;
          bottom: 4px; left: 50%; transform: translateX(-50%);
          width: 18px; height: 2px; border-radius: 2px;
          background: var(--accent);
        }

        /* DROPDOWN TRIGGER */
        .dropdown-wrap { position: relative; }
        .dropdown-btn {
          display: flex; align-items: center; gap: 5px;
          padding: 8px 14px; border-radius: 10px;
          font-size: 0.875rem; font-weight: 600;
          color: var(--text); background: transparent; border: none;
          cursor: pointer; transition: color 0.2s, background 0.2s;
          white-space: nowrap; font-family: 'Outfit', sans-serif;
        }
        .dropdown-btn:hover { color: #fff; background: var(--hover-bg); }
        .dropdown-btn.open { color: var(--accent); background: rgba(108,143,248,0.1); }
        .chevron {
          transition: transform 0.25s;
          flex-shrink: 0;
          color: var(--muted);
        }
        .chevron.rotated { transform: rotate(180deg); color: var(--accent); }

        /* DROPDOWN PANEL */
        .dropdown-panel {
          position: absolute;
          top: calc(100% + 10px);
          right: 0;
          width: 260px;
          background: var(--surface);
          border: 1px solid var(--nav-border);
          border-radius: 18px;
          box-shadow: 0 24px 64px rgba(0,0,0,0.55), 0 0 0 1px rgba(108,143,248,0.08);
          padding: 10px;
          overflow: hidden;
          transform-origin: top right;
          animation: dropIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        @keyframes dropIn {
          from { opacity: 0; transform: scale(0.92) translateY(-8px); }
          to   { opacity: 1; transform: scale(1)    translateY(0);    }
        }
        .dropdown-item {
          display: flex; align-items: center; gap: 12px;
          padding: 10px 14px; border-radius: 12px;
          font-size: 0.85rem; font-weight: 500;
          color: var(--text); text-decoration: none;
          transition: background 0.15s, color 0.15s;
        }
        .dropdown-item:hover { background: var(--hover-bg); color: #fff; }
        .dropdown-item:hover .drop-icon { transform: scale(1.15); }
        .drop-icon { font-size: 1rem; flex-shrink: 0; transition: transform 0.2s; }
        .drop-label { flex: 1; }

        /* CTA BUTTON */
        .nav-cta {
          display: flex; align-items: center; gap: 8px;
          padding: 9px 20px; border-radius: 12px;
          background: linear-gradient(135deg, #4f72f0, #7c56f5);
          color: #fff; font-size: 0.85rem; font-weight: 700;
          border: none; cursor: pointer; white-space: nowrap;
          font-family: 'Outfit', sans-serif;
          box-shadow: 0 4px 16px rgba(79,114,240,0.35);
          transition: transform 0.2s, box-shadow 0.2s;
          text-decoration: none;
        }
        .nav-cta:hover { transform: translateY(-1px); box-shadow: 0 8px 24px rgba(79,114,240,0.5); }

        /* HAMBURGER */
        .hamburger {
          display: none;
          background: var(--hover-bg);
          border: 1px solid var(--nav-border);
          border-radius: 10px;
          width: 40px; height: 40px;
          align-items: center; justify-content: center;
          cursor: pointer; color: var(--text);
          transition: background 0.2s, color 0.2s;
          flex-shrink: 0;
        }
        .hamburger:hover { background: rgba(108,143,248,0.15); color: #fff; }

        /* MOBILE MENU */
        .mobile-menu {
          display: none;
          flex-direction: column;
          padding: 12px 20px 20px;
          border-top: 1px solid var(--nav-border);
          background: rgba(5,10,24,0.97);
          gap: 4px;
          animation: slideDown 0.22s ease both;
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .mobile-link {
          display: flex; align-items: center;
          padding: 12px 16px; border-radius: 12px;
          font-size: 0.9rem; font-weight: 600;
          color: var(--text); text-decoration: none;
          transition: background 0.15s, color 0.15s;
        }
        .mobile-link:hover, .mobile-link.active {
          background: var(--hover-bg); color: var(--accent);
        }
        .mobile-hosp-btn {
          display: flex; align-items: center; justify-content: space-between;
          padding: 12px 16px; border-radius: 12px;
          font-size: 0.9rem; font-weight: 600;
          color: var(--text); background: transparent; border: none;
          cursor: pointer; width: 100%; font-family: 'Outfit', sans-serif;
          transition: background 0.15s, color 0.15s;
        }
        .mobile-hosp-btn:hover { background: var(--hover-bg); color: var(--accent); }
        .mobile-hosp-panel {
          display: flex; flex-direction: column; gap: 2px;
          padding: 4px 0 4px 12px;
          border-left: 2px solid rgba(108,143,248,0.2);
          margin-left: 16px;
        }
        .mobile-hosp-link {
          display: flex; align-items: center; gap: 10px;
          padding: 9px 12px; border-radius: 10px;
          font-size: 0.85rem; font-weight: 500;
          color: var(--muted); text-decoration: none;
          transition: background 0.15s, color 0.15s;
        }
        .mobile-hosp-link:hover { background: var(--hover-bg); color: #fff; }
        .mobile-cta {
          margin-top: 8px; padding: 13px;
          border-radius: 12px; text-align: center;
          background: linear-gradient(135deg, #4f72f0, #7c56f5);
          color: #fff; font-size: 0.9rem; font-weight: 700;
          text-decoration: none;
          box-shadow: 0 4px 16px rgba(79,114,240,0.3);
        }

        /* RESPONSIVE */
        @media (max-width: 880px) {
          .nav-links, .dropdown-wrap, .nav-cta { display: none !important; }
          .hamburger { display: flex; }
          .mobile-menu { display: flex; }
          .nav-inner { padding: 0 20px; }
        }
      `}</style>

      <nav className="nav-root">
        <div className="nav-inner">
          {/* Logo */}
          <Link to="/" className="nav-logo">
            <div className="logo-img-wrap">
              <img
                src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png"
                alt="AI Logo"
              />
            </div>
            <div className="logo-text">
              <span className="logo-top">AI Healthcare</span>
              <span className="logo-bottom">ChatBot</span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="nav-links">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`nav-link ${isActive(link.to) ? "active" : ""}`}
              >
                {link.label}
              </Link>
            ))}

            {/* Hospitals Dropdown */}
            <div className="dropdown-wrap" ref={dropdownRef}>
              <button
                className={`dropdown-btn ${dropdownOpen ? "open" : ""}`}
                onClick={() => setDropdownOpen((v) => !v)}
                aria-expanded={dropdownOpen}
              >
                Hospitals
                <ChevronDown
                  size={15}
                  className={`chevron ${dropdownOpen ? "rotated" : ""}`}
                />
              </button>

              {dropdownOpen && (
                <div className="dropdown-panel" role="menu">
                  {hospitalCategories.map((cat, i) => (
                    <Link
                      key={i}
                      to={`/hospitals/${slug(cat.name)}`}
                      className="dropdown-item"
                      role="menuitem"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <span className="drop-icon">{cat.icon}</span>
                      <span className="drop-label">{cat.name}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* CTA */}
          <Link to="/dashboards" className="nav-cta">
            Get Started →
          </Link>

          {/* Hamburger */}
          <button
            className="hamburger"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="mobile-menu">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`mobile-link ${isActive(link.to) ? "active" : ""}`}
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile Hospitals accordion */}
            <button
              className="mobile-hosp-btn"
              onClick={() => setMobileHospOpen((v) => !v)}
            >
              <span>Hospitals</span>
              <ChevronDown
                size={16}
                style={{
                  transition: "transform 0.2s",
                  transform: mobileHospOpen ? "rotate(180deg)" : "rotate(0deg)",
                  color: "var(--muted)",
                }}
              />
            </button>

            {mobileHospOpen && (
              <div className="mobile-hosp-panel">
                {hospitalCategories.map((cat, i) => (
                  <Link
                    key={i}
                    to={`/hospitals/${slug(cat.name)}`}
                    className="mobile-hosp-link"
                  >
                    <span>{cat.icon}</span>
                    {cat.name}
                  </Link>
                ))}
              </div>
            )}

            <Link to="/dashboards" className="mobile-cta">
              Get Started →
            </Link>
          </div>
        )}
      </nav>
    </>
  );
};

export default NavLinks;
