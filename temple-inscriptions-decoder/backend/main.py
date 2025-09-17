from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
import pytesseract
import io
from difflib import SequenceMatcher
from transformers import MarianMTModel, MarianTokenizer
import torch
import os

app = FastAPI()

# Allow React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Force set Tesseract path (adjust if installed elsewhere)
pytesseract.pytesseract.tesseract_cmd = r"C:\Program Files\Tesseract-OCR\tesseract.exe"

# Load public translation model (Sanskrit → English)
model_name = "Helsinki-NLP/opus-mt-sa-en"  # public model, no token required
try:
    tokenizer = MarianTokenizer.from_pretrained(model_name)
    model = MarianMTModel.from_pretrained(model_name)
    print("✅ Translation model loaded successfully.")
except Exception as e:
    print("❌ Error loading translation model:", e)
    tokenizer = None
    model = None

# Load script dataset safely
scripts = {}
try:
    with open("dataset/sanskrit.txt", "r", encoding="utf-8") as f:
        scripts["Sanskrit"] = f.read()
    print("✅ Sanskrit dataset loaded.")
except Exception as e:
    print("❌ Error loading script dataset:", e)

# OCR function
def extract_text_from_image(image_bytes):
    try:
        image = Image.open(io.BytesIO(image_bytes))

        # Check if 'san' is available, else fallback
        available_langs = pytesseract.get_languages(config='')
        lang_code = "san" if "san" in available_langs else "eng"

        text = pytesseract.image_to_string(image, lang=lang_code)
        return text.strip()
    except Exception as e:
        print("❌ OCR error:", e)
        return ""

# Detect script by comparing OCR text with dataset
def detect_script_from_text(ocr_text):
    if not ocr_text or not scripts:
        return None
    best_match = None
    highest_ratio = 0
    for script, data in scripts.items():
        ratio = SequenceMatcher(None, ocr_text, data).ratio()
        if ratio > highest_ratio:
            highest_ratio = ratio
            best_match = script
    return best_match

# Translate extracted text to English
def translate_text(text):
    if not text or not tokenizer or not model:
        return "Translation not available."
    try:
        inputs = tokenizer([text], return_tensors="pt", padding=True, truncation=True, max_length=512)
        translated = model.generate(**inputs, max_length=512)
        tgt_text = [tokenizer.decode(t, skip_special_tokens=True) for t in translated]
        return tgt_text[0]
    except Exception as e:
        print("❌ Translation error:", e)
        return "Translation failed."

@app.post("/extract-translate")
async def extract_and_translate(file: UploadFile = File(...)):
    try:
        image_bytes = await file.read()

        # Step 1: OCR
        ocr_text = extract_text_from_image(image_bytes)

        # Step 2: Detect script
        detected_script = detect_script_from_text(ocr_text)

        # Step 3: Translate
        translated_text = translate_text(ocr_text)

        return {
            "ocr_text": ocr_text,
            "detected_script": detected_script,
            "translated_text": translated_text
        }
    except Exception as e:
        print("❌ Request processing error:", e)
        return {
            "ocr_text": "",
            "detected_script": None,
            "translated_text": "Error processing file."
        }
