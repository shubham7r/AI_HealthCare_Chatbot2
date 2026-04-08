import React, { useState } from "react";
import {
  FaLinkedin,
  FaTelegram,
  FaFacebook,
  FaTwitter,
  FaInstagram,
} from "react-icons/fa";
import {
  Stethoscope,
  Mail,
  Code2,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

const socials = [
  {
    icon: <FaLinkedin size={17} />,
    href: "https://www.linkedin.com",
    label: "LinkedIn",
    color: "#0a66c2",
    glow: "rgba(10,102,194,0.35)",
  },
  {
    icon: <FaTelegram size={17} />,
    href: "https://t.me/yourchannel",
    label: "Telegram",
    color: "#26a5e4",
    glow: "rgba(38,165,228,0.35)",
  },
  {
    icon: <FaFacebook size={17} />,
    href: "https://facebook.com",
    label: "Facebook",
    color: "#1877f2",
    glow: "rgba(24,119,242,0.35)",
  },
  {
    icon: <FaTwitter size={17} />,
    href: "https://twitter.com",
    label: "Twitter",
    color: "#1da1f2",
    glow: "rgba(29,161,242,0.35)",
  },
  {
    icon: <FaInstagram size={17} />,
    href: "https://instagram.com",
    label: "Instagram",
    color: "#e1306c",
    glow: "rgba(225,48,108,0.35)",
  },
];

const links = {
  Product: ["Dashboard", "AI Diagnosis", "Health Records", "Appointments"],
  Resources: ["Documentation", "API Reference", "Blog", "Case Studies"],
  Company: ["About Us", "Careers", "Privacy Policy", "Terms of Service"],
};

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap');

        .ft-root {
          font-family: 'Outfit', sans-serif;
          background: #03060f;
          position: relative;
          overflow: hidden;
        }

        /* top gradient border */
        .ft-root::before {
          content: '';
          position: absolute; top: 0; left: 0; right: 0; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(108,143,248,0.4), rgba(167,139,250,0.4), rgba(244,114,182,0.3), transparent);
        }

        /* ambient orbs */
        .ft-root::after {
          content: ''; position: absolute;
          bottom: -100px; left: 50%; transform: translateX(-50%);
          width: 600px; height: 300px;
          background: radial-gradient(ellipse, rgba(108,143,248,0.06), transparent 70%);
          pointer-events: none;
        }

        .ft-inner {
          max-width: 1200px; margin: 0 auto;
          padding: 72px 32px 0; position: relative; z-index: 1;
        }

        /* TOP ROW */
        .ft-top {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr 1fr;
          gap: 48px;
          padding-bottom: 56px;
          border-bottom: 1px solid rgba(99,130,220,0.1);
        }

        /* BRAND COL */
        .ft-brand-logo {
          display: flex; align-items: center; gap: 10px; margin-bottom: 16px;
        }
        .ft-logo-icon {
          width: 40px; height: 40px; border-radius: 12px;
          background: linear-gradient(135deg, #4f72f0, #7c56f5);
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 0 18px rgba(108,143,248,0.35);
          flex-shrink: 0;
        }
        .ft-logo-name {
          font-size: 1.15rem; font-weight: 800; color: #fff; letter-spacing: -0.02em;
        }
        .ft-brand-desc {
          font-size: 0.83rem; color: #6b7a99; line-height: 1.7; margin-bottom: 24px;
        }

        /* newsletter */
        .ft-newsletter-label {
          font-size: 0.72rem; font-weight: 700; letter-spacing: 0.08em;
          text-transform: uppercase; color: #6b7a99; margin-bottom: 10px;
        }
        .ft-newsletter-form { display: flex; gap: 8px; }
        .ft-newsletter-input {
          flex: 1; padding: 10px 14px; border-radius: 10px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(99,130,220,0.15);
          color: #e2e8f0; font-size: 0.82rem;
          font-family: 'Outfit', sans-serif;
          outline: none; transition: border-color 0.2s, box-shadow 0.2s;
        }
        .ft-newsletter-input::placeholder { color: #6b7a99; }
        .ft-newsletter-input:focus {
          border-color: rgba(108,143,248,0.4);
          box-shadow: 0 0 0 3px rgba(108,143,248,0.08);
        }
        .ft-newsletter-btn {
          width: 40px; height: 40px; border-radius: 10px; flex-shrink: 0;
          background: linear-gradient(135deg, #4f72f0, #7c56f5);
          border: none; cursor: pointer;
          display: flex; align-items: center; justify-content: center; color: #fff;
          transition: transform 0.2s, box-shadow 0.2s;
          box-shadow: 0 4px 12px rgba(79,114,240,0.35);
        }
        .ft-newsletter-btn:hover { transform: scale(1.08); box-shadow: 0 6px 20px rgba(79,114,240,0.5); }
        .ft-subscribed {
          font-size: 0.78rem; color: #10b981; font-weight: 600; margin-top: 8px;
          display: flex; align-items: center; gap: 5px;
        }

        /* LINK COLS */
        .ft-col-title {
          font-size: 0.72rem; font-weight: 700; letter-spacing: 0.1em;
          text-transform: uppercase; color: #e2e8f0; margin-bottom: 18px;
          display: flex; align-items: center; gap: 8px;
        }
        .ft-col-title::after {
          content: ''; flex: 1; height: 1px; background: rgba(99,130,220,0.15);
        }
        .ft-links { display: flex; flex-direction: column; gap: 10px; }
        .ft-link {
          font-size: 0.83rem; color: #6b7a99; text-decoration: none;
          font-weight: 500; transition: color 0.2s, padding-left 0.2s;
          display: inline-flex; align-items: center; gap: 0;
          width: fit-content;
        }
        .ft-link:hover { color: #a5b4fc; padding-left: 4px; }

        /* INFO ROW */
        .ft-info {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 20px; padding: 36px 0;
          border-bottom: 1px solid rgba(99,130,220,0.1);
        }
        .ft-info-card {
          display: flex; align-items: flex-start; gap: 14px;
          padding: 18px 20px; border-radius: 16px;
          background: #080f1f;
          border: 1px solid rgba(99,130,220,0.1);
          transition: border-color 0.2s;
        }
        .ft-info-card:hover { border-color: rgba(108,143,248,0.25); }
        .ft-info-icon {
          width: 38px; height: 38px; border-radius: 10px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
        }
        .ft-info-label {
          font-size: 0.68rem; font-weight: 700; letter-spacing: 0.06em;
          text-transform: uppercase; color: #6b7a99; margin-bottom: 4px;
        }
        .ft-info-value { font-size: 0.83rem; color: #c8d3ea; font-weight: 500; line-height: 1.5; }

        /* SOCIALS */
        .ft-social-row {
          display: flex; align-items: center; gap: 10px;
          padding: 28px 0;
          border-bottom: 1px solid rgba(99,130,220,0.1);
          flex-wrap: wrap;
        }
        .ft-social-label {
          font-size: 0.72rem; font-weight: 700; letter-spacing: 0.08em;
          text-transform: uppercase; color: #6b7a99; margin-right: 6px;
        }
        .ft-social-btn {
          width: 40px; height: 40px; border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(99,130,220,0.14);
          color: #6b7a99; text-decoration: none;
          transition: all 0.22s;
        }
        .ft-social-btn:hover { transform: translateY(-3px) scale(1.08); }

        /* BOTTOM BAR */
        .ft-bottom {
          display: flex; align-items: center; justify-content: space-between;
          padding: 22px 0 28px; flex-wrap: wrap; gap: 12px;
        }
        .ft-copyright { font-size: 0.78rem; color: #4a5568; }
        .ft-copyright span { color: #6b7a99; }
        .ft-bottom-links { display: flex; gap: 20px; }
        .ft-bottom-link {
          font-size: 0.75rem; color: #4a5568; text-decoration: none;
          transition: color 0.2s; font-weight: 500;
        }
        .ft-bottom-link:hover { color: #a5b4fc; }
        .ft-hipaa-badge {
          display: inline-flex; align-items: center; gap: 5px;
          padding: 4px 12px; border-radius: 8px;
          font-size: 0.65rem; font-weight: 700; letter-spacing: 0.06em;
          background: rgba(16,185,129,0.08); border: 1px solid rgba(16,185,129,0.2);
          color: #10b981;
        }

        /* RESPONSIVE */
        @media (max-width: 960px) {
          .ft-top { grid-template-columns: 1fr 1fr; gap: 32px; }
        }
        @media (max-width: 640px) {
          .ft-top { grid-template-columns: 1fr; gap: 32px; }
          .ft-inner { padding: 48px 20px 0; }
          .ft-info { grid-template-columns: 1fr; }
          .ft-bottom { flex-direction: column; align-items: flex-start; }
        }
      `}</style>

      <footer className="ft-root">
        <div className="ft-inner">
          {/* TOP GRID */}
          <div className="ft-top">
            {/* Brand column */}
            <div>
              <div className="ft-brand-logo">
                <div className="ft-logo-icon">
                  <Stethoscope size={20} color="#fff" />
                </div>
                <span className="ft-logo-name">MediBot</span>
              </div>
              <p className="ft-brand-desc">
                An AI-powered Health Assistant designed to provide intelligent
                insights using voice, text, and image input — available 24/7.
              </p>

              <div className="ft-newsletter-label">Stay Updated</div>
              {!subscribed ? (
                <form className="ft-newsletter-form" onSubmit={handleSubscribe}>
                  <input
                    className="ft-newsletter-input"
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <button
                    className="ft-newsletter-btn"
                    type="submit"
                    aria-label="Subscribe"
                  >
                    <ArrowRight size={16} />
                  </button>
                </form>
              ) : (
                <div className="ft-subscribed">
                  ✓ You're subscribed! Thanks for joining.
                </div>
              )}
            </div>

            {/* Link columns */}
            {Object.entries(links).map(([col, items]) => (
              <div key={col}>
                <div className="ft-col-title">{col}</div>
                <div className="ft-links">
                  {items.map((item) => (
                    <a key={item} href="#" className="ft-link">
                      {item}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* INFO CARDS */}
          <div className="ft-info">
            <div className="ft-info-card">
              <div
                className="ft-info-icon"
                style={{
                  background: "rgba(108,143,248,0.1)",
                  color: "#6c8ff8",
                }}
              >
                <Mail size={18} />
              </div>
              <div>
                <div className="ft-info-label">Support</div>
                <div className="ft-info-value">support@medibot.ai</div>
              </div>
            </div>
            <div className="ft-info-card">
              <div
                className="ft-info-icon"
                style={{ background: "rgba(20,184,166,0.1)", color: "#14b8a6" }}
              >
                <Code2 size={18} />
              </div>
              <div>
                <div className="ft-info-label">Built With</div>
                <div className="ft-info-value">
                  React · Flask · MongoDB · Tailwind · Whisper · LLaMA
                </div>
              </div>
            </div>
          </div>

          {/* SOCIALS */}
          <div className="ft-social-row">
            <span className="ft-social-label">Follow us</span>
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="ft-social-btn"
                aria-label={s.label}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = `${s.color}22`;
                  e.currentTarget.style.borderColor = `${s.color}55`;
                  e.currentTarget.style.color = s.color;
                  e.currentTarget.style.boxShadow = `0 6px 20px ${s.glow}`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "";
                  e.currentTarget.style.borderColor = "";
                  e.currentTarget.style.color = "";
                  e.currentTarget.style.boxShadow = "";
                }}
              >
                {s.icon}
              </a>
            ))}

            {/* HIPAA badge pushed right */}
            <div style={{ marginLeft: "auto" }}>
              <div className="ft-hipaa-badge">
                <ShieldCheck size={11} /> HIPAA Compliant
              </div>
            </div>
          </div>

          {/* BOTTOM BAR */}
          <div className="ft-bottom">
            <div className="ft-copyright">
              © {new Date().getFullYear()} <span>MediBot</span> — All rights
              reserved.
            </div>
            <div className="ft-bottom-links">
              <a href="#" className="ft-bottom-link">
                Privacy Policy
              </a>
              <a href="#" className="ft-bottom-link">
                Terms of Service
              </a>
              <a href="#" className="ft-bottom-link">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
