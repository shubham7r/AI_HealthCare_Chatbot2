# voice_of_the_patient.py
import os
from groq import Groq

def transcribe_with_groq(stt_model, audio_filepath, GROQ_API_KEY=None):
    api_key = GROQ_API_KEY or os.getenv("GROQ_API_KEY")
    if not api_key:
        raise ValueError("GROQ_API_KEY not set")
    client = Groq(api_key=api_key)
    with open(audio_filepath, "rb") as audio_file:
        transcription = client.audio.transcriptions.create(
            model=stt_model,
            file=audio_file,
            language="en"
        )
    # transcription may be an object or dict; try to extract 'text'
    text = getattr(transcription, "text", None)
    if not text and isinstance(transcription, dict):
        text = transcription.get("text")
    return text or ""
