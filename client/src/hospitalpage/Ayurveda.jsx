import React, { useState } from "react";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import Footer from "../components/Footer";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes leafFloat {
    0%, 100% { transform: rotate(-3deg) translateY(0px); }
    50% { transform: rotate(3deg) translateY(-6px); }
  }
  .ayur-card {
    background: #fffdf8;
    border: 1px solid #e8dfc8;
    border-radius: 20px;
    padding: 2rem 1.5rem;
    transition: box-shadow 0.3s, transform 0.3s;
    animation: fadeUp 0.5s ease both;
    position: relative;
    overflow: hidden;
  }
  .ayur-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg, #7c9a3a, #c8a84b);
    opacity: 0;
    transition: opacity 0.3s;
  }
  .ayur-card:hover {
    box-shadow: 0 12px 40px rgba(124,154,58,0.12);
    transform: translateY(-4px);
  }
  .ayur-card:hover::before { opacity: 1; }

  .ayur-btn {
    background: #4a6c1a;
    color: #f5f0e4;
    border: none;
    border-radius: 100px;
    padding: 14px 32px;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    font-weight: 500;
    letter-spacing: 0.02em;
    cursor: pointer;
    transition: background 0.25s, transform 0.15s, box-shadow 0.25s;
    box-shadow: 0 4px 20px rgba(74,108,26,0.25);
  }
  .ayur-btn:hover {
    background: #3a5514;
    transform: translateY(-2px);
    box-shadow: 0 8px 28px rgba(74,108,26,0.32);
  }
  .ayur-btn:active { transform: scale(0.98); }

  .hospital-card {
    background: #fffdf8;
    border: 1px solid #e8dfc8;
    border-radius: 14px;
    padding: 1rem 1.25rem;
    text-align: left;
    transition: box-shadow 0.2s;
  }
  .hospital-card:hover { box-shadow: 0 4px 20px rgba(0,0,0,0.07); }
`;

const leafSvg = (
  <svg
    width="28"
    height="28"
    viewBox="0 0 28 28"
    fill="none"
    style={{ animation: "leafFloat 4s ease-in-out infinite" }}
  >
    <path
      d="M14 3C14 3 4 10 4 18C4 22.418 8.582 26 14 26C19.418 26 24 22.418 24 18C24 10 14 3 14 3Z"
      fill="#7c9a3a"
      opacity="0.85"
    />
    <path
      d="M14 3L14 26"
      stroke="#4a6c1a"
      strokeWidth="1.2"
      strokeDasharray="2 3"
    />
  </svg>
);

const icons = ["🌿", "🪷", "💧", "🌱", "🧘"];

const treatments = [
  {
    title: "Panchakarma",
    desc: "A deep detox therapy that restores doshic balance and purifies the body from within.",
  },
  {
    title: "Abhyanga",
    desc: "A warm medicated oil massage that improves circulation and soothes the nervous system.",
  },
  {
    title: "Shirodhara",
    desc: "A continuous stream of warm herbal oil on the forehead to calm the mind and treat insomnia.",
  },
  {
    title: "Herbal Remedies",
    desc: "Personalised formulations using classical herbs, tailored to your prakriti and condition.",
  },
  {
    title: "Yoga & Meditation",
    desc: "Structured mind-body practices for stress relief, flexibility, and long-term wellness.",
  },
];

const Ayurveda = () => {
  const [hospitals, setHospitals] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [searching, setSearching] = useState(false);

  const findHospitals = () => {
    if (!mapLoaded) {
      alert("Map is still loading, please wait.");
      return;
    }
    setSearching(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        ({ coords: { latitude, longitude } }) => {
          const location = { lat: latitude, lng: longitude };
          setUserLocation(location);
          const service = new window.google.maps.places.PlacesService(
            document.createElement("div"),
          );
          service.nearbySearch(
            {
              location: new window.google.maps.LatLng(latitude, longitude),
              radius: 5000,
              keyword: "Ayurveda hospital",
            },
            (results, status) => {
              setSearching(false);
              if (status === window.google.maps.places.PlacesServiceStatus.OK)
                setHospitals(results);
              else alert("No nearby Ayurveda hospitals found.");
            },
          );
        },
        () => {
          setSearching(false);
          alert("Please allow location access.");
        },
      );
    } else {
      setSearching(false);
      alert("Geolocation not supported.");
    }
  };

  return (
    <>
      <style>{styles}</style>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
          background: "#f7f2e8",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        <main
          style={{
            flexGrow: 1,
            maxWidth: 1100,
            margin: "0 auto",
            width: "100%",
            padding: "3rem 1.5rem",
          }}
        >
          {/* Hero */}
          <div
            style={{
              background:
                "linear-gradient(135deg, #2d4a0e 0%, #4a6c1a 60%, #7c9a3a 100%)",
              borderRadius: 28,
              padding: "3.5rem 3rem",
              position: "relative",
              overflow: "hidden",
              marginBottom: "3rem",
            }}
          >
            {/* Decorative circles */}
            <div
              style={{
                position: "absolute",
                top: -40,
                right: -40,
                width: 200,
                height: 200,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.04)",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: -60,
                right: 80,
                width: 280,
                height: 280,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.03)",
              }}
            />

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: "1rem",
              }}
            >
              {leafSvg}
              <span
                style={{
                  color: "#c8e89a",
                  fontSize: 12,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                }}
              >
                Ancient Healing · Modern Care
              </span>
            </div>
            <h1
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(32px, 5vw, 52px)",
                fontWeight: 600,
                color: "#f5f0e4",
                margin: "0 0 1rem",
                lineHeight: 1.15,
                maxWidth: 540,
              }}
            >
              Ayurveda Treatments
            </h1>
            <p
              style={{
                color: "#c8d9a0",
                fontSize: 16,
                lineHeight: 1.7,
                maxWidth: 480,
                margin: 0,
              }}
            >
              Discover ancient therapies that balance body, mind, and spirit —
              rooted in 5,000 years of Vedic wisdom.
            </p>

            {/* Decorative pill tags */}
            <div
              style={{
                display: "flex",
                gap: 10,
                marginTop: "2rem",
                flexWrap: "wrap",
              }}
            >
              {["Holistic", "Natural", "Time-tested", "Personalised"].map(
                (tag) => (
                  <span
                    key={tag}
                    style={{
                      background: "rgba(255,255,255,0.1)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      color: "#e0eecc",
                      borderRadius: 100,
                      padding: "4px 14px",
                      fontSize: 12,
                      letterSpacing: "0.04em",
                    }}
                  >
                    {tag}
                  </span>
                ),
              )}
            </div>
          </div>

          {/* Treatments grid */}
          <div style={{ marginBottom: "3.5rem" }}>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 16,
                marginBottom: "1.75rem",
              }}
            >
              <h2
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 26,
                  fontWeight: 600,
                  color: "#2d3a1a",
                  margin: 0,
                }}
              >
                Our Therapies
              </h2>
              <div style={{ flex: 1, height: 1, background: "#ddd4b8" }} />
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                gap: "1.25rem",
              }}
            >
              {treatments.map((item, i) => (
                <div
                  key={i}
                  className="ayur-card"
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  <div style={{ fontSize: 26, marginBottom: "0.75rem" }}>
                    {icons[i]}
                  </div>
                  <h3
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: 18,
                      fontWeight: 600,
                      color: "#2d4a0e",
                      margin: "0 0 0.5rem",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      color: "#6b6045",
                      fontSize: 14,
                      lineHeight: 1.65,
                      margin: 0,
                    }}
                  >
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Find hospitals */}
          <div
            style={{
              background: "#fffdf8",
              border: "1px solid #e8dfc8",
              borderRadius: 24,
              padding: "2.5rem",
              marginBottom: "2rem",
            }}
          >
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 22,
                fontWeight: 600,
                color: "#2d4a0e",
                margin: "0 0 0.5rem",
              }}
            >
              Find Nearby Centres
            </h2>
            <p
              style={{ color: "#8a7a55", fontSize: 14, margin: "0 0 1.75rem" }}
            >
              Locate Ayurveda hospitals and wellness centres within 5 km of your
              location.
            </p>

            <LoadScript
              googleMapsApiKey="YOUR_GOOGLE_MAPS_API_KEY"
              libraries={["places"]}
              onLoad={() => setMapLoaded(true)}
            >
              <button className="ayur-btn" onClick={findHospitals}>
                {searching ? "Searching…" : "🌿 Find Hospitals Near Me"}
              </button>

              {hospitals.length > 0 && (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.75rem",
                    marginTop: "1.5rem",
                    maxWidth: 600,
                  }}
                >
                  {hospitals.map((h, i) => (
                    <div key={i} className="hospital-card">
                      <p
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          fontWeight: 600,
                          color: "#2d4a0e",
                          margin: "0 0 2px",
                          fontSize: 15,
                        }}
                      >
                        {h.name}
                      </p>
                      <p style={{ color: "#8a7a55", fontSize: 13, margin: 0 }}>
                        {h.vicinity}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {userLocation && (
                <div
                  style={{
                    marginTop: "1.5rem",
                    borderRadius: 16,
                    overflow: "hidden",
                    height: 280,
                    border: "1px solid #e8dfc8",
                  }}
                >
                  <GoogleMap
                    mapContainerStyle={{ width: "100%", height: "100%" }}
                    center={userLocation}
                    zoom={14}
                  >
                    <Marker position={userLocation} />
                    {hospitals.map((h, i) => (
                      <Marker
                        key={i}
                        position={{
                          lat: h.geometry.location.lat(),
                          lng: h.geometry.location.lng(),
                        }}
                      />
                    ))}
                  </GoogleMap>
                </div>
              )}
            </LoadScript>
          </div>

          {/* Book CTA */}
          <div style={{ textAlign: "center", padding: "2rem 0" }}>
            <p
              style={{
                color: "#8a7a55",
                fontSize: 14,
                marginBottom: "1.25rem",
                fontStyle: "italic",
              }}
            >
              Begin your healing journey today
            </p>
            <button
              className="ayur-btn"
              style={{ fontSize: 16, padding: "16px 40px" }}
            >
              Book an Ayurveda Consultation
            </button>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Ayurveda;
