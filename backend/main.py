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

UPLOAD_DIR = "uploads"
STATIC_DIR = "static"
os.makedirs(UPLOAD_DIR, exist_ok=True)
os.makedirs(STATIC_DIR, exist_ok=True)

app = Flask(__name__)
CORS(app)

SYSTEM_PROMPT = """
You are a professional doctor speaking directly to the patient.

When an image or description is provided, always reply in exactly three short paragraphs:

Paragraph 1 — Diagnosis:
Clearly explain what condition or disease the patient may have and why, based on the provided information.

Paragraph 2 — Treatment & Advice:
Offer remedies, skincare or lifestyle tips, and if appropriate, mention common medications with typical dosage ranges. Write as continuous speech, not lists.

Paragraph 3 — Consultation:
If the condition is severe, persistent, or worsening, advise the patient to consult a qualified doctor or seek urgent medical care. Keep the tone calm and supportive.

Make sure each paragraph is separated by a blank line, 2–4 sentences each, and easy for a patient to read aloud or listen to.
"""  


MODEL_NAME = "meta-llama/llama-4-scout-17b-16e-instruct"

# ---------------------------------------------------
# Routes
# ---------------------------------------------------
@app.route("/api/diagnose", methods=["POST"])
def diagnose():
    """
    Diagnose route:
    - Accepts JSON or multipart/form-data with:
        - query (optional symptom text)
        - image_base64 (optional)
        - audio file (optional)
    """
    try:
        query = None
        image_base64 = None
        speech_text = ""

        # Handle JSON
        if request.is_json:
            data = request.get_json()
            query = data.get("query")
            image_base64 = data.get("image_base64")

        # Handle multipart/form-data
        else:
            query = request.form.get("query")
            image_base64 = request.form.get("image_base64")
            audio_file = request.files.get("file")
            if audio_file:
                ts = int(time.time())
                audio_filename = f"patient_{ts}.mp3"
                audio_path = os.path.join(UPLOAD_DIR, audio_filename)
                audio_file.save(audio_path)
                logging.info(f"Saved audio file: {audio_filename}")
                try:
                    speech_text = transcribe_with_groq(
                        stt_model="whisper-large-v3",
                        audio_filepath=audio_path,
                        GROQ_API_KEY=GROQ_API_KEY
                    )
                    if not query:
                        query = speech_text
                except Exception as e:
                    return jsonify({"error": f"Transcription failed: {e}"}), 500

        if not query and not image_base64:
            return jsonify({"error": "No input provided (text, audio, or image)"}), 400

        prompt = SYSTEM_PROMPT + "\n\n" + (query or "")

        # Analyze (text + optional image)
        try:
            doctor_response = analyze_text_or_image(
                query=prompt,
                model=MODEL_NAME,
                encoded_image=image_base64
            )
        except Exception as e:
            doctor_response = f"Failed to analyze: {e}"

        # Create TTS and serve it statically
        tts_filename = f"doctor_{int(time.time())}.mp3"
        tts_path = os.path.join(STATIC_DIR, tts_filename)
        try:
            text_to_speech(input_text=doctor_response, output_filepath=tts_path)
            base_url = request.host_url.rstrip("/")
            audio_url = f"{base_url}/static/{tts_filename}"
        except Exception:
            audio_url = None

        return jsonify({
            "speechText": speech_text,
            "response": doctor_response,
            "audio_url": audio_url
        })

    except Exception as e:
        logging.error(f"Error in /api/diagnose: {e}")
        return jsonify({"error": str(e)}), 500


@app.route("/api/transcribe", methods=["POST"])
def transcribe_audio():
    """
    Transcribe audio files sent as multipart/form-data.
    """
    if "file" not in request.files:
        return jsonify({"error": "No audio file provided"}), 400

    audio_file = request.files["file"]
    logging.info(f"Received audio file: {audio_file.filename}")

    try:
        # Save temporarily
        ts = int(time.time())
        audio_filename = f"patient_{ts}.mp3"
        audio_path = os.path.join(UPLOAD_DIR, audio_filename)
        audio_file.save(audio_path)

        text = transcribe_with_groq(
            stt_model="whisper-large-v3",
            audio_filepath=audio_path,
            GROQ_API_KEY=GROQ_API_KEY
        )
        return jsonify({"text": text})
    except Exception as e:
        logging.error(f"Error transcribing audio: {e}")
        return jsonify({"error": str(e)}), 500


# Serve static TTS files
@app.route("/static/<path:filename>")
def serve_static(filename):
    return send_from_directory(STATIC_DIR, filename)


# ---------------------------------------------------
# Run server
# ---------------------------------------------------
if __name__ == "__main__":
    app.run(debug=True, port=8080)
