from rembg import remove
from PIL import Image
import sys

print("Loading image...")
input_path = r'C:\Users\sarat\.gemini\antigravity\brain\61e9d7f2-5f9c-41cd-96b3-77506bc1ea67\media__1776159782309.jpg'
output_path = r'e:\project\portfolio\public\profile.png'

try:
    input_image = Image.open(input_path)
    print("Removing background...")
    output_image = remove(input_image)
    output_image.save(output_path)
    print("DONE! File saved to", output_path)
except Exception as e:
    print("Error during background removal:", e)
    # create a regular copy instead
    input_image.save(output_path)
    print("Fallback: Saved original image due to error.")
