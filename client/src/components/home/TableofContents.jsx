import React, { useState } from "react";
import {
  Rocket,
  Lightbulb,
  ShieldCheck,
  ClipboardList,
  Star,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Calendar,
  MessageSquare,
} from "lucide-react";

const sections = [
  {
    title: "How Does Chatbot Improve Customer Support?",
    icon: <Rocket size={20} />,
    color: "blue",
    tag: "Support",
    bullets: [
      {
        label: "Faster Query Resolution",
        desc: "Cuts waiting times by instantly answering FAQs and symptom-related questions.",
      },
      {
        label: "Omnichannel Support",
        desc: "Works seamlessly across websites, mobile apps, and messaging platforms.",
      },
      {
        label: "Reduced Workload for Staff",
        desc: "Allows healthcare professionals to focus on critical cases while routine queries are automated.",
      },
      {
        label: "Improved Patient Satisfaction",
        desc: "Quick, accurate, and empathetic responses build trust and loyalty.",
      },
      {
        label: "Data-Driven Insights",
        desc: "Analyzes patient interactions to improve services and identify emerging needs.",
      },
    ],
    result:
      "Better healthcare experiences, happier patients, and more efficient hospital operations.",
  },
  {
    title: "What are the Use Cases of Chatbot?",
    icon: <Lightbulb size={20} />,
    color: "teal",
    tag: "Use Cases",
    bullets: [
      {
        label: "Symptom Checker",
        desc: "Helps patients assess symptoms and determine urgency level.",
      },
      {
        label: "Appointment Scheduling",
        desc: "Books, reschedules, and manages doctor appointments.",
      },
      {
        label: "Medication Reminders",
        desc: "Sends timely alerts for medication intake.",
      },
      {
        label: "Health Education",
        desc: "Provides reliable information about conditions and treatments.",
      },
      {
        label: "Post-Discharge Follow-up",
        desc: "Checks on patient recovery and medication adherence.",
      },
      {
        label: "Emergency Triage",
        desc: "Directs patients to appropriate care based on symptom severity.",
      },
      {
        label: "Insurance Queries",
        desc: "Answers questions about coverage and claims.",
      },
    ],
    result: "Transform patient engagement with intelligent automation.",
  },
  {
    title: "Challenges & How We Mitigate Them",
    icon: <ShieldCheck size={20} />,
    color: "violet",
    tag: "Challenges",
    bullets: [
      {
        label: "Data Security & Privacy",
        desc: "HIPAA-compliant encryption and secure data handling protocols protect sensitive patient health information.",
      },
      {
        label: "Maintaining Medical Accuracy",
        desc: "Integration with verified medical databases and clinician oversight ensures responses are safe.",
      },
      {
        label: "Complex Medical Queries",
        desc: "Advanced NLP trained on medical literature interprets nuanced symptoms and terminology.",
      },
      {
        label: "Patient Trust & Adoption",
        desc: "Clear communication about AI limitations and human escalation paths build confidence.",
      },
      {
        label: "System Integration",
        desc: "Flexible APIs and custom solutions connect seamlessly with EHRs and hospital management systems.",
      },
    ],
    result:
      "Every challenge has a proven solution — we've thought it through so you don't have to.",
  },
  {
    title: "How to Get Started with Healthcare Chatbot?",
    icon: <ClipboardList size={20} />,
    color: "amber",
    tag: "Getting Started",
    bullets: [
      {
        label: "1 · Assessment & Planning",
        desc: "Identify key use cases, define success metrics, and establish compliance requirements.",
      },
      {
        label: "2 · Platform Selection & Design",
        desc: "Design conversational flows and create empathetic, medically accurate response templates.",
      },
      {
        label: "3 · Development & Integration",
        desc: "Integrate with EHR systems, implement NLP, and set up security protocols.",
      },
      {
        label: "4 · Testing & Training",
        desc: "Conduct rigorous testing with medical professionals and validate responses for accuracy.",
      },
      {
        label: "5 · Launch & Optimization",
        desc: "Start with a pilot, monitor metrics continuously, and iterate based on feedback.",
      },
    ],
    result:
      "A structured, low-risk rollout that gets you to go-live with confidence.",
  },
  {
    title: "How Can Exotel Transform Your Healthcare Business?",
    icon: <Star size={20} />,
    color: "rose",
    tag: "Exotel",
    bullets: [
      {
        label: "Unified Communication",
        desc: "Seamless voice, SMS, and chatbot integration with multi-language support.",
      },
      {
        label: "Advanced Analytics",
        desc: "Real-time monitoring and predictive analytics for demand forecasting.",
      },
      {
        label: "Enterprise-Grade Security",
        desc: "HIPAA and GDPR compliant with end-to-end encryption.",
      },
      {
        label: "Scalable Infrastructure",
        desc: "Cloud-based platform with 99.9% uptime handling high inquiry volumes.",
      },
      {
        label: "Proven Healthcare Expertise",
        desc: "Successful implementations with a dedicated healthcare team.",
      },
    ],
    result:
      "Industry-leading communication infrastructure purpose-built for healthcare.",
  },
];

const colorMap = {
  blue: {
    bg: "rgba(108,143,248,0.1)",
    border: "rgba(108,143,248,0.25)",
    text: "#6c8ff8",
    glow: "rgba(108,143,248,0.15)",
    tag: "rgba(108,143,248,0.12)",
  },
  teal: {
    bg: "rgba(20,184,166,0.1)",
    border: "rgba(20,184,166,0.25)",
    text: "#14b8a6",
    glow: "rgba(20,184,166,0.12)",
    tag: "rgba(20,184,166,0.12)",
  },
  violet: {
    bg: "rgba(139,92,246,0.1)",
    border: "rgba(139,92,246,0.25)",
    text: "#8b5cf6",
    glow: "rgba(139,92,246,0.12)",
    tag: "rgba(139,92,246,0.12)",
  },
  amber: {
    bg: "rgba(245,158,11,0.1)",
    border: "rgba(245,158,11,0.25)",
    text: "#f59e0b",
    glow: "rgba(245,158,11,0.12)",
    tag: "rgba(245,158,11,0.12)",
  },
  rose: {
    bg: "rgba(244,63,94,0.1)",
    border: "rgba(244,63,94,0.25)",
    text: "#f43f5e",
    glow: "rgba(244,63,94,0.12)",
    tag: "rgba(244,63,94,0.12)",
  },
};

const TableOfContents = () => {
  const [selected, setSelected] = useState(0);
  const c = colorMap[sections[selected].color];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap');

        :root {
          --bg:      #03060f;
          --surface: #080f1f;
          --surface2:#0d1628;
          --border:  rgba(99,130,220,0.12);
          --text:    #e2e8f0;
          --muted:   #6b7a99;
          --dim:     #94a3b8;
        }

        .toc-root {
          font-family: 'Outfit', sans-serif;
          background: var(--bg);
          padding: 80px 32px;
          position: relative;
          overflow: hidden;
        }

        /* ambient orbs */
        .toc-root::before {
          content: ''; position: absolute;
          top: -150px; right: -150px;
          width: 500px; height: 500px;
          background: radial-gradient(circle, rgba(108,143,248,0.07), transparent 70%);
          border-radius: 50%; pointer-events: none;
        }
        .toc-root::after {
          content: ''; position: absolute;
          bottom: -150px; left: -100px;
          width: 400px; height: 400px;
          background: radial-gradient(circle, rgba(20,184,166,0.06), transparent 70%);
          border-radius: 50%; pointer-events: none;
        }

        .toc-inner { max-width: 1200px; margin: 0 auto; position: relative; z-index: 1; }

        /* HEADER */
        .toc-header { text-align: center; margin-bottom: 56px; }
        .toc-eyebrow {
          display: inline-block; font-size: 0.7rem; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: #6c8ff8; padding: 4px 14px; border-radius: 20px;
          background: rgba(108,143,248,0.08); border: 1px solid rgba(108,143,248,0.2);
          margin-bottom: 16px;
        }
        .toc-title {
          font-size: clamp(1.8rem, 4vw, 2.8rem); font-weight: 800;
          color: #fff; letter-spacing: -0.03em; line-height: 1.1;
          margin-bottom: 14px;
        }
        .toc-title span {
          background: linear-gradient(135deg, #6c8ff8, #a78bfa);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .toc-subtitle { font-size: 1rem; color: var(--dim); max-width: 580px; margin: 0 auto; line-height: 1.7; }

        /* LAYOUT */
        .toc-layout {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 24px;
          align-items: start;
        }

        /* SIDEBAR */
        .toc-sidebar {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 22px;
          padding: 20px;
          position: sticky;
          top: 88px;
        }
        .toc-sidebar-label {
          font-size: 0.68rem; font-weight: 700; letter-spacing: 0.1em;
          text-transform: uppercase; color: var(--muted);
          padding: 0 4px; margin-bottom: 12px;
          display: flex; align-items: center; gap: 8px;
        }
        .toc-sidebar-label::after {
          content: ''; flex: 1; height: 1px; background: var(--border);
        }
        .toc-nav-btn {
          width: 100%; display: flex; align-items: center; gap: 12px;
          padding: 12px 14px; border-radius: 14px; margin-bottom: 4px;
          background: transparent; border: 1px solid transparent;
          cursor: pointer; transition: all 0.2s; text-align: left;
          font-family: 'Outfit', sans-serif;
        }
        .toc-nav-btn:hover { background: rgba(255,255,255,0.04); }
        .toc-nav-btn.active { border-color: var(--active-border); background: var(--active-bg); }
        .toc-nav-icon {
          width: 34px; height: 34px; border-radius: 10px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          transition: transform 0.2s;
        }
        .toc-nav-btn:hover .toc-nav-icon { transform: scale(1.08); }
        .toc-nav-text { font-size: 0.8rem; font-weight: 600; color: var(--dim); line-height: 1.35; }
        .toc-nav-btn.active .toc-nav-text { color: #fff; }
        .toc-nav-indicator {
          width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; margin-left: auto;
          opacity: 0; transition: opacity 0.2s;
        }
        .toc-nav-btn.active .toc-nav-indicator { opacity: 1; }

        /* CONTENT CARD */
        .toc-content {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 22px;
          overflow: hidden;
          transition: border-color 0.3s;
        }

        /* gradient top strip on content */
        .toc-content-strip { height: 3px; transition: background 0.3s; }

        .toc-content-head {
          padding: 32px 36px 24px;
          border-bottom: 1px solid var(--border);
          display: flex; align-items: flex-start; gap: 16px;
        }
        .toc-content-icon {
          width: 50px; height: 50px; border-radius: 14px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          transition: box-shadow 0.3s;
        }
        .toc-tag {
          display: inline-block; font-size: 0.68rem; font-weight: 700;
          letter-spacing: 0.08em; text-transform: uppercase;
          padding: 3px 10px; border-radius: 6px; margin-bottom: 6px;
        }
        .toc-content-title {
          font-size: 1.35rem; font-weight: 800; color: #fff; letter-spacing: -0.02em; line-height: 1.2;
        }

        /* bullets */
        .toc-bullets { padding: 28px 36px; display: flex; flex-direction: column; gap: 14px; }
        .toc-bullet {
          display: flex; align-items: flex-start; gap: 14px;
          padding: 16px 18px; border-radius: 14px;
          background: var(--surface2); border: 1px solid var(--border);
          transition: border-color 0.2s, transform 0.2s;
          animation: tocBulletIn 0.3s ease both;
        }
        .toc-bullet:hover { transform: translateX(4px); }
        @keyframes tocBulletIn {
          from { opacity:0; transform: translateX(-10px); }
          to   { opacity:1; transform: translateX(0); }
        }
        .toc-bullet-dot {
          width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; margin-top: 6px;
        }
        .toc-bullet-label {
          font-size: 0.9rem; font-weight: 700; color: #e2e8f0; margin-bottom: 3px;
        }
        .toc-bullet-desc { font-size: 0.82rem; color: var(--dim); line-height: 1.6; }

        /* result banner */
        .toc-result {
          margin: 0 36px 28px;
          padding: 16px 20px; border-radius: 14px;
          display: flex; align-items: center; gap: 12px;
          font-size: 0.85rem; font-weight: 600; color: #e2e8f0;
          transition: background 0.3s, border-color 0.3s;
          border: 1px solid;
        }
        .toc-result-icon { font-size: 1.1rem; flex-shrink: 0; }

        /* FOOTER NAV */
        .toc-footer {
          padding: 20px 36px 28px;
          border-top: 1px solid var(--border);
          display: flex; align-items: center; justify-content: space-between;
          flex-wrap: wrap; gap: 12px;
        }
        .toc-counter { font-size: 0.78rem; color: var(--muted); font-weight: 500; }
        .toc-progress {
          flex: 1; max-width: 180px; height: 4px;
          background: rgba(255,255,255,0.06); border-radius: 2px; overflow: hidden;
        }
        .toc-progress-bar { height: 100%; border-radius: 2px; transition: width 0.3s ease; }
        .toc-nav-btns { display: flex; gap: 8px; }
        .toc-arrow-btn {
          display: flex; align-items: center; gap: 6px;
          padding: 9px 18px; border-radius: 12px;
          font-size: 0.82rem; font-weight: 700;
          cursor: pointer; transition: all 0.2s;
          font-family: 'Outfit', sans-serif;
          border: 1px solid var(--border);
          background: var(--surface2); color: var(--dim);
        }
        .toc-arrow-btn:hover:not(:disabled) { color: #fff; border-color: rgba(99,130,220,0.3); background: rgba(255,255,255,0.06); transform: translateY(-1px); }
        .toc-arrow-btn:disabled { opacity: 0.35; cursor: not-allowed; }
        .toc-arrow-btn.primary {
          background: linear-gradient(135deg, #4f72f0, #7c56f5);
          border-color: transparent; color: #fff;
          box-shadow: 0 4px 14px rgba(79,114,240,0.35);
        }
        .toc-arrow-btn.primary:hover:not(:disabled) { box-shadow: 0 8px 24px rgba(79,114,240,0.5); }

        /* RESOURCE CARDS */
        .toc-resources { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 20px; }
        .toc-resource-card {
          padding: 22px; border-radius: 18px;
          border: 1px solid var(--border); background: var(--surface);
          cursor: pointer; transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
          display: flex; align-items: flex-start; gap: 14px;
        }
        .toc-resource-card:hover { transform: translateY(-3px); }
        .toc-resource-icon {
          width: 42px; height: 42px; border-radius: 12px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
        }
        .toc-resource-title { font-size: 0.9rem; font-weight: 700; color: #e2e8f0; margin-bottom: 5px; }
        .toc-resource-desc  { font-size: 0.78rem; color: var(--dim); line-height: 1.55; }
        .toc-resource-link  {
          display: inline-flex; align-items: center; gap: 4px;
          font-size: 0.75rem; font-weight: 700; margin-top: 8px;
          transition: gap 0.2s;
        }
        .toc-resource-card:hover .toc-resource-link { gap: 7px; }

        /* RESPONSIVE */
        @media (max-width: 900px) {
          .toc-layout { grid-template-columns: 1fr; }
          .toc-sidebar { position: static; }
          .toc-resources { grid-template-columns: 1fr; }
          .toc-content-head { padding: 24px 24px 18px; }
          .toc-bullets { padding: 20px 24px; }
          .toc-result { margin: 0 24px 20px; }
          .toc-footer { padding: 16px 24px 20px; }
        }
        @media (max-width: 560px) {
          .toc-root { padding: 48px 16px; }
          .toc-content-title { font-size: 1.1rem; }
          .toc-footer { flex-direction: column; align-items: stretch; }
          .toc-nav-btns { justify-content: space-between; }
          .toc-arrow-btn { flex: 1; justify-content: center; }
        }
      `}</style>

      <div className="toc-root">
        <div className="toc-inner">
          {/* Header */}
          <div className="toc-header">
            <div className="toc-eyebrow">Knowledge Hub</div>
            <h2 className="toc-title">
              Healthcare Chatbot <span>Solutions</span>
            </h2>
            <p className="toc-subtitle">
              Discover how our AI-powered chatbot transforms patient care,
              streamlines operations, and enhances healthcare delivery.
            </p>
          </div>

          <div className="toc-layout">
            {/* Sidebar */}
            <div className="toc-sidebar">
              <div className="toc-sidebar-label">Quick Navigation</div>
              {sections.map((s, i) => {
                const sc = colorMap[s.color];
                const isActive = i === selected;
                return (
                  <button
                    key={i}
                    className={`toc-nav-btn ${isActive ? "active" : ""}`}
                    style={{
                      "--active-border": sc.border,
                      "--active-bg": sc.bg,
                    }}
                    onClick={() => setSelected(i)}
                  >
                    <div
                      className="toc-nav-icon"
                      style={{
                        background: isActive ? sc.bg : "rgba(255,255,255,0.04)",
                        color: isActive ? sc.text : "#6b7a99",
                        border: `1px solid ${isActive ? sc.border : "transparent"}`,
                      }}
                    >
                      {s.icon}
                    </div>
                    <span className="toc-nav-text">{s.title}</span>
                    <div
                      className="toc-nav-indicator"
                      style={{ background: sc.text }}
                    />
                  </button>
                );
              })}
            </div>

            {/* Content */}
            <div>
              <div
                className="toc-content"
                style={{ borderColor: `rgba(${c.border.slice(5, -1)})` }}
              >
                {/* Top colour strip */}
                <div
                  className="toc-content-strip"
                  style={{
                    background: `linear-gradient(90deg, ${c.text}, ${c.text}88)`,
                  }}
                />

                {/* Heading */}
                <div className="toc-content-head">
                  <div
                    className="toc-content-icon"
                    style={{
                      background: c.bg,
                      color: c.text,
                      border: `1px solid ${c.border}`,
                      boxShadow: `0 0 20px ${c.glow}`,
                    }}
                  >
                    {sections[selected].icon}
                  </div>
                  <div>
                    <div
                      className="toc-tag"
                      style={{
                        background: c.tag,
                        color: c.text,
                        border: `1px solid ${c.border}`,
                      }}
                    >
                      {sections[selected].tag}
                    </div>
                    <div className="toc-content-title">
                      {sections[selected].title}
                    </div>
                  </div>
                </div>

                {/* Bullet items */}
                <div className="toc-bullets">
                  {sections[selected].bullets.map((b, i) => (
                    <div
                      key={i}
                      className="toc-bullet"
                      style={{ animationDelay: `${i * 0.05}s` }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = c.border;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = "";
                      }}
                    >
                      <div
                        className="toc-bullet-dot"
                        style={{ background: c.text }}
                      />
                      <div>
                        <div className="toc-bullet-label">{b.label}</div>
                        <div className="toc-bullet-desc">{b.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Result banner */}
                <div
                  className="toc-result"
                  style={{ background: c.bg, borderColor: c.border }}
                >
                  <span className="toc-result-icon">✦</span>
                  <span style={{ color: c.text }}>
                    {sections[selected].result}
                  </span>
                </div>

                {/* Footer navigation */}
                <div className="toc-footer">
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 12 }}
                  >
                    <span className="toc-counter">
                      {selected + 1} / {sections.length}
                    </span>
                    <div className="toc-progress">
                      <div
                        className="toc-progress-bar"
                        style={{
                          width: `${((selected + 1) / sections.length) * 100}%`,
                          background: c.text,
                        }}
                      />
                    </div>
                  </div>
                  <div className="toc-nav-btns">
                    <button
                      className="toc-arrow-btn"
                      onClick={() => setSelected((v) => Math.max(0, v - 1))}
                      disabled={selected === 0}
                    >
                      <ChevronLeft size={15} /> Previous
                    </button>
                    <button
                      className="toc-arrow-btn primary"
                      onClick={() =>
                        setSelected((v) => Math.min(sections.length - 1, v + 1))
                      }
                      disabled={selected === sections.length - 1}
                    >
                      Next <ChevronRight size={15} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Resource cards */}
              <div className="toc-resources">
                <div
                  className="toc-resource-card"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(108,143,248,0.3)";
                    e.currentTarget.style.boxShadow =
                      "0 12px 32px rgba(0,0,0,0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "";
                    e.currentTarget.style.boxShadow = "";
                  }}
                >
                  <div
                    className="toc-resource-icon"
                    style={{
                      background: "rgba(108,143,248,0.1)",
                      color: "#6c8ff8",
                    }}
                  >
                    <MessageSquare size={20} />
                  </div>
                  <div>
                    <div className="toc-resource-title">
                      Need a Custom Solution?
                    </div>
                    <div className="toc-resource-desc">
                      Contact our healthcare specialists for tailored
                      implementations.
                    </div>
                    <div
                      className="toc-resource-link"
                      style={{ color: "#6c8ff8" }}
                    >
                      Get in touch <ArrowRight size={12} />
                    </div>
                  </div>
                </div>

                <div
                  className="toc-resource-card"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(20,184,166,0.3)";
                    e.currentTarget.style.boxShadow =
                      "0 12px 32px rgba(0,0,0,0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "";
                    e.currentTarget.style.boxShadow = "";
                  }}
                >
                  <div
                    className="toc-resource-icon"
                    style={{
                      background: "rgba(20,184,166,0.1)",
                      color: "#14b8a6",
                    }}
                  >
                    <Calendar size={20} />
                  </div>
                  <div>
                    <div className="toc-resource-title">Schedule a Demo</div>
                    <div className="toc-resource-desc">
                      See our chatbot in action with a live demonstration.
                    </div>
                    <div
                      className="toc-resource-link"
                      style={{ color: "#14b8a6" }}
                    >
                      Book now <ArrowRight size={12} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TableOfContents;
