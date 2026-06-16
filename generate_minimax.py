"""
NanoFlea — generate_minimax.py
Bildgenerierung via MiniMax Image API.
API-Key wird aus .env geladen — nie hardcoden!

Usage:
    python3 generate_minimax.py "prompt text" /path/to/output.png
    
    oder aus Python:
    from generate_minimax import generate_image
    generate_image("prompt", "/path/output.png")
"""

import requests
import base64
import sys
import os
from pathlib import Path
from dotenv import load_dotenv

load_dotenv(Path(__file__).parent / '.env')

MINIMAX_API_KEY = os.getenv('MINIMAX_API_KEY')
if not MINIMAX_API_KEY:
    raise EnvironmentError('MINIMAX_API_KEY fehlt in .env')


def generate_image(prompt: str, output_path: str, aspect_ratio: str = '3:4') -> bool:
    """
    Generiert ein Bild via MiniMax image-01 und speichert es als PNG.

    Args:
        prompt:       Bildprompt
        output_path:  Zieldatei (z.B. output/raw_9_s1.png)
        aspect_ratio: '3:4' (feed), '9:16' (story), '1:1' (square)

    Returns:
        True bei Erfolg, False bei Fehler
    """
    url = 'https://api.minimaxi.chat/v1/image_generation'
    headers = {
        'Authorization': f'Bearer {MINIMAX_API_KEY}',
        'Content-Type': 'application/json',
    }
    payload = {
        'model': 'image-01',
        'prompt': prompt,
        'aspect_ratio': aspect_ratio,
        'response_format': 'base64',
        'n': 1,
    }

    print(f'Generiere: {output_path}')
    resp = requests.post(url, headers=headers, json=payload, timeout=120)
    print(f'Status: {resp.status_code}')

    if resp.status_code != 200:
        print(f'Fehler: {resp.text[:500]}')
        return False

    data = resp.json()
    img_b64 = data.get('data', {}).get('image_base64')

    if not img_b64:
        print(f'Kein Bild in Response. Keys: {list(data.keys())}')
        return False

    if isinstance(img_b64, list):
        img_b64 = img_b64[0]

    Path(output_path).parent.mkdir(parents=True, exist_ok=True)
    with open(output_path, 'wb') as f:
        f.write(base64.b64decode(img_b64))

    print(f'OK: {output_path}')
    return True


if __name__ == '__main__':
    if len(sys.argv) < 3:
        print('Usage: python3 generate_minimax.py "prompt" output.png [aspect_ratio]')
        sys.exit(1)
    prompt      = sys.argv[1]
    output      = sys.argv[2]
    ratio       = sys.argv[3] if len(sys.argv) > 3 else '3:4'
    success     = generate_image(prompt, output, ratio)
    sys.exit(0 if success else 1)
