import React, { useRef, useEffect, useState } from "react";

const features = [
  {
    title: "Instant Symptom Analysis",
    icon: "🩺",
    tag: "AI Analysis",
    tagColor: "blue",
    accentFrom: "#3b82f6",
    accentTo: "#14b8a6",
    description:
      "Get real-time insights on symptoms using AI-powered analysis, helping patients understand their health conditions instantly.",
  },
  {
    title: "24/7 Patient Assistance",
    icon: "🕐",
    tag: "Always On",
    tagColor: "purple",
    accentFrom: "#8b5cf6",
    accentTo: "#3b82f6",
    description:
      "Our AI chatbot provides round-the-clock assistance, answering queries and guiding patients whenever they need support.",
  },
  {
    title: "Personalized Health Guidance",
    icon: "❤️",
    tag: "Personalized",
    tagColor: "teal",
    accentFrom: "#14b8a6",
    accentTo: "#06b6d4",
    description:
      "Receive tailored recommendations and reminders based on patient history, preferences, and health trends.",
  },
  {
    title: "Seamless Appointment Scheduling",
    icon: "📅",
    tag: "Scheduling",
    tagColor: "rose",
    accentFrom: "#f43f5e",
    accentTo: "#f97316",
    description:
      "Schedule consultations with doctors effortlessly through the chatbot, reducing wait times and improving workflow efficiency.",
  },
  {
    title: "Medical Records Management",
    icon: "🗂️",
    tag: "Records",
    tagColor: "purple",
    accentFrom: "#8b5cf6",
    accentTo: "#ec4899",
    description:
      "Securely store and retrieve patient medical records, making health data management easier and safer.",
  },
  {
    title: "Enhanced Patient Engagement",
    icon: "👥",
    tag: "Engagement",
    tagColor: "cyan",
    accentFrom: "#06b6d4",
    accentTo: "#3b82f6",
    description:
      "Boost patient satisfaction and engagement with personalized, empathetic, and accurate responses from the AI chatbot.",
  },
];

const tagStyles = {
  blue: {
    background: "rgba(59,130,246,0.12)",
    color: "#60a5fa",
    border: "0.5px solid rgba(59,130,246,0.25)",
  },
  purple: {
    background: "rgba(139,92,246,0.12)",
    color: "#a78bfa",
    border: "0.5px solid rgba(139,92,246,0.25)",
  },
  teal: {
    background: "rgba(20,184,166,0.12)",
    color: "#2dd4bf",
    border: "0.5px solid rgba(20,184,166,0.25)",
  },
  rose: {
    background: "rgba(244,63,94,0.12)",
    color: "#fb7185",
    border: "0.5px solid rgba(244,63,94,0.25)",
  },
  cyan: {
    background: "rgba(6,182,212,0.12)",
    color: "#22d3ee",
    border: "0.5px solid rgba(6,182,212,0.25)",
  },
};

const iconBgStyles = {
  blue: "rgba(59,130,246,0.12)",
  purple: "rgba(139,92,246,0.12)",
  teal: "rgba(20,184,166,0.12)",
  rose: "rgba(244,63,94,0.12)",
  cyan: "rgba(6,182,212,0.12)",
};

function FeatureCard({ feature, index }) {
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#0a1628",
        border: hovered
          ? "1px solid rgba(56,130,246,0.45)"
          : "1px solid rgba(56,130,246,0.15)",
        borderRadius: 16,
        padding: "24px",
        position: "relative",
        overflow: "hidden",
        cursor: "default",
        transition:
          "border-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease",
        transform: visible
          ? hovered
            ? "translateY(-4px)"
            : "translateY(0)"
          : "translateY(24px)",
        opacity: visible ? 1 : 0,
        transitionDelay: visible ? `${index * 80}ms` : "0ms",
        boxShadow: hovered
          ? "0 12px 40px rgba(0,0,0,0.35)"
          : "0 2px 12px rgba(0,0,0,0.2)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Top accent line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: `linear-gradient(90deg, ${feature.accentFrom}, ${feature.accentTo})`,
          borderRadius: "16px 16px 0 0",
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}
      />

      {/* Subtle background glow */}
      <div
        style={{
          position: "absolute",
          top: -60,
          right: -60,
          width: 160,
          height: 160,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${feature.accentFrom}18 0%, transparent 70%)`,
          pointerEvents: "none",
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.4s ease",
        }}
      />

      {/* Icon */}
      <div
        style={{
          width: 46,
          height: 46,
          borderRadius: 12,
          background: iconBgStyles[feature.tagColor],
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 22,
          marginBottom: 16,
          flexShrink: 0,
        }}
      >
        {feature.icon}
      </div>

      {/* Tag */}
      <span
        style={{
          display: "inline-block",
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          padding: "3px 10px",
          borderRadius: 20,
          marginBottom: 12,
          alignSelf: "flex-start",
          ...tagStyles[feature.tagColor],
        }}
      >
        {feature.tag}
      </span>

      {/* Title */}
      <h3
        style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: 15,
          fontWeight: 700,
          color: "#e2e8f0",
          marginBottom: 10,
          lineHeight: 1.35,
          letterSpacing: "-0.01em",
        }}
      >
        {feature.title}
      </h3>

      {/* Description */}
      <p
        style={{
          fontSize: 13,
          color: "#64748b",
          lineHeight: 1.7,
          margin: 0,
          flex: 1,
        }}
      >
        {feature.description}
      </p>
    </div>
  );
}

const AboutValuesSection = () => {
  const [headingVisible, setHeadingVisible] = useState(false);
  const headingRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setHeadingVisible(true);
      },
      { threshold: 0.2 },
    );
    if (headingRef.current) observer.observe(headingRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        .ahv-section {
          background: #050d1a;
          position: relative;
          overflow: hidden;
          padding: 80px 32px;
          font-family: 'DM Sans', sans-serif;
        }

        .ahv-section::before {
          content: '';
          position: absolute;
          top: -180px; left: -180px;
          width: 500px; height: 500px;
          background: radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }

        .ahv-section::after {
          content: '';
          position: absolute;
          bottom: -180px; right: -180px;
          width: 420px; height: 420px;
          background: radial-gradient(circle, rgba(20,184,166,0.07) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }

        .ahv-inner {
          max-width: 1160px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }

        .ahv-header {
          text-align: center;
          margin-bottom: 56px;
        }

        .ahv-eyebrow {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #3b82f6;
          margin-bottom: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .ahv-eyebrow::before,
        .ahv-eyebrow::after {
          content: '';
          display: block;
          width: 32px;
          height: 1px;
          background: rgba(59,130,246,0.4);
        }

        .ahv-heading {
          font-family: 'Syne', sans-serif;
          font-size: clamp(26px, 4vw, 38px);
          font-weight: 800;
          color: #e2e8f0;
          letter-spacing: -0.025em;
          line-height: 1.2;
          margin: 0 0 16px;
        }

        .ahv-heading-gradient {
          background: linear-gradient(90deg, #818cf8 0%, #38bdf8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .ahv-subtext {
          font-size: 15px;
          color: #64748b;
          max-width: 500px;
          margin: 0 auto;
          line-height: 1.7;
        }

        .ahv-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
        }

        @media (max-width: 900px) {
          .ahv-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .ahv-section { padding: 60px 20px; }
        }

        @media (max-width: 560px) {
          .ahv-grid { grid-template-columns: 1fr; }
          .ahv-section { padding: 48px 16px; }
        }

        .ahv-divider {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 48px;
        }

        .ahv-divider-line {
          flex: 1;
          height: 1px;
          background: rgba(56,130,246,0.1);
        }

        .ahv-divider-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: rgba(59,130,246,0.4);
        }
      `}</style>

      <section className="ahv-section">
        <div className="ahv-inner">
          {/* Header */}
          <div
            ref={headingRef}
            className="ahv-header"
            style={{
              opacity: headingVisible ? 1 : 0,
              transform: headingVisible ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.6s ease, transform 0.6s ease",
            }}
          >
            <div className="ahv-eyebrow">Platform Capabilities</div>
            <h2 className="ahv-heading">
              Why{" "}
              <span className="ahv-heading-gradient">
                AI Healthcare Chatbot
              </span>
            </h2>
            <p className="ahv-subtext">
              Discover the core features and benefits of our AI-powered
              Healthcare Chatbot that revolutionizes patient care and healthcare
              operations.
            </p>
          </div>

          {/* Decorative divider */}
          <div
            className="ahv-divider"
            style={{
              opacity: headingVisible ? 1 : 0,
              transition: "opacity 0.6s ease 0.3s",
            }}
          >
            <div className="ahv-divider-line" />
            <div className="ahv-divider-dot" />
            <div
              className="ahv-divider-dot"
              style={{ background: "rgba(20,184,166,0.5)" }}
            />
            <div className="ahv-divider-dot" />
            <div className="ahv-divider-line" />
          </div>

          {/* Cards Grid */}
          <div className="ahv-grid">
            {features.map((feature, index) => (
              <FeatureCard key={index} feature={feature} index={index} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutValuesSection;
