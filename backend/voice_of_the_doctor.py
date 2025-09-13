# voice_of_the_doctor.py
import os
from gtts import gTTS

try:
    import elevenlabs
    from elevenlabs.client import ElevenLabs
except Exception:
    elevenlabs = None

ELEVEN_API_KEY = os.getenv("ELEVEN_API_KEY")

def text_to_speech(input_text, output_filepath):
    if ELEVEN_API_KEY and elevenlabs:
        try:
            client = ElevenLabs(api_key=ELEVEN_API_KEY)
            audio = client.generate(
                text=input_text,
                voice="Aria",
                output_format="mp3_22050_32",
                model="eleven_turbo_v2"
            )
            elevenlabs.save(audio, output_filepath)
            return
        except Exception:
            pass

    # fallback to gTTS
    tts = gTTS(text=input_text, lang="en", slow=False)
    tts.save(output_filepath)
