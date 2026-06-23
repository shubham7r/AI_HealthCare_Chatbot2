import React, { useState } from "react";
import {
  ArrowRight,
  MessageSquare,
  ShieldCheck,
  Zap,
  Users,
  ChevronRight,
} from "lucide-react";

const stats = [
  { value: "98%", label: "Diagnostic Accuracy", color: "blue" },
  { value: "65%", label: "Less Admin Overhead", color: "teal" },
  { value: "50K+", label: "Patients Served", color: "violet" },
  { value: "24/7", label: "Always Available", color: "amber" },
];

const pillars = [
  { icon: <Zap size={16} />, text: "Instant AI Response", color: "blue" },
  {
    icon: <ShieldCheck size={16} />,
    text: "HIPAA Compliant",
    color: "emerald",
  },
  { icon: <Users size={16} />, text: "Patient-First Design", color: "violet" },
  {
    icon: <MessageSquare size={16} />,
    text: "Omnichannel Support",
    color: "amber",
  },
];

const colorMap = {
  blue: {
    bg: "rgba(108,143,248,0.1)",
    border: "rgba(108,143,248,0.22)",
    text: "#6c8ff8",
  },
  teal: {
    bg: "rgba(20,184,166,0.1)",
    border: "rgba(20,184,166,0.22)",
    text: "#14b8a6",
  },
  violet: {
    bg: "rgba(139,92,246,0.1)",
    border: "rgba(139,92,246,0.22)",
    text: "#8b5cf6",
  },
  amber: {
    bg: "rgba(245,158,11,0.1)",
    border: "rgba(245,158,11,0.22)",
    text: "#f59e0b",
  },
  emerald: {
    bg: "rgba(16,185,129,0.1)",
    border: "rgba(16,185,129,0.22)",
    text: "#10b981",
  },
};

const AboutUs = () => {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap');

        .au-root {
          font-family: 'Outfit', sans-serif;
          background: #03060f;
          padding: 96px 32px;
          position: relative;
          overflow: hidden;
        }

        /* ambient orbs */
        .au-root::before {
          content: ''; position: absolute;
          top: -100px; left: -80px;
          width: 500px; height: 500px;
          background: radial-gradient(circle, rgba(108,143,248,0.07), transparent 70%);
          border-radius: 50%; pointer-events: none;
        }
        .au-root::after {
          content: ''; position: absolute;
          bottom: -80px; right: -60px;
          width: 400px; height: 400px;
          background: radial-gradient(circle, rgba(167,139,250,0.06), transparent 70%);
          border-radius: 50%; pointer-events: none;
        }

        .au-inner {
          max-width: 1200px; margin: 0 auto;
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 72px; align-items: center;
          position: relative; z-index: 1;
        }

        /* ── LEFT ── */
        .au-left {}

        .au-eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          font-size: 0.7rem; font-weight: 700; letter-spacing: 0.12em;
          text-transform: uppercase; color: #6c8ff8;
          padding: 5px 16px; border-radius: 20px;
          background: rgba(108,143,248,0.08); border: 1px solid rgba(108,143,248,0.2);
          margin-bottom: 22px;
        }
        .au-eyebrow-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #6c8ff8; box-shadow: 0 0 8px #6c8ff8;
          animation: auBlink 2s infinite;
        }
        @keyframes auBlink { 0%,100%{opacity:1} 50%{opacity:.3} }

        .au-title {
          font-size: clamp(2rem, 4vw, 3rem); font-weight: 800;
          color: #fff; letter-spacing: -0.03em; line-height: 1.08;
          margin-bottom: 20px;
        }
        .au-title-accent {
          display: block;
          background: linear-gradient(135deg, #6c8ff8 0%, #a78bfa 50%, #f472b6 100%);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .au-desc {
          font-size: 0.95rem; color: #6b7a99; line-height: 1.8;
          margin-bottom: 28px;
        }

        /* pillars */
        .au-pillars {
          display: flex; flex-wrap: wrap; gap: 10px;
          margin-bottom: 36px;
        }
        .au-pill {
          display: inline-flex; align-items: center; gap: 7px;
          padding: 7px 14px; border-radius: 10px;
          font-size: 0.78rem; font-weight: 600;
          border: 1px solid; transition: transform 0.2s, box-shadow 0.2s;
          cursor: default;
        }
        .au-pill:hover { transform: translateY(-2px); }

        /* CTAs */
        .au-ctas { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 44px; }
        .au-btn-primary {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 12px 26px; border-radius: 14px;
          background: linear-gradient(135deg, #4f72f0, #7c56f5);
          color: #fff; font-size: 0.9rem; font-weight: 700;
          border: none; cursor: pointer;
          font-family: 'Outfit', sans-serif;
          box-shadow: 0 4px 18px rgba(79,114,240,0.38);
          transition: transform 0.2s, box-shadow 0.2s;
          position: relative; overflow: hidden;
        }
        .au-btn-primary::before {
          content: ''; position: absolute; inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.15), transparent);
          opacity: 0; transition: opacity 0.2s;
        }
        .au-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 32px rgba(79,114,240,0.55); }
        .au-btn-primary:hover::before { opacity: 1; }
        .au-btn-arrow { transition: transform 0.2s; }
        .au-btn-primary:hover .au-btn-arrow { transform: translateX(3px); }

        .au-btn-secondary {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 12px 26px; border-radius: 14px;
          background: transparent; color: #9aa5c0;
          font-size: 0.9rem; font-weight: 700;
          border: 1px solid rgba(99,130,220,0.2); cursor: pointer;
          font-family: 'Outfit', sans-serif;
          transition: all 0.2s;
        }
        .au-btn-secondary:hover {
          border-color: rgba(108,143,248,0.4); color: #fff;
          background: rgba(108,143,248,0.06); transform: translateY(-2px);
        }

        /* stats */
        .au-stats {
          display: grid; grid-template-columns: repeat(4,1fr); gap: 12px;
        }
        .au-stat {
          padding: 16px 12px; border-radius: 14px; text-align: center;
          background: #080f1f; border: 1px solid rgba(99,130,220,0.1);
          transition: border-color 0.2s, transform 0.2s;
        }
        .au-stat:hover { transform: translateY(-2px); }
        .au-stat-value {
          font-size: 1.35rem; font-weight: 800; line-height: 1;
          margin-bottom: 4px;
        }
        .au-stat-label { font-size: 0.68rem; color: #6b7a99; font-weight: 500; }

        /* ── RIGHT ── */
        .au-right { position: relative; }

        /* decorative corner brackets */
        .au-bracket {
          position: absolute;
          width: 28px; height: 28px;
          border-color: rgba(108,143,248,0.35);
          border-style: solid;
          pointer-events: none; z-index: 2;
        }
        .au-bracket-tl { top: -10px; left: -10px; border-width: 2px 0 0 2px; border-radius: 4px 0 0 0; }
        .au-bracket-tr { top: -10px; right: -10px; border-width: 2px 2px 0 0; border-radius: 0 4px 0 0; }
        .au-bracket-bl { bottom: -10px; left: -10px; border-width: 0 0 2px 2px; border-radius: 0 0 0 4px; }
        .au-bracket-br { bottom: -10px; right: -10px; border-width: 0 2px 2px 0; border-radius: 0 0 4px 0; }

        .au-img-wrap {
          border-radius: 24px; overflow: hidden;
          border: 1px solid rgba(108,143,248,0.14);
          box-shadow: 0 32px 80px rgba(0,0,0,0.55), 0 0 0 1px rgba(108,143,248,0.06);
          position: relative;
        }
        .au-img-wrap img {
          width: 100%; height: auto; display: block; object-fit: cover;
          transition: transform 0.5s ease, opacity 0.4s;
          opacity: 0;
        }
        .au-img-wrap img.loaded { opacity: 1; }
        .au-img-wrap:hover img { transform: scale(1.03); }
        .au-img-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to bottom, transparent 55%, rgba(3,6,15,0.7) 100%);
          pointer-events: none;
        }

        /* floating badge on image */
        .au-img-badge {
          position: absolute; bottom: 20px; left: 20px;
          display: flex; align-items: center; gap: 10px;
          padding: 12px 16px; border-radius: 14px;
          background: rgba(8,15,31,0.88);
          border: 1px solid rgba(108,143,248,0.2);
          backdrop-filter: blur(12px);
          box-shadow: 0 8px 24px rgba(0,0,0,0.4);
        }
        .au-img-badge-icon {
          width: 36px; height: 36px; border-radius: 10px; flex-shrink: 0;
          background: linear-gradient(135deg, #4f72f0, #7c56f5);
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 4px 12px rgba(79,114,240,0.4);
        }
        .au-img-badge-title { font-size: 0.82rem; font-weight: 700; color: #fff; }
        .au-img-badge-sub   { font-size: 0.68rem; color: #6b7a99; margin-top: 2px; }

        /* glow ring behind image */
        .au-img-glow {
          position: absolute; inset: -30px;
          background: radial-gradient(ellipse, rgba(108,143,248,0.08), transparent 70%);
          pointer-events: none; z-index: -1;
        }

        /* RESPONSIVE */
        @media (max-width: 960px) {
          .au-inner { grid-template-columns: 1fr; gap: 48px; }
          .au-right { order: -1; }
          .au-stats { grid-template-columns: repeat(2,1fr); }
          .au-root { padding: 60px 24px; }
        }
        @media (max-width: 480px) {
          .au-stats { grid-template-columns: repeat(2,1fr); }
          .au-ctas { flex-direction: column; }
          .au-btn-primary, .au-btn-secondary { justify-content: center; }
        }
      `}</style>

      <section className="au-root">
        <div className="au-inner">
          {/* ── LEFT ── */}
          <div className="au-left">
            <div className="au-eyebrow">
              <span className="au-eyebrow-dot" />
              About MediBot
            </div>

            <h1 className="au-title">
              Bridging Gaps with
              <span className="au-title-accent">Smart AI Technology</span>
            </h1>

            <p className="au-desc">
              Leverage advanced AI to deliver intelligent, personalised
              healthcare assistance. Our chatbot streamlines medical queries,
              symptom analysis, and health guidance — improving patient
              engagement while reducing response times and operational overhead.
            </p>

            {/* Feature pills */}
            <div className="au-pillars">
              {pillars.map((p, i) => {
                const c = colorMap[p.color];
                return (
                  <div
                    key={i}
                    className="au-pill"
                    style={{
                      background: c.bg,
                      borderColor: c.border,
                      color: c.text,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = `0 4px 16px ${c.bg}`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = "";
                    }}
                  >
                    {p.icon} {p.text}
                  </div>
                );
              })}
            </div>

            {/* CTAs */}
            <div className="au-ctas">
              <button className="au-btn-primary">
                Learn More{" "}
                <span className="au-btn-arrow">
                  <ArrowRight size={16} />
                </span>
              </button>
              <button className="au-btn-secondary">
                Contact Us <ChevronRight size={15} />
              </button>
            </div>

            {/* Stats */}
            <div className="au-stats">
              {stats.map((s, i) => {
                const c = colorMap[s.color];
                return (
                  <div
                    key={i}
                    className="au-stat"
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = c.border;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "";
                    }}
                  >
                    <div
                      className="au-stat-value"
                      style={{
                        background: `linear-gradient(135deg, ${c.text}, ${c.text}aa)`,
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      {s.value}
                    </div>
                    <div className="au-stat-label">{s.label}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── RIGHT ── */}
          <div className="au-right">
            {/* Corner brackets */}
            <div className="au-bracket au-bracket-tl" />
            <div className="au-bracket au-bracket-tr" />
            <div className="au-bracket au-bracket-bl" />
            <div className="au-bracket au-bracket-br" />

            {/* Glow ring */}
            <div className="au-img-glow" />

            <div className="au-img-wrap">
              <img
                src="https://exotel.com/wp-content/uploads/2024/01/about-us-image--scaled.jpg"
                alt="About MediBot"
                className={imgLoaded ? "loaded" : ""}
                onLoad={() => setImgLoaded(true)}
              />
              <div className="au-img-overlay" />

              {/* Floating badge */}
              <div className="au-img-badge">
                <div className="au-img-badge-icon">
                  <Zap size={18} color="#fff" />
                </div>
                <div>
                  <div className="au-img-badge-title">AI-Powered HealthCare</div>
                  <div className="au-img-badge-sub">
                    Real-time health guidance
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutUs;
