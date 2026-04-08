import React, { useRef, useEffect, useState } from "react";
import VanillaTilt from "vanilla-tilt";
import { ShieldCheck, CalendarDays, Clock3 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import LoginModal from "../auth/LoginModal";

const HeroSection = () => {
  const navigate = useNavigate();
  const tiltRef = useRef(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  useEffect(() => {
    if (tiltRef.current) {
      VanillaTilt.init(tiltRef.current, {
        max: 12,
        speed: 500,
        glare: true,
        "max-glare": 0.2,
      });
    }
  }, []);

  const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const features = [
    {
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      ),
      color: "emerald",
      title: "Enterprise-Grade Security",
      desc: "HIPAA-compliant with end-to-end encryption protecting every byte of sensitive patient data and medical records.",
    },
    {
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
      color: "sky",
      title: "Operational Excellence",
      desc: "Automate scheduling, triage, and communication to cut administrative overhead by up to 65%.",
    },
    {
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      ),
      color: "violet",
      title: "Enhanced Patient Experience",
      desc: "24/7 personalised support, medication tracking, and proactive wellness monitoring boosting satisfaction by 40%+.",
    },
    {
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
          />
        </svg>
      ),
      color: "amber",
      title: "Advanced AI Capabilities",
      desc: "State-of-the-art NLP and ML for accurate symptom assessment, clinical decision support, and predictive analytics.",
    },
  ];

  const techCards = [
    {
      gradient: "from-sky-500 to-violet-600",
      icon: (
        <svg
          className="w-8 h-8 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
          />
        </svg>
      ),
      title: "Natural Language Understanding",
      desc: "Advanced NLP trained on medical literature for precise symptom interpretation.",
    },
    {
      gradient: "from-emerald-500 to-sky-600",
      icon: (
        <svg
          className="w-8 h-8 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
      ),
      title: "Predictive Analytics",
      desc: "ML algorithms for early intervention and personalised care plans.",
    },
    {
      gradient: "from-violet-500 to-pink-600",
      icon: (
        <svg
          className="w-8 h-8 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
          />
        </svg>
      ),
      title: "Enterprise Integration",
      desc: "Seamless EHR integration and interoperability with existing systems.",
    },
  ];

  const audience = [
    {
      color: "sky",
      label: "Healthcare Providers",
      sub: "Hospitals & Clinics",
      icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
    },
    {
      color: "emerald",
      label: "Developers",
      sub: "AI & Software Engineers",
      icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4",
    },
    {
      color: "violet",
      label: "Organizations",
      sub: "Enterprise Solutions",
      icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
    },
    {
      color: "amber",
      label: "Researchers",
      sub: "Medical & AI Innovation",
      icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
    },
  ];

  const colorMap = {
    emerald: {
      bg: "rgba(16,185,129,0.1)",
      border: "rgba(16,185,129,0.25)",
      text: "#10b981",
      glow: "rgba(16,185,129,0.15)",
    },
    sky: {
      bg: "rgba(14,165,233,0.1)",
      border: "rgba(14,165,233,0.25)",
      text: "#0ea5e9",
      glow: "rgba(14,165,233,0.15)",
    },
    violet: {
      bg: "rgba(139,92,246,0.1)",
      border: "rgba(139,92,246,0.25)",
      text: "#8b5cf6",
      glow: "rgba(139,92,246,0.15)",
    },
    amber: {
      bg: "rgba(245,158,11,0.1)",
      border: "rgba(245,158,11,0.25)",
      text: "#f59e0b",
      glow: "rgba(245,158,11,0.15)",
    },
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Clash+Display:wght@400;500;600;700&family=Cabinet+Grotesk:wght@300;400;500;700&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=DM+Serif+Display&display=swap');

        :root {
          --bg:        #03060f;
          --surface:   #080f1f;
          --surface2:  #0d1830;
          --border:    rgba(99,130,220,0.12);
          --accent:    #6c8ff8;
          --accent2:   #a78bfa;
          --text:      #e8edf8;
          --muted:     #6b7a99;
          --dim:       #9aa5c0;
          --fd: 'Outfit', sans-serif;
          --fb: 'DM Serif Display', serif;
        }

        .hs-root { font-family: var(--fd); background: var(--bg); color: var(--text); overflow-x: hidden; }

        /* ── HERO ── */
        .hero-wrap {
          position: relative;
          min-height: 92vh;
          display: flex;
          align-items: center;
          padding: 80px 48px 60px;
          overflow: hidden;
        }
        .hero-bg {
          position: absolute; inset: 0; z-index: 0;
          background: radial-gradient(ellipse 80% 60% at 60% 40%, rgba(108,143,248,0.09) 0%, transparent 60%),
                      radial-gradient(ellipse 50% 50% at 10% 80%, rgba(167,139,250,0.07) 0%, transparent 55%),
                      var(--bg);
        }
        /* animated grid lines */
        .hero-grid {
          position: absolute; inset: 0; z-index: 0;
          background-image:
            linear-gradient(rgba(99,130,220,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99,130,220,0.04) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse 80% 70% at 50% 50%, black 30%, transparent 100%);
        }
        /* floating orbs */
        .orb {
          position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none; z-index: 0;
          animation: orbFloat 8s ease-in-out infinite alternate;
        }
        .orb1 { width: 500px; height: 500px; top: -120px; right: -80px; background: radial-gradient(circle, rgba(108,143,248,0.12), transparent 70%); }
        .orb2 { width: 350px; height: 350px; bottom: -80px; left: 5%; background: radial-gradient(circle, rgba(167,139,250,0.1), transparent 70%); animation-delay: -3s; }
        @keyframes orbFloat { from { transform: translate(0,0) scale(1); } to { transform: translate(20px, -30px) scale(1.05); } }

        .hero-inner {
          position: relative; z-index: 1;
          max-width: 1200px; margin: 0 auto; width: 100%;
          display: flex; align-items: center; gap: 60px;
        }

        /* LEFT */
        .hero-left { flex: 1; max-width: 580px; }
        .hero-pill {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 6px 16px; border-radius: 40px;
          background: rgba(108,143,248,0.08);
          border: 1px solid rgba(108,143,248,0.2);
          font-size: 0.75rem; font-weight: 600; letter-spacing: 0.08em;
          text-transform: uppercase; color: var(--accent);
          margin-bottom: 28px;
          animation: fadeUp 0.6s ease both;
        }
        .pill-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 8px var(--accent); animation: blink 2s infinite; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }

        .hero-title {
          font-family: var(--fd);
          font-size: clamp(2.4rem, 5vw, 3.8rem);
          font-weight: 800;
          line-height: 1.08;
          letter-spacing: -0.03em;
          color: #fff;
          margin-bottom: 24px;
          animation: fadeUp 0.7s 0.1s ease both;
        }
        .hero-title-accent {
          background: linear-gradient(135deg, #6c8ff8 0%, #a78bfa 50%, #f472b6 100%);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
          display: block;
        }

        .hero-meta {
          display: flex; flex-direction: column; gap: 10px;
          margin-bottom: 36px;
          animation: fadeUp 0.7s 0.2s ease both;
        }
        .hero-meta-item {
          display: flex; align-items: center; gap: 10px;
          font-size: 0.875rem; color: var(--dim);
        }
        .meta-icon-wrap {
          width: 30px; height: 30px; border-radius: 8px;
          background: rgba(108,143,248,0.1);
          border: 1px solid rgba(108,143,248,0.15);
          display: flex; align-items: center; justify-content: center;
          color: var(--accent); flex-shrink: 0;
        }

        .hero-cta { animation: fadeUp 0.7s 0.3s ease both; }
        .btn-glow {
          display: inline-flex; align-items: center; gap: 10px;
          padding: 15px 34px; border-radius: 14px;
          background: linear-gradient(135deg, #4f72f0, #7c56f5);
          color: #fff; font-weight: 700; font-size: 0.95rem;
          border: none; cursor: pointer;
          box-shadow: 0 0 0 1px rgba(108,143,248,0.3), 0 8px 32px rgba(79,114,240,0.4);
          transition: all 0.25s;
          position: relative; overflow: hidden;
        }
        .btn-glow::before {
          content: ''; position: absolute; inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.15), transparent);
          opacity: 0; transition: opacity 0.2s;
        }
        .btn-glow:hover { transform: translateY(-2px); box-shadow: 0 0 0 1px rgba(108,143,248,0.4), 0 16px 48px rgba(79,114,240,0.5); }
        .btn-glow:hover::before { opacity: 1; }
        .btn-arrow { font-size: 1.1rem; transition: transform 0.2s; }
        .btn-glow:hover .btn-arrow { transform: translateX(4px); }

        /* RIGHT — tilt card */
        .hero-right { flex-shrink: 0; animation: fadeUp 0.8s 0.2s ease both; }
        .tilt-card {
          position: relative;
          border-radius: 24px;
          padding: 3px;
          background: linear-gradient(135deg, rgba(108,143,248,0.4), rgba(167,139,250,0.2), rgba(244,114,182,0.2));
          box-shadow: 0 30px 80px rgba(0,0,0,0.5), 0 0 60px rgba(108,143,248,0.15);
        }
        .tilt-inner {
          background: linear-gradient(145deg, #0d1428, #111c38);
          border-radius: 22px;
          padding: 24px;
          display: flex; align-items: center; justify-content: center;
        }
        .hero-img {
          width: 280px; height: auto;
          filter: drop-shadow(0 20px 40px rgba(108,143,248,0.3));
          transition: transform 0.3s;
        }

        /* stats strip */
        .stats-strip {
          display: flex; gap: 28px;
          margin-top: 44px;
          padding-top: 28px;
          border-top: 1px solid var(--border);
          animation: fadeUp 0.7s 0.4s ease both;
        }
        .stat-item { text-align: left; }
        .stat-num {
          font-size: 1.7rem; font-weight: 800;
          background: linear-gradient(90deg, #6c8ff8, #a78bfa);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
          line-height: 1;
        }
        .stat-lbl { font-size: 0.72rem; color: var(--muted); font-weight: 500; letter-spacing: 0.04em; margin-top: 4px; }
        .stat-div { width: 1px; background: var(--border); align-self: stretch; }

        /* ── SECTION WRAPPER ── */
        .section-wrap { max-width: 1200px; margin: 0 auto; padding: 0 48px 80px; }

        /* ── SUMMARY BANNER ── */
        .summary-card {
          position: relative; overflow: hidden;
          border-radius: 24px; padding: 56px 48px;
          margin-bottom: 64px;
          background: linear-gradient(135deg, #0d1830 0%, #121d3a 50%, #0f1628 100%);
          border: 1px solid rgba(108,143,248,0.15);
          text-align: center;
          animation: fadeUp 0.6s ease both;
        }
        .summary-card::before {
          content: ''; position: absolute;
          top: -60px; left: 50%; transform: translateX(-50%);
          width: 400px; height: 200px;
          background: radial-gradient(ellipse, rgba(108,143,248,0.12), transparent 70%);
          pointer-events: none;
        }
        .summary-eyebrow {
          display: inline-block; font-size: 0.7rem; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: var(--accent); margin-bottom: 16px;
          padding: 4px 14px; border-radius: 20px;
          background: rgba(108,143,248,0.08); border: 1px solid rgba(108,143,248,0.2);
        }
        .summary-title {
          font-family: var(--fd); font-size: 2rem; font-weight: 800;
          color: #fff; margin-bottom: 16px; letter-spacing: -0.02em;
        }
        .summary-text { font-size: 1.05rem; color: var(--dim); max-width: 680px; margin: 0 auto; line-height: 1.75; }

        /* ── FEATURES GRID ── */
        .section-label {
          font-size: 0.7rem; font-weight: 700; letter-spacing: 0.12em;
          text-transform: uppercase; color: var(--accent); margin-bottom: 12px;
        }
        .section-title {
          font-family: var(--fd); font-size: 1.9rem; font-weight: 800;
          color: #fff; letter-spacing: -0.02em; margin-bottom: 40px;
        }
        .features-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 20px; margin-bottom: 64px;
        }
        .feature-card {
          padding: 28px;
          border-radius: 20px;
          border: 1px solid var(--border);
          background: var(--surface);
          display: flex; gap: 20px;
          transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
          cursor: default;
        }
        .feature-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        }
        .feat-icon {
          width: 50px; height: 50px; border-radius: 14px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          transition: box-shadow 0.2s;
        }
        .feature-card:hover .feat-icon { box-shadow: 0 0 20px var(--icon-glow); }
        .feat-title { font-size: 1rem; font-weight: 700; color: #fff; margin-bottom: 8px; }
        .feat-desc { font-size: 0.85rem; color: var(--dim); line-height: 1.65; }

        /* ── TECH CARDS ── */
        .tech-section {
          border-radius: 24px; padding: 48px;
          background: var(--surface);
          border: 1px solid var(--border);
          margin-bottom: 64px;
        }
        .tech-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-top: 36px; }
        .tech-card {
          padding: 28px 24px; border-radius: 18px; text-align: center;
          background: var(--surface2); border: 1px solid var(--border);
          transition: transform 0.2s, border-color 0.2s;
        }
        .tech-card:hover { transform: translateY(-4px); border-color: rgba(108,143,248,0.3); }
        .tech-icon-wrap {
          width: 64px; height: 64px; border-radius: 18px;
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 20px; box-shadow: 0 8px 24px rgba(0,0,0,0.3);
        }
        .tech-title { font-size: 0.95rem; font-weight: 700; color: #fff; margin-bottom: 10px; }
        .tech-desc { font-size: 0.8rem; color: var(--muted); line-height: 1.6; }

        /* ── AUDIENCE ── */
        .audience-section {
          border-radius: 24px; padding: 48px;
          background: linear-gradient(135deg, #080f1f, #0d1428);
          border: 1px solid var(--border);
        }
        .audience-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-top: 36px 0 32px; }
        .audience-card {
          padding: 28px 20px; border-radius: 18px; text-align: center;
          border: 1px solid var(--border); background: var(--surface2);
          transition: transform 0.2s, border-color 0.2s;
        }
        .audience-card:hover { transform: translateY(-4px); }
        .aud-icon {
          width: 52px; height: 52px; border-radius: 14px;
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 16px;
        }
        .aud-title { font-size: 0.9rem; font-weight: 700; color: #fff; margin-bottom: 4px; }
        .aud-sub { font-size: 0.75rem; color: var(--muted); }

        .tagline-box {
          margin-top: 32px; padding: 24px 32px;
          border-radius: 16px;
          background: rgba(108,143,248,0.05);
          border: 1px solid rgba(108,143,248,0.15);
          text-align: center;
        }
        .tagline-text { font-size: 0.95rem; color: var(--dim); line-height: 1.7; font-weight: 500; }
        .tagline-text span { color: var(--accent); font-weight: 600; }

        @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }

        /* ── RESPONSIVE ── */
        @media (max-width: 960px) {
          .hero-wrap { padding: 60px 28px 40px; }
          .hero-inner { flex-direction: column; gap: 40px; text-align: center; }
          .hero-meta { align-items: center; }
          .stats-strip { justify-content: center; }
          .features-grid { grid-template-columns: 1fr; }
          .tech-grid { grid-template-columns: 1fr; }
          .audience-grid { grid-template-columns: repeat(2, 1fr); }
          .section-wrap { padding: 0 24px 60px; }
          .tech-section, .audience-section { padding: 32px 24px; }
          .summary-card { padding: 36px 24px; }
        }
        @media (max-width: 560px) {
          .hero-title { font-size: 2rem; }
          .audience-grid { grid-template-columns: 1fr 1fr; }
          .stats-strip { flex-wrap: wrap; gap: 16px; }
        }
      `}</style>

      <div className="hs-root">
        {/* ── HERO ── */}
        <div className="hero-wrap">
          <div className="hero-bg" />
          <div className="hero-grid" />
          <div className="orb orb1" />
          <div className="orb orb2" />

          <div className="hero-inner">
            {/* Left */}
            <div className="hero-left">
              <div className="hero-pill">
                <span className="pill-dot" />
                AI Healthcare Platform
              </div>

              <h1 className="hero-title">
                Intelligent Medical Help,
                <span className="hero-title-accent">Anytime. Anywhere.</span>
              </h1>

              <div className="hero-meta">
                <div className="hero-meta-item">
                  <div className="meta-icon-wrap">
                    <ShieldCheck size={15} />
                  </div>
                  AI-Powered Diagnostics & Solutions
                </div>
                <div className="hero-meta-item">
                  <div className="meta-icon-wrap">
                    <CalendarDays size={15} />
                  </div>
                  {today}
                </div>
                <div className="hero-meta-item">
                  <div className="meta-icon-wrap">
                    <Clock3 size={15} />
                  </div>
                  2 min read
                </div>
              </div>

              <div className="hero-cta">
                <button
                  className="btn-glow"
                  onClick={() => setIsLoginOpen(true)}
                >
                  Get Started Free
                  <span className="btn-arrow">→</span>
                </button>
              </div>

              <div className="stats-strip">
                <div className="stat-item">
                  <div className="stat-num">98%</div>
                  <div className="stat-lbl">Accuracy Rate</div>
                </div>
                <div className="stat-div" />
                <div className="stat-item">
                  <div className="stat-num">65%</div>
                  <div className="stat-lbl">Less Overhead</div>
                </div>
                <div className="stat-div" />
                <div className="stat-item">
                  <div className="stat-num">24/7</div>
                  <div className="stat-lbl">Always On</div>
                </div>
                <div className="stat-div" />
                <div className="stat-item">
                  <div className="stat-num">40%+</div>
                  <div className="stat-lbl">Patient Satisfaction</div>
                </div>
              </div>
            </div>

            {/* Right — tilt image card */}
            <div className="hero-right">
              <div className="tilt-card" ref={tiltRef}>
                <div className="tilt-inner">
                  <img
                    src="https://static.vecteezy.com/system/resources/previews/054/587/264/non_2x/isolated-ai-chatbot-interaction-a-design-innovation-free-png.png"
                    alt="Healthcare AI Chatbot"
                    className="hero-img"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── CONTENT SECTIONS ── */}
        <div className="section-wrap">
          {/* Summary */}
          <div className="summary-card">
            <div className="summary-eyebrow">Healthcare AI Revolution 2025</div>
            <h2 className="summary-title">
              Transforming Patient Care at Scale
            </h2>
            <p className="summary-text">
              Our comprehensive analysis of AI-powered healthcare chatbots
              reveals a transformative shift in patient care delivery —
              combining cutting-edge technology with unparalleled security and
              user experience.
            </p>
          </div>

          {/* Features */}
          <div style={{ marginBottom: 64 }}>
            <div className="section-label">Core Capabilities</div>
            <div className="section-title">Built for Modern Healthcare</div>
            <div className="features-grid">
              {features.map((f, i) => {
                const c = colorMap[f.color];
                return (
                  <div
                    key={i}
                    className="feature-card"
                    style={{
                      "--icon-glow": c.glow,
                      animationDelay: `${i * 0.1}s`,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = c.border;
                      e.currentTarget.style.boxShadow = `0 20px 60px rgba(0,0,0,0.3), 0 0 0 1px ${c.border}`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "";
                      e.currentTarget.style.boxShadow = "";
                    }}
                  >
                    <div
                      className="feat-icon"
                      style={{
                        background: c.bg,
                        border: `1px solid ${c.border}`,
                        color: c.text,
                      }}
                    >
                      {f.icon}
                    </div>
                    <div>
                      <div className="feat-title">{f.title}</div>
                      <div className="feat-desc">{f.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tech */}
          <div className="tech-section">
            <div className="section-label">Technology Stack</div>
            <div className="section-title" style={{ marginBottom: 0 }}>
              Technical Innovation & Capabilities
            </div>
            <div className="tech-grid">
              {techCards.map((t, i) => (
                <div className="tech-card" key={i}>
                  <div
                    className={`tech-icon-wrap bg-gradient-to-br ${t.gradient}`}
                  >
                    {t.icon}
                  </div>
                  <div className="tech-title">{t.title}</div>
                  <div className="tech-desc">{t.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Audience */}
          <div className="audience-section" style={{ marginTop: 24 }}>
            <div className="section-label">Who It's For</div>
            <div className="section-title" style={{ marginBottom: 32 }}>
              Designed for Healthcare Innovation
            </div>
            <div
              className="audience-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4,1fr)",
                gap: 20,
                marginBottom: 32,
              }}
            >
              {audience.map((a, i) => {
                const c = colorMap[a.color];
                return (
                  <div
                    className="audience-card"
                    key={i}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = c.border;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "";
                    }}
                  >
                    <div
                      className="aud-icon"
                      style={{
                        background: c.bg,
                        border: `1px solid ${c.border}`,
                      }}
                    >
                      <svg
                        className="w-6 h-6"
                        style={{ color: c.text, width: 24, height: 24 }}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d={a.icon}
                        />
                      </svg>
                    </div>
                    <div className="aud-title">{a.label}</div>
                    <div className="aud-sub">{a.sub}</div>
                  </div>
                );
              })}
            </div>

            <div className="tagline-box">
              <p className="tagline-text">
                Our evaluation framework assesses solutions across{" "}
                <span>accuracy</span>, <span>scalability</span>,{" "}
                <span>integration capabilities</span>,{" "}
                <span>user experience</span>, and{" "}
                <span>regulatory compliance</span> — guiding your digital
                transformation.
              </p>
            </div>
          </div>
        </div>

        {isLoginOpen && <LoginModal onClose={() => setIsLoginOpen(false)} />}
      </div>
    </>
  );
};

export default HeroSection;
