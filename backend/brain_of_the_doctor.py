import os
from groq import Groq

def analyze_text_or_image(query, model, encoded_image=None):
    api_key = os.getenv("GROQ_API_KEY")

    if not api_key:
        raise ValueError("GROQ_API_KEY not set")

    client = Groq(api_key=api_key)

    content = [{"type": "text", "text": query}]

    if encoded_image:
        if encoded_image.startswith("data:"):
            encoded_image = encoded_image.split(",", 1)[1]

        content.append({
            "type": "image_url",
            "image_url": {
                "url": f"data:image/jpeg;base64,{encoded_image}"
            }
        })

    messages = [{"role": "user", "content": content}]

    response = client.chat.completions.create(
        messages=messages,
        model=model
    )

    return response.choices[0].message.content