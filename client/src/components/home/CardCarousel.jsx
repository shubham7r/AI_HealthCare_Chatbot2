import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Zap,
  Shield,
  Clock,
  Users,
} from "lucide-react";

const stats = [
  {
    icon: <Zap size={22} />,
    value: "40%",
    label: "Efficiency Gain",
    color: "blue",
  },
  {
    icon: <Users size={22} />,
    value: "50K+",
    label: "Patients Served",
    color: "emerald",
  },
  {
    icon: <Shield size={22} />,
    value: "HIPAA",
    label: "Compliant",
    color: "violet",
  },
  {
    icon: <Clock size={22} />,
    value: "24/7",
    label: "Support",
    color: "amber",
  },
];

const colorMap = {
  blue: {
    bg: "rgba(108,143,248,0.1)",
    border: "rgba(108,143,248,0.22)",
    text: "#6c8ff8",
    glow: "rgba(108,143,248,0.18)",
  },
  teal: {
    bg: "rgba(20,184,166,0.1)",
    border: "rgba(20,184,166,0.22)",
    text: "#14b8a6",
    glow: "rgba(20,184,166,0.18)",
  },
  violet: {
    bg: "rgba(139,92,246,0.1)",
    border: "rgba(139,92,246,0.22)",
    text: "#8b5cf6",
    glow: "rgba(139,92,246,0.18)",
  },
  amber: {
    bg: "rgba(245,158,11,0.1)",
    border: "rgba(245,158,11,0.22)",
    text: "#f59e0b",
    glow: "rgba(245,158,11,0.18)",
  },
  rose: {
    bg: "rgba(244,63,94,0.1)",
    border: "rgba(244,63,94,0.22)",
    text: "#f43f5e",
    glow: "rgba(244,63,94,0.18)",
  },
  emerald: {
    bg: "rgba(16,185,129,0.1)",
    border: "rgba(16,185,129,0.22)",
    text: "#10b981",
    glow: "rgba(16,185,129,0.18)",
  },
};

const COLORS = ["blue", "teal", "violet", "amber", "rose", "emerald"];

const CardCarousel = ({ cards = [] }) => {
  const [current, setCurrent] = useState(0);
  const [hovered, setHovered] = useState(null);
  const [paused, setPaused] = useState(false);
  const [perView, setPerView] = useState(3);
  const timerRef = useRef(null);

  // Responsive perView
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setPerView(w < 640 ? 1 : w < 1024 ? 2 : 3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = Math.max(0, cards.length - perView);

  const goNext = useCallback(
    () => setCurrent((v) => (v >= maxIndex ? 0 : v + 1)),
    [maxIndex],
  );
  const goPrev = useCallback(
    () => setCurrent((v) => (v <= 0 ? maxIndex : v - 1)),
    [maxIndex],
  );

  // Autoplay
  useEffect(() => {
    if (paused || cards.length === 0) return;
    timerRef.current = setInterval(goNext, 4500);
    return () => clearInterval(timerRef.current);
  }, [paused, goNext, cards.length]);

  const cardWidth = perView === 1 ? 100 : perView === 2 ? 50 : 33.333;
  const gap = 20;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap');

        .cc-root {
          font-family: 'Outfit', sans-serif;
          background: #03060f;
          padding: 80px 32px;
          position: relative;
          overflow: hidden;
        }
        .cc-root::before {
          content: ''; position: absolute;
          top: -120px; left: 50%; transform: translateX(-50%);
          width: 700px; height: 400px;
          background: radial-gradient(ellipse, rgba(108,143,248,0.07), transparent 65%);
          pointer-events: none;
        }
        .cc-root::after {
          content: ''; position: absolute;
          bottom: -100px; right: -80px;
          width: 400px; height: 400px;
          background: radial-gradient(circle, rgba(20,184,166,0.06), transparent 70%);
          border-radius: 50%; pointer-events: none;
        }

        .cc-inner { max-width: 1200px; margin: 0 auto; position: relative; z-index: 1; }

        /* HEADER */
        .cc-header { text-align: center; margin-bottom: 48px; }
        .cc-eyebrow {
          display: inline-flex; align-items: center; gap: 7px;
          font-size: 0.7rem; font-weight: 700; letter-spacing: 0.12em;
          text-transform: uppercase; color: #6c8ff8;
          padding: 5px 16px; border-radius: 20px;
          background: rgba(108,143,248,0.08); border: 1px solid rgba(108,143,248,0.2);
          margin-bottom: 18px;
        }
        .cc-eyebrow-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #6c8ff8; box-shadow: 0 0 8px #6c8ff8;
          animation: ccBlink 2s infinite;
        }
        @keyframes ccBlink { 0%,100%{opacity:1} 50%{opacity:.3} }
        .cc-title {
          font-size: clamp(1.8rem, 4vw, 2.9rem); font-weight: 800;
          color: #fff; letter-spacing: -0.03em; line-height: 1.1;
          margin-bottom: 14px;
        }
        .cc-title span {
          background: linear-gradient(135deg, #6c8ff8, #a78bfa, #f472b6);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .cc-subtitle {
          font-size: 1rem; color: #6b7a99;
          max-width: 600px; margin: 0 auto; line-height: 1.7;
        }

        /* STATS */
        .cc-stats {
          display: grid; grid-template-columns: repeat(4,1fr);
          gap: 16px; margin-bottom: 52px;
        }
        .cc-stat {
          background: #080f1f;
          border: 1px solid rgba(99,130,220,0.12);
          border-radius: 18px; padding: 22px 16px; text-align: center;
          transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
          cursor: default;
        }
        .cc-stat:hover { transform: translateY(-3px); }
        .cc-stat-icon {
          width: 46px; height: 46px; border-radius: 13px;
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 12px;
          transition: transform 0.2s;
        }
        .cc-stat:hover .cc-stat-icon { transform: scale(1.1); }
        .cc-stat-value {
          font-size: 1.6rem; font-weight: 800; color: #fff;
          letter-spacing: -0.02em; line-height: 1;
        }
        .cc-stat-label { font-size: 0.75rem; color: #6b7a99; margin-top: 4px; font-weight: 500; }

        /* CAROUSEL WRAPPER */
        .cc-carousel-wrap { position: relative; }
        .cc-track-outer { overflow: hidden; border-radius: 4px; }
        .cc-track {
          display: flex;
          gap: ${gap}px;
          transition: transform 0.48s cubic-bezier(0.25,1,0.5,1);
        }

        /* CARD */
        .cc-card {
          border-radius: 22px;
          background: #080f1f;
          border: 1px solid rgba(99,130,220,0.12);
          overflow: hidden;
          display: flex; flex-direction: column;
          cursor: pointer;
          transition: transform 0.3s, border-color 0.3s, box-shadow 0.3s;
          flex-shrink: 0;
        }
        .cc-card:hover { transform: translateY(-7px); }

        .cc-img-wrap { position: relative; overflow: hidden; height: 200px; }
        .cc-img-wrap img {
          width: 100%; height: 100%; object-fit: cover; display: block;
          transition: transform 0.55s ease;
        }
        .cc-card:hover .cc-img-wrap img { transform: scale(1.08); }
        .cc-img-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to bottom, transparent 25%, #080f1f 100%);
        }

        /* arrow-in-image */
        .cc-img-arrow {
          position: absolute; bottom: 14px; right: 14px;
          width: 34px; height: 34px; border-radius: 10px;
          background: rgba(255,255,255,0.12);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255,255,255,0.15);
          display: flex; align-items: center; justify-content: center;
          opacity: 0; transform: translateY(6px);
          transition: opacity 0.25s, transform 0.25s;
        }
        .cc-card:hover .cc-img-arrow { opacity: 1; transform: translateY(0); }

        /* tag */
        .cc-tag {
          position: absolute; top: 14px; left: 14px;
          font-size: 0.63rem; font-weight: 700; letter-spacing: 0.08em;
          text-transform: uppercase; padding: 4px 10px; border-radius: 8px;
          border: 1px solid; backdrop-filter: blur(8px);
        }

        .cc-card-body { padding: 18px 22px 22px; flex: 1; display: flex; flex-direction: column; }
        .cc-card-title {
          font-size: 1rem; font-weight: 800; color: #e2e8f0;
          letter-spacing: -0.01em; margin-bottom: 8px; line-height: 1.25;
          transition: color 0.2s;
        }
        .cc-card:hover .cc-card-title { color: #fff; }
        .cc-card-desc {
          font-size: 0.82rem; color: #6b7a99; line-height: 1.65; flex: 1;
          margin-bottom: 16px;
        }
        .cc-card-link {
          display: inline-flex; align-items: center; gap: 5px;
          font-size: 0.78rem; font-weight: 700;
          opacity: 0.8; transition: gap 0.2s, opacity 0.2s;
        }
        .cc-card:hover .cc-card-link { gap: 9px; opacity: 1; }

        /* bottom strip */
        .cc-card-strip { height: 2px; opacity: 0; transition: opacity 0.3s; }
        .cc-card:hover .cc-card-strip { opacity: 1; }

        /* NAV ARROWS */
        .cc-arrow {
          position: absolute; top: 50%; transform: translateY(-50%);
          width: 46px; height: 46px; border-radius: 14px; z-index: 10;
          display: flex; align-items: center; justify-content: center;
          background: rgba(8,15,31,0.85);
          border: 1px solid rgba(99,130,220,0.2);
          color: #6b7a99; cursor: pointer;
          backdrop-filter: blur(12px);
          transition: all 0.2s;
          box-shadow: 0 8px 24px rgba(0,0,0,0.4);
        }
        .cc-arrow:hover:not(:disabled) {
          background: rgba(108,143,248,0.15);
          border-color: rgba(108,143,248,0.35);
          color: #fff; transform: translateY(-50%) scale(1.06);
        }
        .cc-arrow:disabled { opacity: 0.25; cursor: not-allowed; }
        .cc-arrow-left  { left:  -22px; }
        .cc-arrow-right { right: -22px; }

        /* DOTS */
        .cc-dots {
          display: flex; justify-content: center; align-items: center;
          gap: 7px; margin-top: 32px;
        }
        .cc-dot {
          height: 4px; border-radius: 2px;
          background: rgba(255,255,255,0.1);
          transition: width 0.3s, background 0.3s;
          cursor: pointer;
        }
        .cc-dot.active  { background: #6c8ff8; width: 28px; }
        .cc-dot:not(.active) { width: 8px; }
        .cc-dot:hover:not(.active) { background: rgba(108,143,248,0.35); }

        /* PROGRESS BAR */
        .cc-progress-wrap {
          height: 2px; background: rgba(255,255,255,0.05);
          border-radius: 1px; overflow: hidden; margin-top: 14px;
        }
        .cc-progress-bar {
          height: 100%; border-radius: 1px;
          background: linear-gradient(90deg, #6c8ff8, #a78bfa);
          transition: width 0.45s ease;
        }

        /* RESPONSIVE */
        @media (max-width: 1060px) { .cc-arrow-left { left: 0; } .cc-arrow-right { right: 0; } }
        @media (max-width: 900px) { .cc-stats { grid-template-columns: repeat(2,1fr); } }
        @media (max-width: 580px) {
          .cc-root { padding: 48px 16px; }
          .cc-stats { grid-template-columns: repeat(2,1fr); gap: 12px; }
          .cc-arrow { display: none; }
        }
      `}</style>

      <div
        className="cc-root"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="cc-inner">
          {/* Header */}
          <div className="cc-header">
            <div className="cc-eyebrow">
              <span className="cc-eyebrow-dot" />
              Enterprise Healthcare Solutions
            </div>
            <h2 className="cc-title">
              AI-Powered <span>Healthcare</span> Applications
            </h2>
            <p className="cc-subtitle">
              Discover how intelligent chatbots are transforming patient care,
              streamlining operations, and enhancing healthcare delivery across
              multiple specialties.
            </p>
          </div>

          {/* Stats bar */}
          <div className="cc-stats">
            {stats.map((s, i) => {
              const c = colorMap[s.color];
              return (
                <div
                  key={i}
                  className="cc-stat"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = c.border;
                    e.currentTarget.style.boxShadow = `0 12px 32px rgba(0,0,0,0.3), 0 0 20px ${c.glow}`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "";
                    e.currentTarget.style.boxShadow = "";
                  }}
                >
                  <div
                    className="cc-stat-icon"
                    style={{
                      background: c.bg,
                      color: c.text,
                      border: `1px solid ${c.border}`,
                    }}
                  >
                    {s.icon}
                  </div>
                  <div
                    className="cc-stat-value"
                    style={{
                      background: `linear-gradient(135deg, ${c.text}, ${c.text}bb)`,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {s.value}
                  </div>
                  <div className="cc-stat-label">{s.label}</div>
                </div>
              );
            })}
          </div>

          {/* Carousel */}
          <div className="cc-carousel-wrap">
            <div className="cc-track-outer">
              <div
                className="cc-track"
                style={{
                  transform: `translateX(calc(-${current} * (${cardWidth}% + ${gap}px)))`,
                }}
              >
                {cards.map((card, i) => {
                  const color = COLORS[i % COLORS.length];
                  const c = colorMap[color];
                  const isHov = hovered === i;
                  return (
                    <div
                      key={i}
                      className="cc-card"
                      style={{
                        width: `calc(${cardWidth}% - ${(gap * (perView - 1)) / perView}px)`,
                        borderColor: isHov ? c.border : "rgba(99,130,220,0.12)",
                        boxShadow: isHov
                          ? `0 24px 60px rgba(0,0,0,0.45), 0 0 0 1px ${c.border}, 0 0 40px ${c.glow}`
                          : "none",
                      }}
                      onMouseEnter={() => setHovered(i)}
                      onMouseLeave={() => setHovered(null)}
                    >
                      {/* Image */}
                      <div className="cc-img-wrap">
                        <img src={card.image} alt={card.title} loading="lazy" />
                        <div className="cc-img-overlay" />
                        <div
                          className="cc-tag"
                          style={{
                            background: c.bg,
                            color: c.text,
                            borderColor: c.border,
                          }}
                        >
                          {card.tag || `Series ${i + 1}`}
                        </div>
                        <div className="cc-img-arrow" style={{ color: c.text }}>
                          <ArrowRight size={14} />
                        </div>
                      </div>

                      {/* Body */}
                      <div className="cc-card-body">
                        <div className="cc-card-title">{card.title}</div>
                        <div className="cc-card-desc">{card.description}</div>

                        {card.features && (
                          <ul
                            style={{
                              marginBottom: 14,
                              display: "flex",
                              flexDirection: "column",
                              gap: 6,
                            }}
                          >
                            {card.features.slice(0, 3).map((f, fi) => (
                              <li
                                key={fi}
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 8,
                                  fontSize: "0.78rem",
                                  color: "#6b7a99",
                                }}
                              >
                                <span
                                  style={{
                                    width: 6,
                                    height: 6,
                                    borderRadius: "50%",
                                    background: c.text,
                                    flexShrink: 0,
                                    boxShadow: `0 0 6px ${c.glow}`,
                                  }}
                                />
                                {f}
                              </li>
                            ))}
                          </ul>
                        )}

                        <div className="cc-card-link" style={{ color: c.text }}>
                          Read more <ArrowRight size={13} />
                        </div>
                      </div>

                      {/* Bottom strip */}
                      <div
                        className="cc-card-strip"
                        style={{
                          background: `linear-gradient(90deg, ${c.text}, ${c.text}44)`,
                        }}
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Arrows */}
            <button
              className="cc-arrow cc-arrow-left"
              onClick={goPrev}
              disabled={cards.length <= perView}
              aria-label="Previous"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              className="cc-arrow cc-arrow-right"
              onClick={goNext}
              disabled={cards.length <= perView}
              aria-label="Next"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Dots */}
          <div className="cc-dots">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <div
                key={i}
                className={`cc-dot ${i === current ? "active" : ""}`}
                onClick={() => setCurrent(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>

          {/* Progress bar */}
          <div className="cc-progress-wrap">
            <div
              className="cc-progress-bar"
              style={{ width: `${((current + 1) / (maxIndex + 1)) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default CardCarousel;
