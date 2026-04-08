import React, { useState, useRef, useEffect } from "react";
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Send,
  ChevronRight,
} from "lucide-react";
import emailjs from "@emailjs/browser";
import Footer from "./Footer";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "shubhamshelke779@gmail.com",
    accentFrom: "#3b82f6",
    accentTo: "#8b5cf6",
    tagColor: "blue",
    href: "mailto:shubhamshelke779@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 9403579610",
    accentFrom: "#14b8a6",
    accentTo: "#06b6d4",
    tagColor: "teal",
    href: "tel:+919403579610",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "Pune, Maharashtra, India",
    accentFrom: "#f43f5e",
    accentTo: "#f97316",
    tagColor: "rose",
    href: "https://maps.google.com/?q=Pune,Maharashtra,India",
  },
];

const iconBg = {
  blue: "rgba(59,130,246,0.12)",
  teal: "rgba(20,184,166,0.12)",
  rose: "rgba(244,63,94,0.12)",
};
const iconColor = {
  blue: "#60a5fa",
  teal: "#2dd4bf",
  rose: "#fb7185",
};

function InfoCard({ item, index, visible }) {
  const [hovered, setHovered] = useState(false);
  const Icon = item.icon;
  return (
    <a
      href={item.href}
      target={item.label === "Address" ? "_blank" : undefined}
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        background: "#0a1628",
        border: hovered
          ? "1px solid rgba(56,130,246,0.45)"
          : "1px solid rgba(56,130,246,0.14)",
        borderRadius: 16,
        padding: "20px 22px",
        textDecoration: "none",
        position: "relative",
        overflow: "hidden",
        transition:
          "border-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease, opacity 0.5s ease",
        transform: visible
          ? hovered
            ? "translateX(4px)"
            : "translateX(0)"
          : "translateX(24px)",
        opacity: visible ? 1 : 0,
        transitionDelay: visible ? `${index * 100 + 200}ms` : "0ms",
        boxShadow: hovered ? "0 8px 32px rgba(0,0,0,0.3)" : "none",
      }}
    >
      {/* Accent left bar */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 3,
          background: `linear-gradient(180deg, ${item.accentFrom}, ${item.accentTo})`,
          borderRadius: "16px 0 0 16px",
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}
      />

      {/* Icon box */}
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 12,
          background: iconBg[item.tagColor],
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          transition: "transform 0.3s ease",
          transform: hovered ? "scale(1.1)" : "scale(1)",
        }}
      >
        <Icon size={20} color={iconColor[item.tagColor]} />
      </div>

      <div style={{ flex: 1 }}>
        <p
          style={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#64748b",
            margin: "0 0 3px",
          }}
        >
          {item.label}
        </p>
        <p
          style={{
            fontSize: 14,
            color: "#e2e8f0",
            margin: 0,
            fontWeight: 500,
          }}
        >
          {item.value}
        </p>
      </div>

      <ChevronRight
        size={16}
        color="#334155"
        style={{
          transition: "color 0.2s, transform 0.2s",
          color: hovered ? iconColor[item.tagColor] : "#334155",
          transform: hovered ? "translateX(3px)" : "translateX(0)",
        }}
      />
    </a>
  );
}

function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
    };
    emailjs.init("EO1MCoFKT95SS1oOR");
    emailjs
      .send("service_ng85wk9", "template_71fkjcn", templateParams)
      .then(() => {
        setSending(false);
        setSent(true);
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setSent(false), 4000);
      })
      .catch(() => {
        setSending(false);
        alert("Oops! Something went wrong, please try again.");
      });
  };

  const inputStyle = {
    width: "100%",
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(56,130,246,0.15)",
    borderRadius: 12,
    padding: "13px 16px",
    color: "#e2e8f0",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 14,
    outline: "none",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
    boxSizing: "border-box",
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        .contact-root {
          background: #050d1a;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          font-family: 'DM Sans', sans-serif;
          color: #e2e8f0;
          position: relative;
          overflow-x: hidden;
        }

        .contact-root::before {
          content: '';
          position: fixed;
          top: -200px; left: -200px;
          width: 550px; height: 550px;
          background: radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
          z-index: 0;
        }

        .contact-root::after {
          content: '';
          position: fixed;
          bottom: -200px; right: -200px;
          width: 450px; height: 450px;
          background: radial-gradient(circle, rgba(20,184,166,0.07) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
          z-index: 0;
        }

        /* Header */
        .contact-header {
          position: relative;
          z-index: 1;
          padding: 72px 32px 100px;
          text-align: center;
          border-bottom: 1px solid rgba(56,130,246,0.1);
          background: linear-gradient(180deg, rgba(29,78,216,0.08) 0%, transparent 100%);
        }

        .contact-eyebrow {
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

        .contact-eyebrow::before,
        .contact-eyebrow::after {
          content: '';
          display: block;
          width: 32px;
          height: 1px;
          background: rgba(59,130,246,0.4);
        }

        .contact-h1 {
          font-family: 'Syne', sans-serif;
          font-size: clamp(30px, 5vw, 48px);
          font-weight: 800;
          letter-spacing: -0.03em;
          margin: 0 0 14px;
          line-height: 1.15;
          color: #e2e8f0;
        }

        .contact-h1 span {
          background: linear-gradient(90deg, #818cf8 0%, #38bdf8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .contact-subtitle {
          font-size: 15px;
          color: #64748b;
          max-width: 480px;
          margin: 0 auto;
          line-height: 1.7;
        }

        /* Main grid */
        .contact-main {
          flex: 1;
          position: relative;
          z-index: 1;
          max-width: 1100px;
          width: 100%;
          margin: -52px auto 0;
          padding: 0 32px 80px;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 24px;
          align-items: start;
        }

        @media (max-width: 860px) {
          .contact-grid { grid-template-columns: 1fr; }
          .contact-main { padding: 0 20px 60px; margin-top: -40px; }
          .contact-header { padding: 56px 20px 80px; }
        }

        /* Form card */
        .form-card {
          background: #0a1628;
          border: 1px solid rgba(56,130,246,0.15);
          border-radius: 20px;
          padding: 36px 32px;
          position: relative;
          overflow: hidden;
        }

        .form-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, #3b82f6, #14b8a6);
          border-radius: 20px 20px 0 0;
        }

        .form-card-title {
          font-family: 'Syne', sans-serif;
          font-size: 18px;
          font-weight: 700;
          color: #e2e8f0;
          letter-spacing: -0.01em;
          margin: 0 0 8px;
        }

        .form-card-sub {
          font-size: 13px;
          color: #64748b;
          margin: 0 0 28px;
        }

        .field-label {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #64748b;
          margin-bottom: 8px;
          display: block;
        }

        .contact-input:focus,
        .contact-textarea:focus {
          border-color: #3b82f6 !important;
          box-shadow: 0 0 0 3px rgba(59,130,246,0.15) !important;
        }

        .contact-input::placeholder,
        .contact-textarea::placeholder {
          color: #334155;
        }

        .submit-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 14px 28px;
          border-radius: 40px;
          border: none;
          background: linear-gradient(135deg, #1d4ed8, #0891b2);
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s;
          box-shadow: 0 4px 20px rgba(29,78,216,0.35);
          margin-top: 8px;
        }

        .submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(29,78,216,0.5);
        }

        .submit-btn:disabled { opacity: 0.6; cursor: not-allowed; }

        /* Success toast */
        .success-toast {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(20,184,166,0.1);
          border: 1px solid rgba(20,184,166,0.3);
          border-radius: 12px;
          padding: 14px 18px;
          margin-top: 16px;
          font-size: 14px;
          color: #2dd4bf;
          font-weight: 500;
        }

        /* Info side */
        .info-side {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .info-heading {
          font-family: 'Syne', sans-serif;
          font-size: 15px;
          font-weight: 700;
          color: #94a3b8;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          font-size: 11px;
          margin-bottom: 4px;
        }

        /* Map embed card */
        .map-card {
          background: #0a1628;
          border: 1px solid rgba(56,130,246,0.14);
          border-radius: 16px;
          overflow: hidden;
          margin-top: 6px;
        }

        /* Spinner */
        @keyframes spin { to { transform: rotate(360deg); } }
        .spinner {
          width: 18px; height: 18px;
          border: 2px solid rgba(255,255,255,0.25);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        /* Float btn */
        .float-btn {
          position: fixed;
          bottom: 28px; right: 28px;
          width: 52px; height: 52px;
          border-radius: 50%;
          background: linear-gradient(135deg, #1d4ed8, #0891b2);
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 4px 24px rgba(29,78,216,0.45);
          z-index: 50;
          text-decoration: none;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .float-btn:hover {
          transform: scale(1.1) translateY(-2px);
          box-shadow: 0 8px 32px rgba(29,78,216,0.6);
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="contact-root">
        {/* Header */}
        <div className="contact-header">
          <div className="contact-eyebrow">Reach Out</div>
          <h1 className="contact-h1">
            Get in <span>Touch</span>
          </h1>
          <p className="contact-subtitle">
            We're here to help. Fill out the form or reach us directly — we'll
            get back to you promptly.
          </p>
        </div>

        {/* Main */}
        <main className="contact-main" ref={ref}>
          <div className="contact-grid">
            {/* Form Card */}
            <div
              className="form-card"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(28px)",
                transition: "opacity 0.6s ease, transform 0.6s ease",
              }}
            >
              <h2 className="form-card-title">Send Us a Message</h2>
              <p className="form-card-sub">
                We typically respond within 24 hours.
              </p>

              <form
                onSubmit={handleSubmit}
                style={{ display: "flex", flexDirection: "column", gap: 18 }}
              >
                <div>
                  <label className="field-label">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="contact-input"
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label className="field-label">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className="contact-input"
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label className="field-label">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your query or feedback…"
                    rows={6}
                    required
                    className="contact-textarea"
                    style={{ ...inputStyle, resize: "none", lineHeight: 1.65 }}
                  />
                </div>

                <button type="submit" className="submit-btn" disabled={sending}>
                  {sending ? (
                    <>
                      <div className="spinner" /> Sending…
                    </>
                  ) : (
                    <>
                      <Send size={16} /> Send Message
                    </>
                  )}
                </button>
              </form>

              {sent && (
                <div className="success-toast">
                  <span style={{ fontSize: 18 }}>✓</span>
                  Message sent successfully! We'll be in touch soon.
                </div>
              )}
            </div>

            {/* Info Side */}
            <div className="info-side">
              <p className="info-heading">Contact Information</p>

              {contactInfo.map((item, i) => (
                <InfoCard key={i} item={item} index={i} visible={visible} />
              ))}

              {/* Map embed */}
              <div
                className="map-card"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(20px)",
                  transition:
                    "opacity 0.6s ease 0.5s, transform 0.6s ease 0.5s",
                }}
              >
                <iframe
                  title="Pune Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d242022.02185158438!2d73.72283254863283!3d18.524564814019498!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf2e67461101%3A0x828d43bf9d9ee343!2sPune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
                  width="100%"
                  height="180"
                  style={{
                    border: 0,
                    display: "block",
                    filter: "invert(0.9) hue-rotate(185deg) brightness(0.85)",
                  }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </main>

        {/* Floating button */}
        <a href="#" className="float-btn" title="Contact Us">
          <MessageCircle size={22} color="#fff" />
        </a>

        <Footer />
      </div>
    </>
  );
}

export default ContactPage;
