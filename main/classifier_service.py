import os
from dotenv import load_dotenv
from google import genai

load_dotenv()

client = genai.Client(api_key=os.environ["GEMINI_API_KEY"])

def generate_response(email):
    interaction = client.interactions.create(
        model="gemini-3.5-flash-lite",
        input=[
            {"type":"text","text":"Classify the following email into exactly one of these categories:-marketing -social -work -other. Return ONLY the category name. No explanation."},
                {"type":"text","text":email}
            
            ]
    )
    return interaction.output_text


