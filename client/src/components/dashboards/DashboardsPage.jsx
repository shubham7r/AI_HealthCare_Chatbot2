import React, { useState, useRef, useEffect } from "react";
import {
  Mic,
  Square,
  Trash2,
  Stethoscope,
  Upload,
  FileText,
  Activity,
  ChevronRight,
  Zap,
} from "lucide-react";
import jsPDF from "jspdf";

const PulseRing = ({ active }) => (
  <span className={`pulse-ring ${active ? "active" : ""}`} />
);

// ── Live Clock Hook ──────────────────────────────────────────
function useLiveClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const time = now.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
  const date = now.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return { time, date };
}

export default function DashboardsPage() {
  const audioRef = useRef(null);
  const fileInputRef = useRef(null);
  const timerRef = useRef(null);

  const [audioFile, setAudioFile] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [speechText, setSpeechText] = useState("");
  const [textInput, setTextInput] = useState("");
  const [doctorResponse, setDoctorResponse] = useState("");
  const [recording, setRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [recordedAudio, setRecordedAudio] = useState(null);
  const [loading, setLoading] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [reportsToday, setReportsToday] = useState(0);

  // ── live clock (updates every second) ──
  const { time: clockTime, date: clockDate } = useLiveClock();

  const API_BASE = "http://localhost:8080";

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

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks = [];
      recorder.ondataavailable = (e) => chunks.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: "audio/mp3" });
        setRecordedAudio(blob);
        setAudioFile(
          new File([blob], "recorded_voice.mp3", { type: "audio/mp3" }),
        );
      };
      recorder.start();
      setMediaRecorder(recorder);
      setRecording(true);
      setRecordingTime(0);
      timerRef.current = setInterval(
        () => setRecordingTime((t) => t + 1),
        1000,
      );
    } catch {
      alert("Microphone access denied!");
    }
  };

  const stopRecording = () => {
    if (mediaRecorder) {
      mediaRecorder.stop();
      setRecording(false);
      clearInterval(timerRef.current);
    }
  };

  const fmt = (s) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const handleSubmit = async () => {
    if (!textInput && !audioFile && !imageFile) {
      alert("Please provide some input (text, image or audio).");
      return;
    }
    setLoading(true);
    setDoctorResponse("");
    setSpeechText("");
    try {
      const formData = new FormData();
      if (audioFile) formData.append("file", audioFile);
      if (imageFile) {
        const b64 = await toBase64(imageFile);
        formData.append("image_base64", b64);
      }
      if (textInput) formData.append("query", textInput);

      const res = await fetch(`${API_BASE}/api/diagnose`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (res.ok) {
        setSpeechText(data.speechText || "");
        setDoctorResponse(data.response || "No response");
        setReportsToday((r) => r + 1); // ← increment counter
        if (data.audio_url && audioRef.current) {
          audioRef.current.src = data.audio_url;
          try {
            await audioRef.current.play();
          } catch {}
        }
      } else {
        setDoctorResponse(data.error || `Server error (${res.status})`);
      }
    } catch {
      setDoctorResponse("⚠️ Failed to reach server.");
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
    setRecordedAudio(null);
    setRecordingTime(0);
  };

  const handleDownloadReport = () => {
    try {
      const pdf = new jsPDF("p", "mm", "a4");
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(22);
      pdf.setTextColor(30, 144, 255);
      pdf.text("AI Healthcare Diagnosis Report", 105, 20, { align: "center" });
      pdf.setFontSize(10);
      pdf.setTextColor(100);
      pdf.setFont("helvetica", "normal");
      pdf.text(`Generated on: ${new Date().toLocaleString()}`, 105, 28, {
        align: "center",
      });
      pdf.setDrawColor(180);
      pdf.line(10, 32, 200, 32);

      let y = 45;
      const addSection = (title, content, color) => {
        pdf.setFont("helvetica", "bold");
        pdf.setTextColor(...color);
        pdf.text(title, 15, y);
        y += 7;
        pdf.setFont("helvetica", "normal");
        pdf.setTextColor(0);
        const lines = pdf.splitTextToSize(content, 180);
        pdf.text(lines, 15, y);
        y += lines.length * 7 + 5;
      };
      addSection(
        "Speech to Text:",
        speechText || "No speech transcription.",
        [255, 99, 71],
      );
      addSection(
        "Patient Symptoms:",
        textInput || "No symptoms provided.",
        [34, 139, 34],
      );
      addSection(
        "Doctor's Response:",
        doctorResponse || "No diagnosis available.",
        [75, 0, 130],
      );

      pdf.setFont("helvetica", "italic");
      pdf.setFontSize(10);
      pdf.setTextColor(120);
      pdf.text("Report generated by AI Healthcare System", 105, 285, {
        align: "center",
      });
      pdf.save(
        `AI_Report_${new Date().toISOString().replace(/[:.]/g, "-")}.pdf`,
      );
    } catch {
      alert("PDF generation failed.");
    }
  };

  // ────────────────────────────────────────────────────────────
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --bg:           #050d1a;
          --surface:      #0a1628;
          --surface-2:    #0f1e38;
          --border:       rgba(56,130,246,0.15);
          --border-hover: rgba(56,130,246,0.4);
          --accent:       #3b82f6;
          --accent-bright:#60a5fa;
          --accent-glow:  rgba(59,130,246,0.25);
          --teal:         #14b8a6;
          --rose:         #f43f5e;
          --text:         #e2e8f0;
          --text-muted:   #64748b;
          --text-dim:     #94a3b8;
          --radius:       16px;
          --font-display: 'Syne', sans-serif;
          --font-body:    'DM Sans', sans-serif;
        }

        body { background: var(--bg); color: var(--text); font-family: var(--font-body); }

        .dashboard-root {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background: var(--bg);
          position: relative;
          overflow-x: hidden;
        }
        .dashboard-root::before {
          content:''; position:fixed; top:-200px; left:-200px;
          width:600px; height:600px;
          background:radial-gradient(circle,rgba(59,130,246,.12) 0%,transparent 70%);
          border-radius:50%; pointer-events:none; z-index:0;
        }
        .dashboard-root::after {
          content:''; position:fixed; bottom:-200px; right:-200px;
          width:500px; height:500px;
          background:radial-gradient(circle,rgba(20,184,166,.1) 0%,transparent 70%);
          border-radius:50%; pointer-events:none; z-index:0;
        }

        /* HEADER */
        .header {
          position:sticky; top:0; z-index:100;
          background:rgba(5,13,26,.85);
          backdrop-filter:blur(20px);
          border-bottom:1px solid var(--border);
          padding:0 32px; height:72px;
          display:flex; align-items:center; justify-content:space-between;
        }
        .header-brand { display:flex; align-items:center; gap:12px; }
        .header-icon {
          width:42px; height:42px; border-radius:12px;
          background:linear-gradient(135deg,var(--accent),var(--teal));
          display:flex; align-items:center; justify-content:center;
          box-shadow:0 0 20px var(--accent-glow);
        }
        .header-title {
          font-family:var(--font-display); font-size:1.25rem; font-weight:700;
          letter-spacing:-0.02em;
          background:linear-gradient(90deg,#fff 0%,var(--accent-bright) 100%);
          -webkit-background-clip:text; -webkit-text-fill-color:transparent;
          background-clip:text;
        }
        .header-right { display:flex; align-items:center; gap:20px; }

        /* LIVE CLOCK */
        .live-clock {
          display:flex; flex-direction:column; align-items:flex-end; gap:1px;
          font-family:var(--font-display);
        }
        .clock-time {
          font-size:1.05rem; font-weight:700;
          color:var(--accent-bright); letter-spacing:0.05em; line-height:1;
        }
        .clock-date {
          font-size:0.68rem; font-weight:500;
          color:var(--text-muted); letter-spacing:0.03em;
        }

        .header-badge {
          font-size:.7rem; font-weight:500; letter-spacing:.08em;
          text-transform:uppercase; padding:4px 10px; border-radius:20px;
          background:rgba(59,130,246,.12); color:var(--accent-bright);
          border:1px solid rgba(59,130,246,.25);
          display:flex; align-items:center; gap:6px;
        }
        .status-dot {
          width:8px; height:8px; border-radius:50%;
          background:var(--teal); box-shadow:0 0 8px var(--teal);
          display:inline-block; animation:blink 2s infinite;
        }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:.3} }

        /* MAIN */
        .main {
          flex:1; position:relative; z-index:1;
          padding:40px 32px; max-width:1200px; width:100%; margin:0 auto;
        }

        /* STATS */
        .stats-row {
          display:grid; grid-template-columns:repeat(3,1fr);
          gap:16px; margin-bottom:32px;
          animation:fadeUp .5s ease both;
        }
        .stat-card {
          background:var(--surface); border:1px solid var(--border);
          border-radius:var(--radius); padding:20px 24px;
          display:flex; align-items:center; gap:16px;
          transition:border-color .2s,transform .2s;
        }
        .stat-card:hover { border-color:var(--border-hover); transform:translateY(-2px); }
        .stat-icon {
          width:44px; height:44px; border-radius:12px;
          display:flex; align-items:center; justify-content:center; flex-shrink:0;
        }
        .stat-icon.blue { background:rgba(59,130,246,.12); color:var(--accent-bright); }
        .stat-icon.teal { background:rgba(20,184,166,.12); color:var(--teal); }
        .stat-icon.rose { background:rgba(244,63,94,.12);  color:var(--rose); }
        .stat-label { font-size:.75rem; color:var(--text-muted); font-weight:500; letter-spacing:.04em; text-transform:uppercase; }
        .stat-value { font-family:var(--font-display); font-size:1.4rem; font-weight:700; margin-top:2px; }

        /* GRID */
        .grid-2 {
          display:grid; grid-template-columns:1fr 1fr;
          gap:24px; animation:fadeUp .6s .1s ease both;
        }

        /* CARD */
        .card {
          background:var(--surface); border:1px solid var(--border);
          border-radius:var(--radius); padding:28px;
          transition:border-color .2s; position:relative; overflow:hidden;
        }
        .card::before {
          content:''; position:absolute; top:0; left:0; right:0; height:2px;
          background:linear-gradient(90deg,var(--accent),var(--teal));
          opacity:0; transition:opacity .3s;
        }
        .card:hover::before { opacity:1; }
        .card:hover { border-color:var(--border-hover); }

        .card-header {
          display:flex; align-items:center; gap:10px;
          margin-bottom:24px; padding-bottom:16px; border-bottom:1px solid var(--border);
        }
        .card-header-icon {
          width:32px; height:32px; border-radius:8px;
          display:flex; align-items:center; justify-content:center;
        }
        .card-title { font-family:var(--font-display); font-size:1rem; font-weight:700; letter-spacing:-.01em; }

        .field-label {
          font-size:.72rem; font-weight:600; letter-spacing:.08em;
          text-transform:uppercase; color:var(--text-muted);
          margin-bottom:10px; display:flex; align-items:center; gap:6px;
        }
        .field-label::before {
          content:''; display:inline-block; width:3px; height:12px; border-radius:2px;
        }
        .field-label.blue::before { background:var(--accent); }
        .field-label.teal::before { background:var(--teal); }
        .field-label.rose::before { background:var(--rose); }

        /* RECORDING */
        .record-area { margin-bottom:24px; }
        .record-btn-wrap { position:relative; display:inline-flex; align-items:center; }
        .pulse-ring {
          position:absolute; inset:-6px; border-radius:50%;
          border:2px solid var(--rose); opacity:0; pointer-events:none;
        }
        .pulse-ring.active { animation:pulseRing 1.2s ease-out infinite; }
        @keyframes pulseRing { 0%{transform:scale(1);opacity:.8} 100%{transform:scale(1.6);opacity:0} }

        .btn-record {
          display:flex; align-items:center; gap:8px;
          padding:12px 22px; border-radius:40px;
          font-family:var(--font-body); font-weight:600; font-size:.875rem;
          cursor:pointer; transition:all .2s; border:none; position:relative;
        }
        .btn-record.idle {
          background:linear-gradient(135deg,#1e3a5f,#1a4f6a);
          color:var(--accent-bright); border:1px solid rgba(59,130,246,.3);
        }
        .btn-record.idle:hover { background:linear-gradient(135deg,#2a4f7f,#1e6080); box-shadow:0 0 20px var(--accent-glow); transform:scale(1.03); }
        .btn-record.recording {
          background:linear-gradient(135deg,#5f1e1e,#7a1a1a);
          color:#fca5a5; border:1px solid rgba(244,63,94,.3);
        }
        .btn-record.recording:hover { transform:scale(1.03); }

        .recording-timer {
          display:flex; align-items:center; gap:8px;
          margin-top:12px; font-family:var(--font-display);
          font-size:1.5rem; font-weight:700; color:var(--rose); letter-spacing:.04em;
        }
        .rec-dot { width:10px; height:10px; border-radius:50%; background:var(--rose); animation:blink .8s infinite; }

        /* UPLOAD */
        .upload-zone {
          border:2px dashed rgba(56,130,246,.2); border-radius:var(--radius);
          padding:24px; text-align:center; cursor:pointer;
          transition:all .2s; background:rgba(59,130,246,.03); margin-bottom:24px;
        }
        .upload-zone:hover { border-color:var(--accent); background:rgba(59,130,246,.07); }
        .upload-icon { color:var(--accent-bright); margin-bottom:8px; }
        .upload-text { font-size:.8rem; color:var(--text-dim); }
        .upload-text strong { color:var(--accent-bright); }
        .image-preview {
          width:100%; max-height:140px; object-fit:cover;
          border-radius:12px; border:1px solid var(--border); margin-top:12px;
        }

        /* TEXTAREA */
        .textarea {
          width:100%; background:rgba(255,255,255,.03);
          border:1px solid var(--border); border-radius:12px;
          padding:14px 16px; color:var(--text);
          font-family:var(--font-body); font-size:.875rem; line-height:1.6;
          resize:none; transition:border-color .2s,box-shadow .2s; outline:none;
        }
        .textarea:focus { border-color:var(--accent); box-shadow:0 0 0 3px var(--accent-glow); }
        .textarea::placeholder { color:var(--text-muted); }

        /* RESPONSE */
        .response-box {
          background:rgba(20,184,166,.04); border:1px solid rgba(20,184,166,.15);
          border-radius:12px; padding:18px; min-height:100px;
          font-size:.875rem; line-height:1.7; color:var(--text-muted);
        }
        .response-box.has-content { color:var(--text); }

        /* LOADING */
        .loading-bar {
          height:3px;
          background:linear-gradient(90deg,var(--accent),var(--teal),var(--accent));
          background-size:200% 100%;
          animation:shimmer 1.2s linear infinite;
          border-radius:2px; margin-bottom:16px;
        }
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }

        /* ACTIONS */
        .action-bar {
          display:flex; gap:16px; margin-top:32px;
          justify-content:center; flex-wrap:wrap;
          animation:fadeUp .7s .2s ease both;
        }
        .btn-primary {
          display:flex; align-items:center; gap:8px;
          padding:14px 32px; border-radius:40px;
          font-family:var(--font-body); font-weight:600; font-size:.9rem;
          cursor:pointer; transition:all .25s; border:none;
          background:linear-gradient(135deg,#1d4ed8,#0891b2);
          color:#fff; box-shadow:0 4px 20px rgba(29,78,216,.35);
        }
        .btn-primary:hover:not(:disabled) { transform:translateY(-2px); box-shadow:0 8px 30px rgba(29,78,216,.5); }
        .btn-primary:disabled { opacity:.5; cursor:not-allowed; }
        .btn-secondary {
          display:flex; align-items:center; gap:8px;
          padding:14px 28px; border-radius:40px;
          font-family:var(--font-body); font-weight:600; font-size:.9rem;
          cursor:pointer; transition:all .25s;
          border:1px solid var(--border); background:var(--surface-2); color:var(--text-dim);
        }
        .btn-secondary:hover { border-color:var(--border-hover); color:var(--text); transform:translateY(-2px); }
        .btn-download {
          display:inline-flex; align-items:center; gap:8px;
          padding:10px 20px; border-radius:30px;
          font-family:var(--font-body); font-weight:600; font-size:.8rem;
          cursor:pointer; transition:all .25s;
          border:1px solid rgba(168,85,247,.3); background:rgba(168,85,247,.1); color:#c084fc;
          margin-top:14px;
        }
        .btn-download:hover { background:rgba(168,85,247,.2); transform:translateY(-1px); box-shadow:0 4px 16px rgba(168,85,247,.2); }

        /* FOOTER */
        .footer {
          text-align:center; padding:20px;
          border-top:1px solid var(--border);
          font-size:.75rem; color:var(--text-muted);
          position:relative; z-index:1;
        }

        @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        @keyframes spin   { to{transform:rotate(360deg)} }

        /* RESPONSIVE */
        @media(max-width:900px) {
          .grid-2 { grid-template-columns:1fr; }
          .main { padding:24px 20px; }
        }
        @media(max-width:600px) {
          .stats-row { grid-template-columns:1fr; }
          .header { padding:0 16px; }
          .live-clock { display:none; }
          .action-bar { flex-direction:column; align-items:stretch; }
          .btn-primary,.btn-secondary { justify-content:center; }
          .card { padding:18px; }
        }
      `}</style>

      <div className="dashboard-root">
        {/* ── HEADER ── */}
        <header className="header">
          <div className="header-brand">
            <div className="header-icon">
              <Stethoscope size={20} color="#fff" />
            </div>
            <span className="header-title">AI Healthcare</span>
          </div>

          <div className="header-right">
            {/* LIVE CLOCK — re-renders every second */}
            <div className="live-clock">
              <span className="clock-time">{clockTime}</span>
              <span className="clock-date">{clockDate}</span>
            </div>

            <span className="header-badge">
              <span className="status-dot" />
              System Online
            </span>
          </div>
        </header>

        {/* ── MAIN ── */}
        <main className="main">
          {/* Stats row */}
          <div className="stats-row">
            <div className="stat-card">
              <div className="stat-icon blue">
                <Activity size={20} />
              </div>
              <div>
                <div className="stat-label">AI Model</div>
                <div
                  className="stat-value"
                  style={{ fontSize: "1rem", color: "var(--accent-bright)" }}
                >
                  Diagnostic v2
                </div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon teal">
                <Zap size={20} />
              </div>
              <div>
                <div className="stat-label">Response Mode</div>
                <div
                  className="stat-value"
                  style={{ fontSize: "1rem", color: "var(--teal)" }}
                >
                  Real-time
                </div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon rose">
                <FileText size={20} />
              </div>
              <div>
                <div className="stat-label">Reports Today</div>
                {/* increments each time a diagnosis succeeds */}
                <div className="stat-value" style={{ color: "var(--rose)" }}>
                  {reportsToday}
                </div>
              </div>
            </div>
          </div>

          {/* Two-column grid */}
          <div className="grid-2">
            {/* LEFT — Patient Inputs */}
            <div className="card">
              <div className="card-header">
                <div
                  className="card-header-icon"
                  style={{
                    background: "rgba(59,130,246,.12)",
                    color: "var(--accent-bright)",
                  }}
                >
                  <Mic size={16} />
                </div>
                <span className="card-title">Patient Inputs</span>
              </div>

              {/* Audio */}
              <div className="record-area">
                <div className="field-label blue">Voice Recording</div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    flexWrap: "wrap",
                  }}
                >
                  <div className="record-btn-wrap">
                    <PulseRing active={recording} />
                    {!recording ? (
                      <button
                        className="btn-record idle"
                        onClick={startRecording}
                      >
                        <Mic size={16} /> Start Recording
                      </button>
                    ) : (
                      <button
                        className="btn-record recording"
                        onClick={stopRecording}
                      >
                        <Square size={16} /> Stop
                      </button>
                    )}
                  </div>
                  {recording && (
                    <div className="recording-timer">
                      <span className="rec-dot" />
                      {fmt(recordingTime)}
                    </div>
                  )}
                </div>
                {recordedAudio && (
                  <audio controls style={{ width: "100%", marginTop: 14 }}>
                    <source
                      src={URL.createObjectURL(recordedAudio)}
                      type="audio/mp3"
                    />
                  </audio>
                )}
              </div>

              {/* Image */}
              <div style={{ marginBottom: 24 }}>
                <div className="field-label teal">Medical Image</div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={(e) => setImageFile(e.target.files[0])}
                />
                <div
                  className="upload-zone"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <div className="upload-icon">
                    <Upload size={24} />
                  </div>
                  <div className="upload-text">
                    <strong>Click to upload</strong> or drag &amp; drop
                    <br />
                    PNG, JPG, DICOM supported
                  </div>
                </div>
                {imageFile && (
                  <img
                    src={URL.createObjectURL(imageFile)}
                    alt="Preview"
                    className="image-preview"
                  />
                )}
              </div>

              {/* Symptoms */}
              <div>
                <div className="field-label rose">Symptom Description</div>
                <textarea
                  className="textarea"
                  style={{ height: 110 }}
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder="Describe your symptoms in detail…"
                />
              </div>
            </div>

            {/* RIGHT — AI Diagnosis */}
            <div className="card">
              <div className="card-header">
                <div
                  className="card-header-icon"
                  style={{
                    background: "rgba(20,184,166,.12)",
                    color: "var(--teal)",
                  }}
                >
                  <Activity size={16} />
                </div>
                <span className="card-title">AI Diagnosis</span>
              </div>

              {loading && <div className="loading-bar" />}

              <div style={{ marginBottom: 22 }}>
                <div className="field-label blue">Speech Transcription</div>
                <textarea
                  className="textarea"
                  style={{ height: 80 }}
                  value={speechText}
                  readOnly
                  placeholder="Voice transcription will appear here after submission…"
                />
              </div>

              <div>
                <div className="field-label teal">Doctor's Assessment</div>
                <div
                  className={`response-box ${doctorResponse ? "has-content" : ""}`}
                >
                  {loading ? (
                    <span
                      style={{
                        color: "var(--accent-bright)",
                        fontStyle: "italic",
                      }}
                    >
                      Analyzing your inputs…
                    </span>
                  ) : doctorResponse ? (
                    doctorResponse
                  ) : (
                    <span
                      style={{
                        color: "var(--text-muted)",
                        fontStyle: "italic",
                      }}
                    >
                      The AI doctor's response will appear here after you submit
                      your inputs.
                    </span>
                  )}
                </div>

                <audio
                  ref={audioRef}
                  controls
                  style={{
                    width: "100%",
                    marginTop: 14,
                    display: doctorResponse ? "block" : "none",
                  }}
                />

                <button className="btn-download" onClick={handleDownloadReport}>
                  <FileText size={14} /> Download PDF Report
                </button>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="action-bar">
            <button
              className="btn-primary"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span
                    style={{
                      width: 16,
                      height: 16,
                      border: "2px solid rgba(255,255,255,.3)",
                      borderTop: "2px solid #fff",
                      borderRadius: "50%",
                      display: "inline-block",
                      animation: "spin .8s linear infinite",
                    }}
                  />
                  Analyzing…
                </>
              ) : (
                <>
                  <ChevronRight size={18} /> Run Diagnosis
                </>
              )}
            </button>
            <button className="btn-secondary" onClick={handleClear}>
              <Trash2 size={16} /> Clear All
            </button>
          </div>
        </main>

        <footer className="footer">
          © {new Date().getFullYear()} AI Healthcare Dashboard — All data
          processed securely
        </footer>
      </div>
    </>
  );
}
