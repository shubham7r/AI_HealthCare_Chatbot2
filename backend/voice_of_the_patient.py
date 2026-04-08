import os
from groq import Groq

def transcribe_with_groq(stt_model, audio_filepath):
    api_key = os.getenv("GROQ_API_KEY")

    if not api_key:
        raise ValueError("GROQ_API_KEY not set")

    client = Groq(api_key=api_key)

    with open(audio_filepath, "rb") as audio_file:
        transcription = client.audio.transcriptions.create(
            model=stt_model,
            file=audio_file
        )

    return transcription.text if hasattr(transcription, "text") else ""