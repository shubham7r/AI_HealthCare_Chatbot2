import React, { useState, useRef } from "react";
import {
  Mic,
  MicOff,
  Trash2,
  Send,
  Upload,
  X,
  Activity,
  Stethoscope,
  FileAudio,
  ImageIcon,
} from "lucide-react";

const pulse = `
@keyframes pulse-ring {
  0% { transform: scale(1); opacity: 0.6; }
  100% { transform: scale(1.6); opacity: 0; }
}
@keyframes dot-blink {
  0%, 80%, 100% { opacity: 0.2; transform: scale(0.8); }
  40% { opacity: 1; transform: scale(1); }
}
@keyframes slide-up {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes shimmer {
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
}
`;

export default function GeneralMedicine() {
  const [audioFile, setAudioFile] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [speechText, setSpeechText] = useState("");
  const [textInput, setTextInput] = useState("");
  const [doctorResponse, setDoctorResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [recording, setRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [imageDragging, setImageDragging] = useState(false);
  const imageInputRef = useRef(null);
  const audioInputRef = useRef(null);

  const API_BASE =
    (typeof import.meta !== "undefined" && import.meta.env?.VITE_API_URL) ||
    "http://localhost:8080";

  const handleImageUpload = (file) => {
    if (file && file.type.startsWith("image/")) setImageFile(file);
  };

  const handleRecord = async () => {
    if (!recording) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: true,
        });
        const recorder = new MediaRecorder(stream);
        let chunks = [];
        recorder.ondataavailable = (e) => {
          if (e.data.size > 0) chunks.push(e.data);
        };
        recorder.onstop = () => {
          const blob = new Blob(chunks, { type: "audio/mp3" });
          setAudioFile(
            new File([blob], "recording.mp3", { type: "audio/mp3" }),
          );
          chunks = [];
        };
        recorder.start();
        setMediaRecorder(recorder);
        setRecording(true);
      } catch (err) {
        console.error("Microphone error:", err);
      }
    } else {
      mediaRecorder.stop();
      setRecording(false);
    }
  };

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result || "";
        resolve(result.includes(",") ? result.split(",")[1] : result);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const handleSubmit = async () => {
    if (!textInput && !speechText && !audioFile && !imageFile) return;
    setLoading(true);
    setDoctorResponse("");
    try {
      let finalText = textInput || "";
      if (audioFile) {
        const formData = new FormData();
        formData.append("file", audioFile);
        const audioRes = await fetch(`${API_BASE}/api/transcribe`, {
          method: "POST",
          body: formData,
        });
        const audioData = await audioRes.json();
        if (audioRes.ok) {
          setSpeechText(audioData.text || "");
          finalText += finalText ? " " + audioData.text : audioData.text;
        }
      }
      let image_base64 = null;
      if (imageFile) image_base64 = await toBase64(imageFile);
      if (finalText || image_base64) {
        const res = await fetch(`${API_BASE}/api/diagnose`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            query: finalText || "No text input",
            image_base64,
          }),
        });
        const data = await res.json();
        setDoctorResponse(
          res.ok
            ? data.response || "No response"
            : data.error || `Server error (${res.status})`,
        );
      }
    } catch (err) {
      setDoctorResponse("Failed to reach server. Please check backend status.");
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setAudioFile(null);
    setImageFile(null);
    setSpeechText("");
    setTextInput("");
    setDoctorResponse("");
  };

  const hasInput = textInput || speechText || audioFile || imageFile;

  return (
    <>
      <style>{pulse}</style>
      <div
        style={{
          minHeight: "100vh",
          background: "#f7f6f2",
          fontFamily: "'Georgia', serif",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <header
          style={{
            background: "#1a1a1a",
            padding: "0 2rem",
            height: "64px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                background: "#c8f0a0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Activity size={16} color="#1a1a1a" strokeWidth={2.5} />
            </div>
            <span
              style={{
                color: "#f0ede6",
                fontSize: 15,
                fontFamily: "'Georgia', serif",
                letterSpacing: "0.01em",
              }}
            >
              MedAI Consult
            </span>
          </div>
          <span
            style={{
              color: "#888",
              fontSize: 12,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Beta
          </span>
        </header>

        {/* Hero */}
        <div
          style={{
            background: "#1a1a1a",
            padding: "3rem 2rem 4rem",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 400,
              height: 400,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(200,240,160,0.07) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              background: "rgba(200,240,160,0.12)",
              border: "1px solid rgba(200,240,160,0.25)",
              borderRadius: 100,
              padding: "4px 14px",
              marginBottom: "1.25rem",
            }}
          >
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#c8f0a0",
              }}
            />
            <span
              style={{
                color: "#c8f0a0",
                fontSize: 12,
                letterSpacing: "0.06em",
              }}
            >
              AI-assisted diagnosis
            </span>
          </div>
          <h1
            style={{
              color: "#f0ede6",
              fontSize: "clamp(28px, 5vw, 42px)",
              fontFamily: "'Georgia', serif",
              fontWeight: 400,
              margin: 0,
              lineHeight: 1.2,
            }}
          >
            Describe your symptoms.
          </h1>
          <p
            style={{
              color: "#888",
              fontSize: 15,
              marginTop: "0.75rem",
              fontFamily: "system-ui, sans-serif",
            }}
          >
            Get an instant, AI-powered medical assessment.
          </p>
        </div>

        {/* Main content */}
        <main
          style={{
            flex: 1,
            maxWidth: 900,
            width: "100%",
            margin: "0 auto",
            padding: "2rem 1.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.25rem",
          }}
        >
          {/* Input row */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1.25rem",
            }}
          >
            {/* Audio card */}
            <div
              style={{
                background: "#fff",
                borderRadius: 16,
                border: "1px solid #e8e5de",
                padding: "1.5rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: "1.25rem",
                }}
              >
                <FileAudio size={15} color="#888" />
                <span
                  style={{
                    fontSize: 12,
                    color: "#888",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    fontFamily: "system-ui, sans-serif",
                  }}
                >
                  Audio input
                </span>
              </div>

              {/* Record button */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "1rem",
                }}
              >
                <div style={{ position: "relative" }}>
                  {recording && (
                    <div
                      style={{
                        position: "absolute",
                        inset: -8,
                        borderRadius: "50%",
                        border: "2px solid #e74c3c",
                        animation: "pulse-ring 1.2s ease-out infinite",
                      }}
                    />
                  )}
                  <button
                    onClick={handleRecord}
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: "50%",
                      background: recording ? "#e74c3c" : "#1a1a1a",
                      border: "none",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "background 0.2s, transform 0.1s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.transform = "scale(1.05)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.transform = "scale(1)")
                    }
                  >
                    {recording ? (
                      <MicOff size={22} color="#fff" />
                    ) : (
                      <Mic size={22} color="#fff" />
                    )}
                  </button>
                </div>
                <span
                  style={{
                    fontSize: 12,
                    color: recording ? "#e74c3c" : "#999",
                    fontFamily: "system-ui, sans-serif",
                  }}
                >
                  {recording ? "Recording… tap to stop" : "Tap to record"}
                </span>
              </div>

              {/* Divider */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  margin: "1.25rem 0",
                }}
              >
                <div style={{ flex: 1, height: 1, background: "#e8e5de" }} />
                <span
                  style={{
                    fontSize: 11,
                    color: "#bbb",
                    fontFamily: "system-ui, sans-serif",
                  }}
                >
                  or upload
                </span>
                <div style={{ flex: 1, height: 1, background: "#e8e5de" }} />
              </div>

              {/* Upload audio */}
              <input
                ref={audioInputRef}
                type="file"
                accept="audio/*"
                onChange={(e) => setAudioFile(e.target.files[0])}
                style={{ display: "none" }}
              />
              <button
                onClick={() => audioInputRef.current.click()}
                style={{
                  width: "100%",
                  padding: "10px",
                  border: "1px dashed #ccc",
                  borderRadius: 10,
                  background: "transparent",
                  cursor: "pointer",
                  fontSize: 13,
                  color: "#888",
                  fontFamily: "system-ui, sans-serif",
                  transition: "border-color 0.2s, color 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#1a1a1a";
                  e.currentTarget.style.color = "#1a1a1a";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#ccc";
                  e.currentTarget.style.color = "#888";
                }}
              >
                {audioFile ? audioFile.name : "Choose audio file"}
              </button>

              {audioFile && (
                <button
                  onClick={() => setAudioFile(null)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 4,
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "#e74c3c",
                    fontSize: 12,
                    marginTop: 8,
                    padding: 0,
                    fontFamily: "system-ui, sans-serif",
                  }}
                >
                  <X size={12} /> Remove
                </button>
              )}
            </div>

            {/* Image card */}
            <div
              style={{
                background: "#fff",
                borderRadius: 16,
                border: imageDragging
                  ? "1px dashed #1a1a1a"
                  : "1px solid #e8e5de",
                padding: "1.5rem",
                transition: "border-color 0.2s",
              }}
              onDragOver={(e) => {
                e.preventDefault();
                setImageDragging(true);
              }}
              onDragLeave={() => setImageDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setImageDragging(false);
                handleImageUpload(e.dataTransfer.files[0]);
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: "1.25rem",
                }}
              >
                <ImageIcon size={15} color="#888" />
                <span
                  style={{
                    fontSize: 12,
                    color: "#888",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    fontFamily: "system-ui, sans-serif",
                  }}
                >
                  Image upload
                </span>
              </div>

              {imageFile ? (
                <div style={{ position: "relative" }}>
                  <img
                    src={URL.createObjectURL(imageFile)}
                    alt="Preview"
                    style={{
                      width: "100%",
                      height: 160,
                      objectFit: "cover",
                      borderRadius: 10,
                      display: "block",
                    }}
                  />
                  <button
                    onClick={() => setImageFile(null)}
                    style={{
                      position: "absolute",
                      top: 8,
                      right: 8,
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      background: "rgba(0,0,0,0.6)",
                      border: "none",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <X size={13} color="#fff" />
                  </button>
                </div>
              ) : (
                <div
                  onClick={() => imageInputRef.current.click()}
                  style={{
                    height: 160,
                    border: "1px dashed #ccc",
                    borderRadius: 10,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    gap: 10,
                    transition: "background 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "#faf9f6")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "transparent")
                  }
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 10,
                      background: "#f0ede6",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Upload size={18} color="#888" />
                  </div>
                  <span
                    style={{
                      fontSize: 13,
                      color: "#aaa",
                      fontFamily: "system-ui, sans-serif",
                    }}
                  >
                    Drag & drop or click to upload
                  </span>
                </div>
              )}
              <input
                ref={imageInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e.target.files[0])}
                style={{ display: "none" }}
              />
            </div>
          </div>

          {/* Text input */}
          <div
            style={{
              background: "#fff",
              borderRadius: 16,
              border: "1px solid #e8e5de",
              padding: "1.5rem",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: "1rem",
              }}
            >
              <Stethoscope size={15} color="#888" />
              <span
                style={{
                  fontSize: 12,
                  color: "#888",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  fontFamily: "system-ui, sans-serif",
                }}
              >
                Describe your symptoms
              </span>
            </div>
            <textarea
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="e.g. I've had a persistent headache for two days, mild fever, and sore throat…"
              style={{
                width: "100%",
                minHeight: 100,
                border: "none",
                outline: "none",
                resize: "vertical",
                fontSize: 15,
                color: "#1a1a1a",
                fontFamily: "'Georgia', serif",
                lineHeight: 1.6,
                background: "transparent",
                boxSizing: "border-box",
              }}
            />
          </div>

          {/* Transcription result */}
          {speechText && (
            <div
              style={{
                background: "#f0ede6",
                borderRadius: 16,
                padding: "1.25rem 1.5rem",
                animation: "slide-up 0.3s ease",
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  color: "#888",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  fontFamily: "system-ui, sans-serif",
                  display: "block",
                  marginBottom: "0.5rem",
                }}
              >
                Transcription
              </span>
              <p
                style={{
                  margin: 0,
                  fontSize: 14,
                  color: "#444",
                  fontFamily: "system-ui, sans-serif",
                  lineHeight: 1.6,
                }}
              >
                {speechText}
              </p>
            </div>
          )}

          {/* Action buttons */}
          <div style={{ display: "flex", gap: "0.75rem" }}>
            <button
              onClick={handleSubmit}
              disabled={loading || !hasInput}
              style={{
                flex: 1,
                padding: "14px 24px",
                background: loading ? "#e8e5de" : "#1a1a1a",
                color: loading ? "#999" : "#f0ede6",
                border: "none",
                borderRadius: 12,
                fontSize: 15,
                fontFamily: "'Georgia', serif",
                cursor: loading || !hasInput ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                transition: "background 0.2s, transform 0.1s",
                opacity: !hasInput ? 0.5 : 1,
              }}
              onMouseEnter={(e) => {
                if (!loading && hasInput)
                  e.currentTarget.style.background = "#333";
              }}
              onMouseLeave={(e) => {
                if (!loading && hasInput)
                  e.currentTarget.style.background = "#1a1a1a";
              }}
            >
              {loading ? (
                <>
                  <span>Analysing</span>
                  <span style={{ display: "flex", gap: 3 }}>
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        style={{
                          width: 5,
                          height: 5,
                          borderRadius: "50%",
                          background: "#888",
                          display: "inline-block",
                          animation: `dot-blink 1.2s ease-in-out ${i * 0.2}s infinite`,
                        }}
                      />
                    ))}
                  </span>
                </>
              ) : (
                <>
                  <Send size={16} /> Submit for assessment
                </>
              )}
            </button>

            <button
              onClick={handleClear}
              style={{
                padding: "14px 20px",
                background: "transparent",
                color: "#888",
                border: "1px solid #e8e5de",
                borderRadius: 12,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontFamily: "system-ui, sans-serif",
                fontSize: 14,
                transition: "border-color 0.2s, color 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#aaa";
                e.currentTarget.style.color = "#1a1a1a";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#e8e5de";
                e.currentTarget.style.color = "#888";
              }}
            >
              <Trash2 size={15} /> Clear
            </button>
          </div>

          {/* Doctor response */}
          {doctorResponse && (
            <div
              style={{
                background: "#fff",
                borderRadius: 16,
                border: "1px solid #e8e5de",
                padding: "1.75rem",
                animation: "slide-up 0.35s ease",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: "1.25rem",
                }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    background: "#c8f0a0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Activity size={15} color="#1a1a1a" />
                </div>
                <div>
                  <p
                    style={{
                      margin: 0,
                      fontSize: 14,
                      fontWeight: 600,
                      color: "#1a1a1a",
                      fontFamily: "system-ui, sans-serif",
                    }}
                  >
                    AI Assessment
                  </p>
                  <p
                    style={{
                      margin: 0,
                      fontSize: 11,
                      color: "#999",
                      fontFamily: "system-ui, sans-serif",
                    }}
                  >
                    Not a substitute for professional medical advice
                  </p>
                </div>
              </div>
              <div
                style={{
                  borderTop: "1px solid #f0ede6",
                  paddingTop: "1.25rem",
                }}
              >
                <p
                  style={{
                    margin: 0,
                    fontSize: 15,
                    color: "#333",
                    fontFamily: "'Georgia', serif",
                    lineHeight: 1.8,
                    whiteSpace: "pre-wrap",
                  }}
                >
                  {doctorResponse}
                </p>
              </div>
              <div
                style={{
                  marginTop: "1.25rem",
                  padding: "0.75rem 1rem",
                  background: "#faf9f6",
                  borderRadius: 8,
                }}
              >
                <p
                  style={{
                    margin: 0,
                    fontSize: 12,
                    color: "#aaa",
                    fontFamily: "system-ui, sans-serif",
                  }}
                >
                  This assessment is AI-generated and for informational purposes
                  only. Please consult a licensed physician for medical
                  decisions.
                </p>
              </div>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer
          style={{
            borderTop: "1px solid #e8e5de",
            padding: "1.5rem 2rem",
            textAlign: "center",
            background: "#fff",
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: 12,
              color: "#bbb",
              fontFamily: "system-ui, sans-serif",
            }}
          >
            © {new Date().getFullYear()} MedAI Consult — for informational use
            only
          </p>
        </footer>
      </div>
    </>
  );
}
