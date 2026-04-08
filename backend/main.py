import os
import time
import logging
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from dotenv import load_dotenv

from voice_of_the_patient import transcribe_with_groq
from brain_of_the_doctor import analyze_text_or_image
from voice_of_the_doctor import text_to_speech

# ---------------------------------------------------
# Setup
# ---------------------------------------------------
logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(levelname)s - %(message)s")

load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
ELEVEN_API_KEY = os.getenv("ELEVEN_API_KEY")

if not GROQ_API_KEY:
    raise ValueError("❌ GROQ_API_KEY is missing in .env file")

UPLOAD_DIR = "uploads"
STATIC_DIR = "static"

os.makedirs(UPLOAD_DIR, exist_ok=True)
os.makedirs(STATIC_DIR, exist_ok=True)

app = Flask(__name__)
CORS(app)

# ---------------------------------------------------
# Prompt
# ---------------------------------------------------
SYSTEM_PROMPT = """
You are a professional doctor speaking directly to the patient.

When an image or description is provided, always reply in exactly three short paragraphs:

Paragraph 1 — Diagnosis:
Clearly explain what condition or disease the patient may have and why.

Paragraph 2 — Treatment & Advice:
Offer remedies, lifestyle tips, and common medications.

Paragraph 3 — Consultation:
Advise when to consult a doctor.

Keep it simple and patient-friendly.
"""

MODEL_NAME = "meta-llama/llama-4-scout-17b-16e-instruct"

# ---------------------------------------------------
# Routes
# ---------------------------------------------------
@app.route("/api/diagnose", methods=["POST"])
def diagnose():
    try:
        query = None
        image_base64 = None
        speech_text = ""

        # ---------------- JSON INPUT ----------------
        if request.is_json:
            data = request.get_json()
            query = data.get("query")
            image_base64 = data.get("image_base64")

        # ---------------- FORM INPUT ----------------
        else:
            query = request.form.get("query")
            image_base64 = request.form.get("image_base64")

            audio_file = request.files.get("file")
            if audio_file:
                filename = f"patient_{int(time.time())}.mp3"
                audio_path = os.path.join(UPLOAD_DIR, filename)
                audio_file.save(audio_path)

                try:
                    speech_text = transcribe_with_groq(
                        stt_model="whisper-large-v3",
                        audio_filepath=audio_path
                    )
                    if not query:
                        query = speech_text
                except Exception as e:
                    return jsonify({"error": f"Transcription failed: {str(e)}"}), 500

        if not query and not image_base64:
            return jsonify({"error": "No input provided"}), 400

        prompt = SYSTEM_PROMPT + "\n\n" + (query or "")

        # ---------------- AI ANALYSIS ----------------
        try:
            doctor_response = analyze_text_or_image(
                query=prompt,
                model=MODEL_NAME,
                encoded_image=image_base64
            )
        except Exception as e:
            return jsonify({"error": f"AI analysis failed: {str(e)}"}), 500

        # ---------------- TEXT TO SPEECH ----------------
        audio_url = None
        try:
            tts_filename = f"doctor_{int(time.time())}.mp3"
            tts_path = os.path.join(STATIC_DIR, tts_filename)

            text_to_speech(doctor_response, tts_path)

            base_url = request.host_url.rstrip("/")
            audio_url = f"{base_url}/static/{tts_filename}"
        except Exception as e:
            logging.warning(f"TTS failed: {e}")

        return jsonify({
            "speechText": speech_text,
            "response": doctor_response,
            "audio_url": audio_url
        })

    except Exception as e:
        logging.error(f"/api/diagnose error: {e}")
        return jsonify({"error": str(e)}), 500


@app.route("/api/transcribe", methods=["POST"])
def transcribe_audio():
    try:
        if "file" not in request.files:
            return jsonify({"error": "No audio file provided"}), 400

        audio_file = request.files["file"]

        filename = f"patient_{int(time.time())}.mp3"
        audio_path = os.path.join(UPLOAD_DIR, filename)
        audio_file.save(audio_path)

        text = transcribe_with_groq(
            stt_model="whisper-large-v3",
            audio_filepath=audio_path
        )

        return jsonify({"text": text})

    except Exception as e:
        logging.error(f"Transcription error: {e}")
        return jsonify({"error": str(e)}), 500


@app.route("/static/<path:filename>")
def serve_static(filename):
    return send_from_directory(STATIC_DIR, filename)


# ---------------------------------------------------
# Run
# ---------------------------------------------------
if __name__ == "__main__":
    print("✅ Server running on http://localhost:8080")
    app.run(debug=True, port=8080)