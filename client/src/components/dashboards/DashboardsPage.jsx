import React, { useState, useRef } from "react";
<<<<<<< HEAD
import { Trash2, Stethoscope, Mic, Square } from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function DashboardsPage() {
  const audioRef = useRef(null);

=======
import { Mic, Square, Trash2, Stethoscope } from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function GeneralMedicine() {
  const audioRef = useRef(null); // <-- added
>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
  const [audioFile, setAudioFile] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [speechText, setSpeechText] = useState("");
  const [textInput, setTextInput] = useState("");
  const [doctorResponse, setDoctorResponse] = useState("");
<<<<<<< HEAD
  const [loading, setLoading] = useState(false);

  // Audio Recorder state
  const [recording, setRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [recordedAudio, setRecordedAudio] = useState(null);

  // --- Utility functions ---
  const getApiBase = () => {
    const fallback = "http://localhost:8080";
    try {
      if (import.meta?.env?.VITE_API_URL) return import.meta.env.VITE_API_URL;
    } catch {}
    try {
      if (process?.env?.REACT_APP_API_URL) return process.env.REACT_APP_API_URL;
=======
  const [recording, setRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [recordedAudio, setRecordedAudio] = useState(null);
  const [loading, setLoading] = useState(false);

  // Resolve API base
  const getApiBase = () => {
    const fallback = "http://localhost:8080";
    try {
      if (
        typeof import.meta !== "undefined" &&
        import.meta.env &&
        import.meta.env.VITE_API_URL
      ) {
        return import.meta.env.VITE_API_URL;
      }
    } catch {}
    try {
      if (
        typeof process !== "undefined" &&
        process.env &&
        process.env.REACT_APP_API_URL
      ) {
        return process.env.REACT_APP_API_URL;
      }
>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
    } catch {}
    try {
      if (typeof window !== "undefined" && window.__API_BASE__) {
        return window.__API_BASE__;
      }
    } catch {}
    return fallback;
  };
<<<<<<< HEAD
=======

>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
  const API_BASE = getApiBase();

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result || "";
<<<<<<< HEAD
        resolve(result.includes(",") ? result.split(",")[1] : result);
=======
        const base64 = result.includes(",") ? result.split(",")[1] : result;
        resolve(base64);
>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

<<<<<<< HEAD
  // --- Recording Handlers ---
=======
>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks = [];
<<<<<<< HEAD

=======
>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
      recorder.ondataavailable = (e) => chunks.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: "audio/mp3" });
        setRecordedAudio(blob);
        setAudioFile(
          new File([blob], "recorded_voice.mp3", { type: "audio/mp3" })
        );
<<<<<<< HEAD
        stream.getTracks().forEach((track) => track.stop());
      };

=======
      };
>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
      recorder.start();
      setMediaRecorder(recorder);
      setRecording(true);
    } catch (err) {
<<<<<<< HEAD
      console.error("Mic error:", err);
=======
      console.error("Mic access error:", err);
>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
      alert("Microphone access denied!");
    }
  };

  const stopRecording = () => {
    if (mediaRecorder) {
      mediaRecorder.stop();
      setRecording(false);
    }
  };

<<<<<<< HEAD
  // --- API Submission ---
=======
>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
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
<<<<<<< HEAD
=======

        // Auto-play returned audio if exists
>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
        if (data.audio_url && audioRef.current) {
          audioRef.current.src = data.audio_url;
          try {
            await audioRef.current.play();
          } catch (e) {
<<<<<<< HEAD
            console.warn("Autoplay blocked:", e);
=======
            console.warn("Autoplay blocked or failed:", e);
>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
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

<<<<<<< HEAD
  // --- Clear Form ---
=======
>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
  const handleClear = () => {
    setAudioFile(null);
    setImageFile(null);
    setSpeechText("");
    setTextInput("");
    setDoctorResponse("");
    setRecordedAudio(null);
  };

<<<<<<< HEAD
  // --- PDF Download ---
=======
>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
  const handleDownloadReport = async () => {
    try {
      const reportElement = document.getElementById("report-content");
      if (!reportElement) return alert("No report content found");

<<<<<<< HEAD
=======
      if (imageFile) {
        try {
          const imgEl = reportElement.querySelector("img.report-image");
          if (imgEl) {
            const base64 = await toBase64(imageFile);
            const mime = imageFile.type || "image/png";
            imgEl.src = `data:${mime};base64,${base64}`;
          }
        } catch (e) {
          console.warn("Could not attach image preview for PDF:", e);
        }
      }

>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
      const canvas = await html2canvas(reportElement, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
      });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");

      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(
        `AI_Report_${new Date().toISOString().replace(/[:.]/g, "-")}.pdf`
      );
    } catch (error) {
      console.error("PDF generation failed", error);
<<<<<<< HEAD
=======
      const textReport = `Report - ${new Date().toLocaleString()}

Symptoms:
${textInput || "-"}

Speech Transcription:
${speechText || "-"}

Doctor Response:
${doctorResponse || "-"}`;
      const blob = new Blob([textReport], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `AI_Healthcare_Report_${Date.now()}.txt`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
    }
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col">
<<<<<<< HEAD
      {/* Header */}
=======
>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
      <header className="bg-gray-800 p-5 text-center shadow-lg">
        <h1 className="text-3xl font-bold text-sky-400 flex justify-center items-center gap-2">
          <Stethoscope size={30} /> AI Healthcare Chatbot
        </h1>
      </header>

      <main className="flex-grow p-6">
        <div className="grid gap-6 md:grid-cols-2 max-w-7xl mx-auto">
          {/* Patient Inputs */}
          <section className="bg-gray-800 rounded-2xl p-6 shadow-lg">
            <h2 className="text-xl font-semibold mb-5 border-b border-gray-700 pb-2">
              Patient Inputs
            </h2>

<<<<<<< HEAD
            {/* Audio Recorder */}
=======
            {/* Audio */}
>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
            <div className="mb-6">
              <label className="block mb-2 text-sm font-medium">
                Audio Input
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                {!recording ? (
                  <button
                    onClick={startRecording}
<<<<<<< HEAD
                    className="bg-green-600 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700 w-full sm:w-auto justify-center"
=======
                    className="cursor-pointer bg-green-600 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700 w-full sm:w-auto justify-center"
>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
                  >
                    <Mic size={18} /> Record
                  </button>
                ) : (
                  <button
                    onClick={stopRecording}
<<<<<<< HEAD
                    className="bg-red-600 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-red-700 w-full sm:w-auto justify-center"
=======
                    className="cursor-pointer bg-red-600 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-red-700 w-full sm:w-auto justify-center"
>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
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
<<<<<<< HEAD
                  Your browser does not support audio.
=======
                  Your browser does not support the audio element.
>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
                </audio>
              )}
            </div>

<<<<<<< HEAD
            {/* Image Upload */}
=======
            {/* Image */}
>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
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

<<<<<<< HEAD
            {/* Text Input */}
=======
            {/* Symptoms */}
>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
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

<<<<<<< HEAD
            {/* Speech to Text */}
=======
>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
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

<<<<<<< HEAD
            {/* Doctor Response */}
=======
>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
            <div>
              <label className="block mb-2 text-sm font-medium">
                Doctor's Response
              </label>
<<<<<<< HEAD
              <div className="bg-gray-700 rounded-xl p-4 border border-gray-600 text-sm leading-relaxed">
=======
              <div className="bg-gray-700 rounded-xl p-4 border border-gray-600 text-sm leading-relaxed mouse-pointer">
>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
                {doctorResponse ||
                  "The doctor's response will appear here after analysis."}
              </div>

<<<<<<< HEAD
=======
              {/* Audio player for TTS */}
>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
              <audio ref={audioRef} controls className="mt-3 w-full">
                Your browser does not support audio playback.
              </audio>

              <div className="mt-4">
                <button
                  onClick={handleDownloadReport}
<<<<<<< HEAD
                  className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg font-semibold text-sm"
=======
                  className="bg-purple-600 cursor-pointer hover:bg-purple-700 px-4 py-2 rounded-lg font-semibold text-sm mouse-pointer"
>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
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
<<<<<<< HEAD
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold w-full sm:w-auto"
=======
            className="bg-blue-600 cursor-pointer hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold w-full sm:w-auto"
>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
          >
            {loading ? "Processing..." : "Submit"}
          </button>
          <button
            onClick={handleClear}
<<<<<<< HEAD
            className="bg-gray-600 hover:bg-gray-700 px-6 py-3 rounded-lg font-semibold flex items-center gap-2 w-full sm:w-auto justify-center"
=======
            className="bg-gray-600 cursor-pointer hover:bg-gray-700 px-6 py-3 rounded-lg font-semibold flex items-center gap-2 w-full sm:w-auto justify-center"
>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
          >
            <Trash2 size={18} /> Clear
          </button>
        </div>

<<<<<<< HEAD
        {/* Hidden Report */}
=======
        {/* Hidden report for PDF */}
>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
        <div
          id="report-content"
          style={{
            position: "absolute",
            left: -10000,
            top: 0,
            width: 794,
            background: "#fff",
            color: "#000",
            padding: 20,
          }}
        >
          <h2>AI Healthcare Report</h2>
          <p>
            <strong>Date:</strong> {new Date().toLocaleString()}
          </p>
          <p>
            <strong>Symptoms:</strong> {textInput}
          </p>
          <p>
            <strong>Speech Text:</strong> {speechText}
          </p>
          <p>
            <strong>Doctor's Response:</strong> {doctorResponse}
          </p>
          {imageFile && (
            <img
              className="report-image"
              alt="Uploaded"
<<<<<<< HEAD
              src={URL.createObjectURL(imageFile)}
=======
>>>>>>> 6bf16fa49653057370e01b2b56c4057341c104fc
              style={{ maxWidth: "100%", marginTop: 8 }}
            />
          )}
        </div>
      </main>

      <footer className="bg-gray-800 text-gray-400 text-center py-4">
        © {new Date().getFullYear()} AI Healthcare Chatbot. All Rights Reserved.
      </footer>
    </div>
  );
}
