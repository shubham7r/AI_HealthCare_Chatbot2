// DashboardsPage.jsx
import React, { useState, useRef } from "react";
import { Mic, Square, Trash2, Stethoscope } from "lucide-react";
import jsPDF from "jspdf";

export default function DashboardsPage() {
  const audioRef = useRef(null);
  const [audioFile, setAudioFile] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [speechText, setSpeechText] = useState("");
  const [textInput, setTextInput] = useState("");
  const [doctorResponse, setDoctorResponse] = useState("");
  const [recording, setRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [recordedAudio, setRecordedAudio] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_BASE = "http://localhost:8080";

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result || "";
        const base64 = result.includes(",") ? result.split(",")[1] : result;
        resolve(base64);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  // Audio Recording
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
          new File([blob], "recorded_voice.mp3", { type: "audio/mp3" })
        );
      };
      recorder.start();
      setMediaRecorder(recorder);
      setRecording(true);
    } catch (err) {
      console.error("Mic access error:", err);
      alert("Microphone access denied!");
    }
  };

  const stopRecording = () => {
    if (mediaRecorder) {
      mediaRecorder.stop();
      setRecording(false);
    }
  };

  // Submit input to backend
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
        const base64 = await toBase64(imageFile);
        formData.append("image_base64", base64);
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

        if (data.audio_url && audioRef.current) {
          audioRef.current.src = data.audio_url;
          try {
            await audioRef.current.play();
          } catch (e) {
            console.warn("Autoplay blocked or failed:", e);
          }
        }
      } else {
        setDoctorResponse(data.error || `Server error (${res.status})`);
      }
    } catch (err) {
      console.error("Network/client error:", err);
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
  };

  // ✅ Enhanced PDF with colors and fonts
  const handleDownloadReport = () => {
    try {
      const pdf = new jsPDF("p", "mm", "a4");

      // Header
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(22);
      pdf.setTextColor(30, 144, 255); // Dodger Blue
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
      pdf.setFontSize(12);

      // Section Helper Function
      const addSection = (title, content, color = [0, 0, 0]) => {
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

      // Speech-to-Text
      addSection(
        "Speech to Text:",
        speechText || "No speech transcription available.",
        [255, 99, 71] // Tomato red
      );

      // Symptoms
      addSection(
        "Patient Symptoms:",
        textInput || "No symptom description provided.",
        [34, 139, 34] // Forest green
      );

      // Doctor Response
      addSection(
        "Doctor’s Response:",
        doctorResponse || "No diagnosis available.",
        [75, 0, 130] // Indigo
      );

      // Image Section
      if (imageFile) {
        const img = new Image();
        img.src = URL.createObjectURL(imageFile);

        img.onload = () => {
          const aspectRatio = img.width / img.height;
          const imgWidth = 60;
          const imgHeight = imgWidth / aspectRatio;

          y += 7;
          pdf.setFont("helvetica", "bold");
          pdf.setTextColor(0, 102, 204); // Blue
          pdf.text("Uploaded Image:", 15, y);
          y += 7;

          pdf.addImage(img, "JPEG", 15, y, imgWidth, imgHeight);

          // Footer
          pdf.setFont("helvetica", "italic");
          pdf.setFontSize(10);
          pdf.setTextColor(120);
          pdf.text("Report generated by AI Healthcare System", 105, 285, {
            align: "center",
          });

          pdf.save(
            `AI_Report_${new Date().toISOString().replace(/[:.]/g, "-")}.pdf`
          );
        };
      } else {
        // Footer without image
        pdf.setFont("helvetica", "italic");
        pdf.setFontSize(10);
        pdf.setTextColor(120);
        pdf.text("Report generated by AI Healthcare System", 105, 285, {
          align: "center",
        });

        pdf.save(
          `AI_Report_${new Date().toISOString().replace(/[:.]/g, "-")}.pdf`
        );
      }
    } catch (error) {
      console.error("PDF generation failed", error);
      alert("PDF generation failed. Try again.");
    }
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col">
      <header className="bg-gray-800 p-5 text-center shadow-lg">
        <h1 className="text-3xl font-bold text-sky-400 flex justify-center items-center gap-2">
          <Stethoscope size={30} /> AI Healthcare Dashboard
        </h1>
      </header>

      <main className="flex-grow p-6">
        <div className="grid gap-6 md:grid-cols-2 max-w-7xl mx-auto">
          {/* Patient Inputs */}
          <section className="bg-gray-800 rounded-2xl p-6 shadow-lg">
            <h2 className="text-xl font-semibold mb-5 border-b border-gray-700 pb-2">
              Patient Inputs
            </h2>

            {/* Audio Input */}
            <div className="mb-6">
              <label className="block mb-2 text-sm font-medium">
                Audio Input
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                {!recording ? (
                  <button
                    onClick={startRecording}
                    className="cursor-pointer bg-green-600 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700 w-full sm:w-auto justify-center"
                  >
                    <Mic size={18} /> Record
                  </button>
                ) : (
                  <button
                    onClick={stopRecording}
                    className="cursor-pointer bg-red-600 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-red-700 w-full sm:w-auto justify-center"
                  >
                    <Square size={18} /> Stop
                  </button>
                )}
              </div>
              {recordedAudio && (
                <audio controls className="mt-3 w-full">
                  <source
                    src={URL.createObjectURL(recordedAudio)}
                    type="audio/mp3"
                  />
                  Your browser does not support the audio element.
                </audio>
              )}
            </div>

            {/* Image Input */}
            <div className="mb-6">
              <label className="block mb-2 text-sm font-medium">
                Upload Image
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImageFile(e.target.files[0])}
                className="w-full p-2 rounded-lg cursor-pointer bg-gray-700 border border-gray-600 text-sm"
              />
              {imageFile && (
                <div className="mt-3 flex justify-center">
                  <img
                    src={URL.createObjectURL(imageFile)}
                    alt="Preview"
                    className="w-40 h-40 object-cover rounded-xl shadow-md"
                  />
                </div>
              )}
            </div>

            {/* Symptoms */}
            <div>
              <label className="block mb-2 text-sm font-medium">
                Describe Symptoms
              </label>
              <textarea
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                placeholder="Type your symptoms here..."
                className="w-full h-28 p-3 rounded-xl bg-gray-700 border border-gray-600 resize-none text-sm"
              />
            </div>
          </section>

          {/* Diagnosis */}
          <section className="bg-gray-800 rounded-2xl p-6 shadow-lg">
            <h2 className="text-xl font-semibold mb-5 border-b border-gray-700 pb-2">
              AI Diagnosis
            </h2>

            <div className="mb-5">
              <label className="block mb-2 text-sm font-medium">
                Speech to Text
              </label>
              <textarea
                value={speechText}
                readOnly
                placeholder="Speech transcription will appear here..."
                className="w-full h-20 p-3 rounded-xl bg-gray-700 border border-gray-600 resize-none text-sm"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium">
                Doctor's Response
              </label>
              <div className="bg-gray-700 rounded-xl p-4 border border-gray-600 text-sm leading-relaxed">
                {doctorResponse ||
                  "The doctor's response will appear here after analysis."}
              </div>

              <audio ref={audioRef} controls className="mt-3 w-full">
                Your browser does not support audio playback.
              </audio>

              <div className="mt-4">
                <button
                  onClick={handleDownloadReport}
                  className="bg-purple-600 cursor-pointer hover:bg-purple-700 px-4 py-2 rounded-lg font-semibold text-sm"
                >
                  Download Report
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center">
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-blue-600 cursor-pointer hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold w-full sm:w-auto"
          >
            {loading ? "Processing..." : "Submit"}
          </button>
          <button
            onClick={handleClear}
            className="bg-gray-600 cursor-pointer hover:bg-gray-700 px-6 py-3 rounded-lg font-semibold flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            <Trash2 size={18} /> Clear
          </button>
        </div>
      </main>

      <footer className="bg-gray-800 text-gray-400 text-center py-4">
        © {new Date().getFullYear()} AI Healthcare Dashboard. All Rights
        Reserved.
      </footer>
    </div>
  );
}
