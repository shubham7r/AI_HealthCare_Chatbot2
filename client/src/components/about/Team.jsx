import React, { useState, useEffect, useRef } from "react";

import ShubhamImg from "../../assets/Shubham.jpg";
import ShriramImg from "../../assets/Shriram.jpg";
import ShrikantImg from "../../assets/Shrikant.jpg";
import RadhaImg from "../../assets/Radhamam.jpg";

const teamMembers = [
  {
    name: "Dr. Radha Shirbhate",
    role: "AI Research Lead",
    image: RadhaImg,
    linkedin: "https://www.linkedin.com/in/dr-radha-shirbhate-61b15817/",
    bio: "AI researcher specializing in natural language processing and healthcare technology innovations.",
    accentFrom: "#8b5cf6",
    accentTo: "#3b82f6",
    tag: "Research",
    tagColor: "purple",
  },
  {
    name: "Shubham Shelke",
    role: "Technology Lead",
    image: ShubhamImg,
    linkedin: "https://www.linkedin.com/in/shubhamshelke7/",
    bio: "Technology entrepreneur with a passion for AI-driven solutions and innovative software development.",
    accentFrom: "#3b82f6",
    accentTo: "#14b8a6",
    tag: "Engineering",
    tagColor: "blue",
  },
  {
    name: "Shriram Natve",
    role: "Platform Architect",
    image: ShriramImg,
    linkedin: "https://www.linkedin.com/in/shriramnatve/",
    bio: "Technology innovator focused on operational excellence and building scalable AI platforms.",
    accentFrom: "#14b8a6",
    accentTo: "#06b6d4",
    tag: "Infrastructure",
    tagColor: "teal",
  },
  {
    name: "Shrikant Barapatre",
    role: "Growth Strategist",
    image: ShrikantImg,
    linkedin: "https://www.linkedin.com/in/shrikantbarapatre/",
    bio: "Growth strategist with expertise in marketing, product growth, and business development.",
    accentFrom: "#f43f5e",
    accentTo: "#f97316",
    tag: "Strategy",
    tagColor: "rose",
  },
];

const tagStyles = {
  purple: {
    background: "rgba(139,92,246,0.12)",
    color: "#a78bfa",
    border: "0.5px solid rgba(139,92,246,0.3)",
  },
  blue: {
    background: "rgba(59,130,246,0.12)",
    color: "#60a5fa",
    border: "0.5px solid rgba(59,130,246,0.3)",
  },
  teal: {
    background: "rgba(20,184,166,0.12)",
    color: "#2dd4bf",
    border: "0.5px solid rgba(20,184,166,0.3)",
  },
  rose: {
    background: "rgba(244,63,94,0.12)",
    color: "#fb7185",
    border: "0.5px solid rgba(244,63,94,0.3)",
  },
};

const LinkedInIcon = () => (
  <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

function TeamCard({ member, index }) {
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
          : "1px solid rgba(56,130,246,0.14)",
        borderRadius: 20,
        padding: "32px 24px 24px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
        cursor: "default",
        transition:
          "border-color 0.25s ease, transform 0.3s ease, box-shadow 0.3s ease, opacity 0.5s ease",
        transform: visible
          ? hovered
            ? "translateY(-5px)"
            : "translateY(0)"
          : "translateY(28px)",
        opacity: visible ? 1 : 0,
        transitionDelay: visible ? `${index * 100}ms` : "0ms",
        boxShadow: hovered
          ? "0 16px 48px rgba(0,0,0,0.4)"
          : "0 2px 16px rgba(0,0,0,0.2)",
      }}
    >
      {/* Top accent bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: `linear-gradient(90deg, ${member.accentFrom}, ${member.accentTo})`,
          borderRadius: "20px 20px 0 0",
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}
      />

      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          top: -80,
          left: "50%",
          transform: "translateX(-50%)",
          width: 200,
          height: 200,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${member.accentFrom}14 0%, transparent 70%)`,
          pointerEvents: "none",
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.4s ease",
        }}
      />

      {/* Avatar ring */}
      <div
        style={{
          position: "relative",
          marginBottom: 20,
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: 100,
            height: 100,
            borderRadius: "50%",
            padding: 3,
            background: hovered
              ? `linear-gradient(135deg, ${member.accentFrom}, ${member.accentTo})`
              : "rgba(56,130,246,0.2)",
            transition: "background 0.3s ease",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              overflow: "hidden",
              background: "#0a1628",
              padding: 2,
            }}
          >
            <img
              src={member.image}
              alt={member.name}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center",
                borderRadius: "50%",
                display: "block",
                transition: "transform 0.4s ease",
                transform: hovered ? "scale(1.08)" : "scale(1)",
              }}
            />
          </div>
        </div>

        {/* Online dot */}
        <div
          style={{
            position: "absolute",
            bottom: 4,
            right: 4,
            width: 14,
            height: 14,
            borderRadius: "50%",
            background: "#14b8a6",
            border: "2px solid #0a1628",
            boxShadow: "0 0 8px rgba(20,184,166,0.6)",
          }}
        />
      </div>

      {/* Tag */}
      <span
        style={{
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: "0.09em",
          textTransform: "uppercase",
          padding: "3px 10px",
          borderRadius: 20,
          marginBottom: 12,
          ...tagStyles[member.tagColor],
        }}
      >
        {member.tag}
      </span>

      {/* Name */}
      <h3
        style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: 16,
          fontWeight: 700,
          color: "#e2e8f0",
          margin: "0 0 4px",
          letterSpacing: "-0.01em",
        }}
      >
        {member.name}
      </h3>

      {/* Role */}
      <p
        style={{
          fontSize: 12,
          fontWeight: 500,
          color: member.accentFrom,
          margin: "0 0 14px",
          letterSpacing: "0.03em",
        }}
      >
        {member.role}
      </p>

      {/* Divider */}
      <div
        style={{
          width: 40,
          height: 1,
          background: `linear-gradient(90deg, transparent, ${member.accentFrom}60, transparent)`,
          marginBottom: 14,
        }}
      />

      {/* Bio */}
      <p
        style={{
          fontSize: 13,
          color: "#64748b",
          lineHeight: 1.7,
          margin: "0 0 20px",
          flex: 1,
        }}
      >
        {member.bio}
      </p>

      {/* LinkedIn button */}
      <a
        href={member.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 7,
          fontSize: 12,
          fontWeight: 600,
          padding: "8px 18px",
          borderRadius: 30,
          textDecoration: "none",
          color: "#60a5fa",
          background: "rgba(59,130,246,0.1)",
          border: "0.5px solid rgba(59,130,246,0.25)",
          transition:
            "background 0.2s ease, color 0.2s ease, transform 0.2s ease",
          letterSpacing: "0.02em",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "rgba(59,130,246,0.2)";
          e.currentTarget.style.transform = "scale(1.04)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "rgba(59,130,246,0.1)";
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        <LinkedInIcon />
        Connect
      </a>
    </div>
  );
}

const Team = () => {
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

        .team-section {
          background: #050d1a;
          padding: 80px 32px;
          font-family: 'DM Sans', sans-serif;
          position: relative;
          overflow: hidden;
        }

        .team-section::before {
          content: '';
          position: absolute;
          top: -150px; right: -150px;
          width: 450px; height: 450px;
          background: radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }

        .team-section::after {
          content: '';
          position: absolute;
          bottom: -150px; left: -150px;
          width: 400px; height: 400px;
          background: radial-gradient(circle, rgba(20,184,166,0.06) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }

        .team-inner {
          max-width: 1100px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }

        .team-header {
          text-align: center;
          margin-bottom: 56px;
        }

        .team-eyebrow {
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

        .team-eyebrow::before,
        .team-eyebrow::after {
          content: '';
          display: block;
          width: 32px;
          height: 1px;
          background: rgba(59,130,246,0.4);
        }

        .team-heading {
          font-family: 'Syne', sans-serif;
          font-size: clamp(26px, 4vw, 38px);
          font-weight: 800;
          color: #e2e8f0;
          letter-spacing: -0.025em;
          line-height: 1.2;
          margin: 0 0 14px;
        }

        .team-heading-gradient {
          background: linear-gradient(90deg, #818cf8 0%, #38bdf8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .team-subtext {
          font-size: 15px;
          color: #64748b;
          max-width: 440px;
          margin: 0 auto;
          line-height: 1.7;
        }

        .team-divider {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 48px;
        }

        .team-divider-line {
          flex: 1;
          height: 1px;
          background: rgba(56,130,246,0.1);
        }

        .team-divider-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: rgba(59,130,246,0.4);
        }

        .team-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
        }

        @media (max-width: 1000px) {
          .team-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }

        @media (max-width: 560px) {
          .team-grid { grid-template-columns: 1fr; }
          .team-section { padding: 48px 16px; }
        }
      `}</style>

      <section className="team-section">
        <div className="team-inner">
          <div
            ref={headingRef}
            className="team-header"
            style={{
              opacity: headingVisible ? 1 : 0,
              transform: headingVisible ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.6s ease, transform 0.6s ease",
            }}
          >
            <div className="team-eyebrow">The People Behind It</div>
            <h2 className="team-heading">
              Meet Our <span className="team-heading-gradient">Team</span>
            </h2>
            <p className="team-subtext">
              The passionate minds driving our AI healthcare mission forward.
            </p>
          </div>

          <div
            className="team-divider"
            style={{
              opacity: headingVisible ? 1 : 0,
              transition: "opacity 0.6s ease 0.3s",
            }}
          >
            <div className="team-divider-line" />
            <div className="team-divider-dot" />
            <div
              className="team-divider-dot"
              style={{ background: "rgba(20,184,166,0.5)" }}
            />
            <div className="team-divider-dot" />
            <div className="team-divider-line" />
          </div>

          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <TeamCard key={index} member={member} index={index} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Team;
